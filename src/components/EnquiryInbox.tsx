import { useEffect, useState } from "react";
import ProductReviewInbox from "@/components/ProductReviewInbox";
import InvestorAlertsInbox from "@/components/InvestorAlertsInbox";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { Button } from "@/components/ui/button";
import VentureEnquiriesInbox from "@/components/VentureEnquiriesInbox";
import PaymentsReceivedInbox from "@/components/PaymentsReceivedInbox";
import PaymentItemsInbox from "@/components/PaymentItemsInbox";

type Enquiry = {
  id: string;
  created_at: string;
  name: string;
  email: string;
  organisation: string;
  phone: string;
  interests: string;
  enquiry_sent: boolean;
  delivery_error: string | null;
};

/**
 * Owner inbox. On public pages (ownerOnly) it renders nothing unless the signed in
 * account is confirmed as owner by the server, so visitors never see an admin
 * sign in panel. The full sign in flow lives on the unlinked /owner page.
 */
export default function EnquiryInbox({ ownerOnly = false }: { ownerOnly?: boolean }) {
  const [email, setEmail] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [owner, setOwner] = useState(false);
  const [rows, setRows] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("investor_enquiries")
      .select("id, created_at, name, email, organisation, phone, interests, enquiry_sent, delivery_error")
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) setNotice("Could not load enquiries. Please sign in again.");
    else setRows((data ?? []) as Enquiry[]);
    setLoading(false);
  };

  const refresh = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    const user = session?.user ?? null;
    setEmail(user?.email ?? null);
    if (!user) {
      setOwner(false);
      setRows([]);
      setReady(true);
      return;
    }
    const { data: isOwner } = await supabase.rpc("is_owner");
    setOwner(Boolean(isOwner));
    setReady(true);
    if (isOwner) await load();
  };

  useEffect(() => {
    void refresh();
    const { data: sub } = supabase.auth.onAuthStateChange(() => {
      void refresh();
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const claim = async () => {
    setNotice(null);
    const { error } = await supabase.rpc("claim_owner");
    if (error) {
      setNotice("This account can't be given owner access. Sign in with the owner's Google account.");
      return;
    }
    await refresh();
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setNotice(null);
    await refresh();
  };

  if (ownerOnly && !(ready && owner)) return null;

  return (
    <>
      <div className="px-[5vw] pt-10 pb-0">
        <p className="max-w-[640px] text-[0.85rem] text-muted-foreground bg-secondary/60 border border-border px-4 py-3 rounded-xl">
          For the owner: sign in with your Google account below, then click <span className="font-semibold text-foreground">Enable owner access</span> once. After that, every investor enquiry appears here automatically.
        </p>
      </div>
      <section id="enquiries" className="py-16 px-[5vw] border-t border-border">
      <div className="flex items-center gap-3 font-mono text-[0.65rem] tracking-[0.15em] uppercase text-primary mb-4">
        <span className="w-6 h-px bg-primary" />
        Owner Access
      </div>
      <h2 className="font-heading h-sub mb-3">Investor Enquiries</h2>
      <p className="text-foreground/55 max-w-[600px] text-[0.92rem] mb-6">
        Enquiries sent through the AI Advisor are kept in a private list that only the owner can read, including
        the sender's name, email, organisation, phone and interests, so every introduction is followed up, even if email delivery fails.
      </p>

      {!ready && <p className="text-muted-foreground text-sm">Checking sign-in…</p>}

      {ready && !email && (
        <div className="bg-card border border-border p-6 max-w-[520px]">
          <p className="text-sm text-muted-foreground mb-4">
            Sign in with the owner's Google account to read the enquiry list.
          </p>
          <Button
            onClick={() => void lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin })}
            className="bg-primary text-primary-foreground font-semibold text-[0.75rem] tracking-[0.08em] uppercase px-6 py-3"
          >
            Sign in with Google
          </Button>
          {notice && <p className="mt-4 text-sm text-destructive">{notice}</p>}
        </div>
      )}

      {ready && email && !owner && (
        <div className="bg-card border border-border p-6 max-w-[520px]">
          <p className="text-sm text-muted-foreground mb-1">Signed in as <span className="text-foreground font-medium">{email}</span></p>
          <p className="text-sm text-muted-foreground mb-4">
            Owner access has not been granted to this account yet.
          </p>
          <Button
            onClick={claim}
            className="bg-primary text-primary-foreground font-semibold text-[0.75rem] tracking-[0.08em] uppercase px-6 py-3"
          >
            Enable owner access
          </Button>
          <button onClick={signOut} className="ml-4 text-sm text-muted-foreground underline">
            Sign out
          </button>
          {notice && <p className="mt-4 text-sm text-destructive">{notice}</p>}
        </div>
      )}

      {ready && email && owner && (
        <div>
          <div className="flex items-center justify-between gap-4 flex-wrap mb-5">
            <p className="text-sm text-muted-foreground">
              {loading ? "Loading enquiries…" : `${rows.length} ${rows.length === 1 ? "enquiry" : "enquiries"} stored`}
              <span className="ml-2 text-foreground/40">· signed in as {email}</span>
            </p>
            <div className="flex gap-3">
              <Button
                onClick={load}
                variant="outline"
                className="border-border text-foreground text-[0.7rem] tracking-[0.08em] uppercase px-4 py-2"
              >
                Refresh
              </Button>
              <button onClick={signOut} className="text-sm text-muted-foreground underline self-center">
                Sign out
              </button>
            </div>
          </div>

          {!loading && rows.length === 0 && (
            <p className="text-sm text-muted-foreground">No enquiries yet.</p>
          )}

          <div className="space-y-4">
            {rows.map((r) => (
              <article key={r.id} className="bg-card border border-border p-5">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <h3 className="font-heading font-bold text-[1.05rem]">{r.name}</h3>
                    <p className="text-sm text-primary break-all">{r.email}</p>
                    {(r.organisation || r.phone) && (
                      <p className="text-sm text-muted-foreground mt-1">
                        {[r.organisation, r.phone].filter(Boolean).join(" · ")}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted-foreground">
                      {new Date(r.created_at).toLocaleString()}
                    </p>
                    <p className={`font-mono text-[0.6rem] uppercase tracking-[0.1em] mt-1 ${r.enquiry_sent ? "text-primary" : "text-destructive"}`}>
                      {r.enquiry_sent ? "Email sent" : "Email not sent"}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-[0.88rem] text-foreground/75 whitespace-pre-wrap leading-relaxed">{r.interests}</p>
                {r.delivery_error && (
                  <p className="mt-3 text-[0.78rem] text-destructive">{r.delivery_error}</p>
                )}
              </article>
            ))}
          </div>
          <VentureEnquiriesInbox />
          <PaymentsReceivedInbox />
          <PaymentItemsInbox />
          <ProductReviewInbox />
          <InvestorAlertsInbox />
        </div>
      )}
      </section>
    </>
  );
}
