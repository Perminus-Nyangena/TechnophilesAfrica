import bahariRing from "@/assets/real-artisan/catalog/bahari-ring.webp.asset.json";
import bahariStackingRings from "@/assets/real-artisan/catalog/bahari-stacking-rings.webp.asset.json";
import dashRing from "@/assets/real-artisan/catalog/dash-ring.webp.asset.json";
import twistedDashRing from "@/assets/real-artisan/catalog/twisted-dash-ring.webp.asset.json";
import delicateDashRing from "@/assets/real-artisan/catalog/delicate-dash-ring.webp.asset.json";
import sanaHornBandRing from "@/assets/real-artisan/catalog/sana-horn-band-ring.webp.asset.json";
import bahariNecklaceMiniEllipseSet from "@/assets/real-artisan/catalog/bahari-necklace-mini-ellipse-set.webp.asset.json";
import umboCircleNyundoNecklaceSet from "@/assets/real-artisan/catalog/umbo-circle-nyundo-necklace-set.webp.asset.json";
import miniBahariNyundoNecklaceSet from "@/assets/real-artisan/catalog/mini-bahari-nyundo-necklace-set.webp.asset.json";
import miniBahariMiniEllipseNecklaceSet from "@/assets/real-artisan/catalog/mini-bahari-mini-ellipse-necklace-set.webp.asset.json";
import delicateDashNecklace from "@/assets/real-artisan/catalog/delicate-dash-necklace.webp.asset.json";
import twistedGlassDashCuff from "@/assets/real-artisan/catalog/high-resolution/twisted-glass-dash-cuff.webp.asset.json";
import bahariBandCuff from "@/assets/real-artisan/catalog/high-resolution/bahari-band-cuff.webp.asset.json";
import sanaHornCuffBracelet from "@/assets/real-artisan/catalog/high-resolution/sana-horn-cuff-bracelet.webp.asset.json";
import dashCuffBracelet from "@/assets/real-artisan/catalog/high-resolution/dash-cuff-bracelet.webp.asset.json";
import teakInterlockingBangleBracelets from "@/assets/real-artisan/catalog/high-resolution/teak-interlocking-bangle-bracelets.webp.asset.json";
import bahariStatementCuffBracelet from "@/assets/real-artisan/catalog/high-resolution/bahari-statement-cuff-bracelet.webp.asset.json";
import bahariBangleSet from "@/assets/real-artisan/catalog/high-resolution/bahari-bangle-set.webp.asset.json";
import bahariSquareHoopEarrings from "@/assets/real-artisan/catalog/high-resolution/bahari-square-hoop-earrings.webp.asset.json";
import amaliThreaderHoopEarrings from "@/assets/real-artisan/catalog/high-resolution/amali-threader-hoop-earrings.webp.asset.json";
import amaliDangleEarrings from "@/assets/real-artisan/catalog/high-resolution/amali-dangle-earrings.webp.asset.json";
import amaliHuggieStudEarrings from "@/assets/real-artisan/catalog/high-resolution/amali-huggie-stud-earrings.webp.asset.json";
import bahariHairPin from "@/assets/real-artisan/catalog/high-resolution/bahari-hair-pin.webp.asset.json";
import umboHairPin from "@/assets/real-artisan/catalog/high-resolution/umbo-hair-pin.webp.asset.json";

export type RealArtisanCatalogueProduct = {
  name: string;
  image: { url: string };
};

export type RealArtisanCatalogueCategory = {
  name: string;
  code?: string;
  products: RealArtisanCatalogueProduct[];
};

/** Owner supplied Polished Product Collection, 17 December 2026. No price or stock claim is added. */
export const realArtisanCatalogue: RealArtisanCatalogueCategory[] = [
  {
    name: "Rings",
    code: "RA01RING",
    products: [
      { name: "Bahari Ring", image: bahariRing },
      { name: "Bahari Stacking Rings", image: bahariStackingRings },
      { name: "Dash Ring", image: dashRing },
      { name: "Twisted Dash Ring", image: twistedDashRing },
      { name: "Delicate Dash Ring", image: delicateDashRing },
      { name: "Sana Horn Band Ring", image: sanaHornBandRing },
    ],
  },
  {
    name: "Necklaces",
    code: "RA01NECKLACE",
    products: [
      { name: "Bahari Necklace Charm & Mini Ellipse Link Necklace Set", image: bahariNecklaceMiniEllipseSet },
      { name: "Umbo Circle Necklace Charm & Nyundo Chain Necklace Set", image: umboCircleNyundoNecklaceSet },
      { name: "Mini Bahari Necklace Charm & Nyundo Chain Necklace Set", image: miniBahariNyundoNecklaceSet },
      { name: "Mini Bahari Necklace Charm & Mini Ellipse Link Necklace Set", image: miniBahariMiniEllipseNecklaceSet },
      { name: "Delicate Dash Necklace", image: delicateDashNecklace },
    ],
  },
  {
    name: "Bungles",
    code: "RA01BUNGLES",
    products: [
      { name: "Twisted Glass Dash Cuff", image: twistedGlassDashCuff },
      { name: "Bahari Band Cuff", image: bahariBandCuff },
      { name: "Sana Horn Cuff Bracelet", image: sanaHornCuffBracelet },
      { name: "Dash Cuff Bracelet", image: dashCuffBracelet },
      { name: "Teak Interlocking Bangle Bracelets", image: teakInterlockingBangleBracelets },
      { name: "Bahari Statement Cuff Bracelet", image: bahariStatementCuffBracelet },
      { name: "Bahari Bangle Set", image: bahariBangleSet },
    ],
  },
  {
    name: "Earrings",
    code: "RA01EARRINGS",
    products: [
      { name: "Bahari Square Hoop Earrings", image: bahariSquareHoopEarrings },
      { name: "Amali Threader Hoop Earrings", image: amaliThreaderHoopEarrings },
      { name: "Amali Dangle Earrings", image: amaliDangleEarrings },
      { name: "Amali Huggie Stud Earrings", image: amaliHuggieStudEarrings },
    ],
  },
  {
    name: "Hair Accessories",
    products: [
      { name: "Bahari Hair Pin", image: bahariHairPin },
      { name: "Umbo Hair Pin", image: umboHairPin },
    ],
  },
];
