import { Link } from "react-router-dom";
import { ScrollToTop, usePageMeta } from "@/components/subsite/shared";

/** Privacy notice, including the advertising-measurement disclosure Google requires. */
export default function PrivacyPage() {
  usePageMeta(
    "Privacy notice: Technophiles Conglomerate Africa",
    "How Technophiles Conglomerate Africa handles enquiry details, payments and advertising measurement, and the choices you have."
  );
  return (
    <main className="min-h-screen bg-background text-foreground">
      <ScrollToTop />
      <div className="mx-auto max-w-3xl px-4 py-14">
        <Link to="/" className="text-[0.85rem] font-semibold text-primary underline underline-offset-4">
          Back to technophilesafrica.com
        </Link>
        <h1 className="font-heading font-extrabold text-[2rem] sm:text-[2.4rem] mt-6 mb-8">Privacy notice</h1>

        <section className="space-y-4 text-[0.95rem] leading-relaxed text-foreground/85">
          <h2 className="font-heading font-bold text-xl text-foreground pt-2">What we collect</h2>
          <p>
            When you send an enquiry, register interest, or request investor materials, we store the details you provide
            (such as your name, contact details, organisation and message) so the founder can respond. Payment records
            are stored only to confirm and reconcile payments you make.
          </p>
          <p>
            When you review a product, we store your account reference, the name you choose, your rating and your comment.
            Only the name, rating, comment and date appear publicly, and only after our team approves the review. You can
            remove your review at any time from the same product.
          </p>

          <h2 className="font-heading font-bold text-xl text-foreground pt-4">Advertising measurement</h2>
          <p>
            We use Google Ads to measure how our advertising performs. When you arrive from one of our ads, Google may
            receive information about your visit and whether you complete an action such as sending an enquiry. This is
            used for measurement and ad optimisation only.
          </p>
          <p>
            Every visitor is asked to choose analytics and advertising separately. Advertising tags and enquiry conversion events stay off until advertising is accepted. You can
            change your choice at any time using the "Cookie settings" link in the footer. Rejecting measurement never
            limits what you can do on this site.
          </p>
          <p>
            Google explains how it handles this data in its{" "}
            <a
              href="https://business.safety.google/privacy/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary underline underline-offset-4"
            >
              privacy and terms for business sites
            </a>
            .
          </p>

          <h2 className="font-heading font-bold text-xl text-foreground pt-4">Your choices</h2>
          <p>
            You can ask us to view, correct or delete the details you have sent us, and you can withdraw advertising
            consent at any time through Cookie settings. Withdrawing consent stops future advertising events from this site; it does not undo
            measurement that already happened while consent was given.
          </p>

          <h2 className="font-heading font-bold text-xl text-foreground pt-4">Contact</h2>
          <p>
            Questions about this notice:{" "}
            <a href="mailto:contact@technophilesafrica.com" className="font-semibold text-primary underline underline-offset-4">
              contact@technophilesafrica.com
            </a>{" "}
            or +254 722 714 516.
          </p>
        </section>
      </div>
    </main>
  );
}
