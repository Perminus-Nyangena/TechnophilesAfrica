import agroevolution from "@/assets/ventures/agroevolution-logo.png";
import ecocircular from "@/assets/ventures/ecocircular-logo.png";
import finCleanTech from "@/assets/ventures/fin-clean-tech-logo.png";
import fundiAfricaFoundation from "@/assets/ventures/fundi-africa-foundation-logo.png";
import healthconnect from "@/assets/ventures/healthconnect-logo.png";
import primeSustainable from "@/assets/ventures/prime-sustainable-logo.png";
import sherise from "@/assets/ventures/sherise-logo.png";
import youthrise from "@/assets/ventures/youthrise-logo.png";
import technophilesAdvisory from "@/assets/ventures/technophiles-advisory-logo.png";

// Official venture artwork. Real Artisan keeps its own assets in src/assets/real-artisan.
const ventureLogos: Record<string, string> = {
  agroevolution,
  ecocircular,
  "fin-clean-tech": finCleanTech,
  "fundi-africa-foundation": fundiAfricaFoundation,
  healthconnect,
  "prime-sustainable": primeSustainable,
  sherise,
  advisory: technophilesAdvisory,
  youthrise,
};

export const ventureLogo = (slug: string): string | undefined => ventureLogos[slug];
