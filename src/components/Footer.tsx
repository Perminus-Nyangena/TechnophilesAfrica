import officialLogoSrc from "@/assets/technophiles_official_logo.png";
const officialLogo = { url: officialLogoSrc };
import { goToDemo } from "@/components/EcosystemSection";
import { MapPin, Phone, Globe, Github } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { founderGitHub, publicContacts } from "@/lib/contacts";

export default function Footer() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  return (
    <footer className="bg-dark border-t border-border py-14 px-[5vw]">
      <div className="container">
        <div className="grid lg:grid-cols-[1.5fr_1fr_1fr] gap-[4vw] mb-12">
          <div>
            <span className="logo-plate block w-fit mb-5">
              <img src={officialLogo.url} alt="Technophiles Conglomerate Africa" width={1089} height={300} className="w-full max-w-[260px] h-auto" />
            </span>
            <p className="text-[0.8rem] text-foreground/40 leading-relaxed max-w-[320px]">
              We are building direct routes between Africa's producers and the people who buy from them, through seven ventures in agriculture, artisan commerce, circular economy, women's enterprise, health, clean infrastructure and inclusive finance. Three group arms work alongside them: Technophiles Advisory, Fundi Africa Foundation and YouthRise.
            </p>
          </div>
          <div>
            <div className="font-mono text-[0.58rem] tracking-[0.15em] uppercase text-primary mb-5">Navigate</div>
            <div className="flex flex-col gap-3">
              {[
                { label: "The Problem", href: "#problem" },
                { label: "Ecosystem", href: "#ecosystem" },
                { label: "Services", href: "#demo-advisory" },
                { label: "Payments", href: "#payments" },
                { label: "Marketplace", href: "#marketplace" },
                { label: "Opportunity", href: "#market" },
                { label: "Invest", href: "#investor" },
                { label: "Team", href: "#leadership" },
                { label: "Careers", href: "#careers" },
                { label: "Contact", href: "#contact" },
              ].map((l, i) => (
                <a
                  key={i}
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault();
                    if (pathname !== "/") { navigate(`/${l.href}`); return; }
                    if (l.href.startsWith("#demo-")) {
                      goToDemo(l.href.slice(1));
                      return;
                    }
                    const el = document.getElementById(l.href.replace("#", ""));
                    if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: "smooth" });
                  }}
                  className="text-[0.8rem] text-foreground/45 hover:text-primary transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <div className="font-mono text-[0.58rem] tracking-[0.15em] uppercase text-primary mb-5">Contact</div>
            <div className="flex flex-col gap-2.5">
              {[
                { label: "Investors", address: publicContacts.investor },
                { label: "General enquiries", address: publicContacts.general },
              ].map(({ label, address }) => (
                <div key={address}>
                  <div className="text-xs text-muted-foreground mb-1">{label}</div>
                  <a href={`mailto:${address}`} className="text-[0.78rem] text-foreground break-all hover:text-primary">{address}</a>
                </div>
              ))}
              <div className="flex items-center gap-2 text-[0.78rem] text-foreground/45">
                <MapPin className="size-3.5 shrink-0 text-primary" /> Nairobi, Kenya
              </div>
              <div className="flex items-center gap-2 text-[0.78rem] text-foreground/45">
                <Phone className="size-3.5 shrink-0 text-primary" />
                <a href="tel:+254722714516" className="hover:text-primary transition-colors">+254 722 714 516</a>
              </div>
              <div className="flex items-center gap-2 text-[0.78rem] text-foreground/45">
                <Globe className="size-3.5 shrink-0 text-primary" />
                <a href="https://www.technophilesafrica.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">www.technophilesafrica.com</a>
              </div>
              <div className="flex items-center gap-2 text-[0.78rem] text-foreground/45">
                <Github className="size-3.5 shrink-0 text-primary" />
                <a href={founderGitHub} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">github.com/Perminus-Nyangena</a>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-between items-center pt-8 border-t border-border flex-wrap gap-2">
          <div className="font-mono text-[0.58rem] tracking-[0.08em] text-foreground/20">
            © 2026 Technophiles Conglomerate · All rights reserved.
          </div>
          <div className="flex items-center gap-4 font-mono text-[0.58rem] text-foreground/20">
            <Link to="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}
              className="hover:text-primary transition-colors"
            >
              Cookie settings
            </button>
            <span>
              Founder: <span className="text-primary">Perminus Nyangena</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
