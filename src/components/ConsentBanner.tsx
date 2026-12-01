import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { isConsentRequiredRegion, updateConsent, STORAGE_KEY } from "@/lib/ad-consent";

/**
 * Advertising-consent banner, shown only to visitors in regions that require
 * consent (Europe, UK, Switzerland, Quebec) who have not chosen yet. Accept
 * and Reject are equally easy; the choice persists and can be changed later
 * via the "Cookie settings" link in the footer.
 */
export default function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (localStorage.getItem(STORAGE_KEY) === null) {
      void isConsentRequiredRegion().then((required) => {
        if (!cancelled && required && localStorage.getItem(STORAGE_KEY) === null) setOpen(true);
      });
    }
    const reopen = () => setOpen(true);
    window.addEventListener("open-cookie-settings", reopen);
    return () => {
      cancelled = true;
      window.removeEventListener("open-cookie-settings", reopen);
    };
  }, []);

  const choose = (decision: "granted" | "denied") => {
    localStorage.setItem(STORAGE_KEY, decision);
    updateConsent(decision);
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Cookie and advertising consent"
      className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-5"
    >
      <div className="mx-auto max-w-2xl rounded-xl border border-border bg-card p-5 shadow-xl">
        <p className="text-[0.9rem] text-foreground leading-relaxed">
          We use cookies and similar technology to measure how our advertising performs. You can accept or reject this;
          the site works the same either way. See our{" "}
          <Link to="/privacy" className="font-semibold text-primary underline underline-offset-4">
            privacy notice
          </Link>
          .
        </p>
        <div className="mt-4 flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={() => choose("granted")}
            className="flex-1 rounded-lg bg-primary px-5 py-3 text-[0.9rem] font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Accept
          </button>
          <button
            type="button"
            onClick={() => choose("denied")}
            className="flex-1 rounded-lg border border-border bg-secondary px-5 py-3 text-[0.9rem] font-semibold text-foreground hover:border-primary transition-colors"
          >
            Reject
          </button>
        </div>
      </div>
    </div>
  );
}
