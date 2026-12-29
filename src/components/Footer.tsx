import officialLogoSrc from "@/assets/technophiles_official_logo.png";
const officialLogo = { url: officialLogoSrc };
import { institutionalLinks } from "@/data/institutional";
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
              We build the businesses that get Africa’s producers paid. Advisory serves clients today. Our ventures earn their next stage through evidence. Fundi Africa Foundation and YouthRise are separate impact arms.
            </p>
          </div>
          <div>
            <div className="font-mono text-[0.58rem] tracking-[0.15em] uppercase text-primary mb-5">Navigate</div>
            <div className="flex flex-col gap-3">
              {[...institutionalLinks, {label: "Advisory", to: "/advisory"}, {label: "Buyer preview", to: "/shop"}, {label: "Contact", to: "/#contact"}].map(l => <Link key={l.to} to={l.to} className="text-sm text-muted-foreground hover:text-primary">{l.label}</Link>)}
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
