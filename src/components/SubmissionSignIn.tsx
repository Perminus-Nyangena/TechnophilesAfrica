import { useEffect, useState, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { Button } from "@/components/ui/button";

/** Reuse existing authentication; no profile collection or owner privileges. */
export default function SubmissionSignIn({ children, action }: { children: ReactNode; action: string }) {
  const [signedIn, setSignedIn] = useState(false);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    const refresh = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (alive) { setSignedIn(!error && Boolean(data.user) && !data.user?.is_anonymous); setReady(true); }
    };
    void refresh();
    const { data } = supabase.auth.onAuthStateChange(() => { setTimeout(() => { if (alive) void refresh(); }, 0); });
    return () => { alive = false; data.subscription.unsubscribe(); };
  }, []);
  const signIn = async () => {
    setError(null);
    try {
      const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: `${window.location.origin}${window.location.pathname}${window.location.search}${window.location.hash}` });
      if (result.error) setError("Sign in could not finish. Please try again.");
    } catch { setError("Sign in could not finish. Please try again."); }
  };
  if (!ready) return <p role="status" className="text-sm text-muted-foreground">Checking sign in…</p>;
  if (signedIn) return <>{children}</>;
  return <div className="rounded-xl border border-primary/40 bg-card p-5 sm:p-6 my-3 sm:my-6" role="note">
    <p className="text-base font-semibold mb-2">Sign in to {action}</p>
    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">Visitors must sign in before they can {action}. Once you sign in with Google, this form opens right away. Signing in only confirms who you are and never gives access to private owner records.</p>
    <Button type="button" size="lg" onClick={() => void signIn()} className="h-12 w-full sm:w-auto text-base">Sign in with Google</Button>
    {error && <p role="alert" className="text-sm text-destructive mt-3">{error}</p>}
  </div>;
}