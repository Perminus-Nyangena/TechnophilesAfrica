import { createClient } from "npm:@supabase/supabase-js@2";
import { z } from "npm:zod@3";
import { authenticateCronRequest } from "../_shared/cron-auth.ts";

const GATEWAY_URL = "https://connector-gateway.lovable.dev/linkedin";
const Body = z.object({ slug: z.string().min(1).max(100), check: z.boolean().optional() });

Deno.serve(async (request) => {
  const authFailure = authenticateCronRequest(request);
  if (authFailure) return authFailure;

  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 });
  const { slug, check } = parsed.data;

  const lovableKey = Deno.env.get("LOVABLE_API_KEY");
  const linkedInKey = Deno.env.get("LINKEDIN_API_KEY");
  if (!lovableKey || !linkedInKey) {
    console.error("LinkedIn credentials are not configured");
    return Response.json({ error: "LinkedIn is not connected" }, { status: 500 });
  }
  const headers = {
    Authorization: `Bearer ${lovableKey}`,
    "X-Connection-Api-Key": linkedInKey,
    "Content-Type": "application/json",
    "X-Restli-Protocol-Version": "2.0.0",
  };
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  const { data: saved, error: readError } = await db.from("scheduled_social_posts")
    .select("author_id,status").eq("slug", slug).maybeSingle();
  if (readError || !saved) {
    console.error("Scheduled post unavailable", readError?.message);
    return Response.json({ error: "Scheduled post unavailable" }, { status: 500 });
  }
  if (saved.status !== "scheduled") return Response.json({ status: saved.status });

  // Confirm the account before taking the post, so a lost connection leaves it retryable.
  const profile = await fetch(`${GATEWAY_URL}/v2/userinfo`, { headers });
  const profileText = await profile.text();
  if (!profile.ok) {
    console.error(`LinkedIn profile check failed [${profile.status}]: ${profileText}`);
    return Response.json({ error: "LinkedIn profile check failed", status: profile.status }, { status: 502 });
  }
  if (JSON.parse(profileText).sub !== saved.author_id) {
    console.error("Connected LinkedIn profile is not the approved author");
    return Response.json({ error: "Wrong LinkedIn profile" }, { status: 409 });
  }
  if (check) {
    console.log(`Check passed for ${slug}: approved profile connected, nothing published`);
    return Response.json({ status: "ready" });
  }

  const { data: claimed, error: claimError } = await db.rpc("claim_scheduled_social_post", { p_slug: slug });
  if (claimError) {
    console.error("Could not claim scheduled post", claimError.message);
    return Response.json({ error: "Could not claim scheduled post" }, { status: 500 });
  }
  const post = claimed?.[0];
  if (!post) {
    console.log(`${slug} is not due; nothing published`);
    return Response.json({ status: "not_due" });
  }

  const record = async (values: Record<string, unknown>) => {
    const { error } = await db.from("scheduled_social_posts").update(values).eq("slug", slug).eq("status", "publishing");
    if (error) console.error("Could not record scheduled post outcome", error.message);
  };

  try {
    const response = await fetch(`${GATEWAY_URL}/v2/ugcPosts`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        author: `urn:li:person:${post.author_id}`,
        lifecycleState: "PUBLISHED",
        specificContent: {
          "com.linkedin.ugc.ShareContent": { shareCommentary: { text: post.content }, shareMediaCategory: "NONE" },
        },
        visibility: { "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC" },
      }),
    });
    const text = await response.text();
    if (response.ok) {
      const id = text.match(/urn:li:(?:share|ugcPost):\d+/)?.[0] ?? null;
      await record({ status: "published", external_id: id });
      console.log(`Published ${slug}: ${id}`);
      return Response.json({ status: "published", id });
    }
    console.error(`LinkedIn post failed [${response.status}]: ${text}`);
    // A 4xx is a definite refusal and may be retried in the window; anything else might have been published.
    const refused = response.status >= 400 && response.status < 500 && response.status !== 408;
    await record({ status: refused ? "scheduled" : "uncertain", last_error: `[${response.status}] ${text}`.slice(0, 1000) });
    return Response.json({ error: "LinkedIn post failed", status: response.status }, { status: 502 });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("LinkedIn post outcome unknown", message);
    await record({ status: "uncertain", last_error: message.slice(0, 1000) });
    return Response.json({ error: "LinkedIn post outcome unknown" }, { status: 502 });
  }
});
