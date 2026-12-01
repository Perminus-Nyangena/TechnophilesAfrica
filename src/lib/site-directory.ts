import { ventureLogo } from "@/lib/venture-logos";
import realArtisanIcon from "@/assets/real-artisan/icon-160.webp";

export type SiteEntry = {
  slug: string;
  name: string;
  to: string;
  sector: string;
  status: string;
  logo?: string;
};

const IN_DEVELOPMENT = "In development";

/** Every venture, in the order the home page introduces them. */
export const ventureSites: SiteEntry[] = [
  { slug: "agroevolution", name: "AgroEvolution", to: "/agroevolution", sector: "Agriculture", status: IN_DEVELOPMENT },
  { slug: "real-artisan", name: "Real Artisan", to: "/real-artisan", sector: "Export craft", status: IN_DEVELOPMENT, logo: realArtisanIcon },
  { slug: "ecocircular", name: "EcoCircular", to: "/ecocircular", sector: "Circular economy", status: IN_DEVELOPMENT },
  { slug: "sherise", name: "SheRise", to: "/sherise", sector: "Women's enterprise", status: IN_DEVELOPMENT },
  { slug: "healthconnect", name: "HealthConnect", to: "/healthconnect", sector: "Digital health", status: IN_DEVELOPMENT },
  { slug: "fin-clean-tech", name: "Fin Clean Tech", to: "/fin-clean-tech", sector: "Clean infrastructure", status: IN_DEVELOPMENT },
  { slug: "prime-sustainable", name: "Prime Sustainable", to: "/prime-sustainable", sector: "Inclusive finance", status: IN_DEVELOPMENT },
].map((v) => ({ ...v, logo: v.logo ?? ventureLogo(v.slug) }));

/** Every group arm. Advisory is the only part of the group already working with clients. */
export const armSites: SiteEntry[] = [
  { slug: "advisory", name: "Technophiles Advisory", to: "/advisory", sector: "Operator led advisory", status: "Operating since July 2024" },
  { slug: "fundi-africa-foundation", name: "Fundi Africa Foundation", to: "/fundi-africa-foundation", sector: "Producer skills and training", status: IN_DEVELOPMENT },
  { slug: "youthrise", name: "YouthRise", to: "/youthrise", sector: "Independent youth arm", status: IN_DEVELOPMENT },
].map((a) => ({ ...a, logo: ventureLogo(a.slug) }));
