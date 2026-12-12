import { useState, type FormEvent, type ReactNode } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { serverReason } from "@/components/subsite/shared";

export type MessageTopic =
  | "General enquiry"
  | "Investor enquiry" | "Executive summary request" | "Investor call request" | "Real Artisan investment"
  | "Seller enquiry" | "Partnership enquiry" | "Advisory enquiry" | "Job application" | "Payment enquiry";

const EMPTY = { name: "", email: "", phone: "", message: "", consent: false, website: "" };

/** Short on-site form that replaces email-app links; messages land in the Owner Access inbox. */
export default function MessageDialog({ topic, detail = "", title, children }: { topic: MessageTopic; detail?: string; title?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [f, setF] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [id, setId] = useState(() => crypto.randomUUID());
  const valid = !!f.name.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()) && !!f.message.trim() && f.consent;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!valid || status === "sending") return;
    setStatus("sending"); setError("");
    try {
      const { data, error: err } = await supabase.functions.invoke("site-message", { body: { ...f, topic, detail, submissionId: id } });
      if (err || !data?.saved) throw err ?? new Error("not saved");
      setStatus("done");
    } catch (failure) {
      setId(crypto.randomUUID());
      setError((await serverReason(failure)) ?? "Your message could not be sent. Please check your details and try again.");
      setStatus("idle");
    }
  };
  const onOpen = (o: boolean) => {
    setOpen(o);
    if (!o && status === "done") { setF(EMPTY); setStatus("idle"); setId(crypto.randomUUID()); }
  };

  return (
    <Dialog open={open} onOpenChange={onOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{title ?? topic}</DialogTitle>
          <DialogDescription>{detail ? `${detail}. ` : ""}Send a short message and we will reply by email.</DialogDescription>
        </DialogHeader>
        {status === "done" ? (
          <p role="status" className="text-sm leading-relaxed">Thank you. Your message has been received and we will reply soon.</p>
        ) : (
          <form onSubmit={submit} className="space-y-3">
            <Input aria-label="Full name" placeholder="Full name" maxLength={120} required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
            <Input aria-label="Email" type="email" placeholder="Email" maxLength={254} required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
            <Input aria-label="Phone (optional)" placeholder="Phone (optional)" maxLength={60} value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
            <Textarea aria-label="Message" placeholder="Your message" maxLength={1500} required rows={4} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
            <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} />
            <label className="flex items-start gap-2 text-xs text-muted-foreground">
              <input type="checkbox" className="mt-0.5" checked={f.consent} onChange={(e) => setF({ ...f, consent: e.target.checked })} />
              I agree to send these details to Technophiles so they can reply to me.
            </label>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full" disabled={!valid || status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
