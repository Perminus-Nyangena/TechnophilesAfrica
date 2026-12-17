import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnquiryInbox from "@/components/EnquiryInbox";

/** Unlinked owner sign in page. Kept out of search results and navigation. */
export default function OwnerPage() {
  useEffect(() => {
    document.title = "Owner | Technophiles Conglomerate Africa";
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);
  return (
    <div>
      <Navbar />
      <main className="pt-28">
        <EnquiryInbox />
      </main>
      <Footer />
    </div>
  );
}
