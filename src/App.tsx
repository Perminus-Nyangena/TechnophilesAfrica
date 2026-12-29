import { Toaster } from "@/components/ui/toaster";
import SellPage from "./pages/SellPage";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import PageMetaProvider from "./components/PageMetaProvider";
import InstitutionalPage from "./pages/InstitutionalPage";
import OwnerAccess from "./pages/OwnerAccess";
import GroupPage from "./pages/GroupPage";
import VentureInvestors from "./pages/VentureInvestors";
import { YouthRiseLayout, YouthRiseHome, YouthRiseFocus, YouthRiseLeadership, YouthRiseWork } from "./pages/YouthRiseSite";
import { ArmLayout, ArmHome, AdvisoryPractices, AdvisoryPractice, AdvisoryRecord, AdvisoryEngage, FoundationMethodPage, FoundationProgrammes, FoundationProgramme, FoundationGovernance, FoundationPartner } from "./pages/ArmSite";
import AgroEvolutionProcessing from "./pages/AgroEvolutionProcessing";
import NotFound from "./pages/NotFound";
import {
  RealArtisanLayout, RAHome, RACrafts, RADepartment, RABuyers, RAArtisans, RAImpact, RAEnquire,
} from "./pages/RealArtisanSite";
import { VentureLayout, VentureHome, VentureSolutions, VentureService, VentureImpact, VentureInvolve, VentureMarket } from "./pages/VentureSite";
import { ShopHome, ShopProduct } from "./pages/ShopSite";
import PrivacyPage from "./pages/PrivacyPage";
import PaymentConfirmation from "./pages/PaymentConfirmation";
import ConsentBanner from "./components/ConsentBanner";
import { useCartSync } from "./hooks/useCartSync";
import { useEffect } from "react";
import { loadGoogleAds } from "./lib/ad-consent";

const queryClient = new QueryClient();

function CartSyncBridge() {
  useCartSync();
  return null;
}

/** Loads the Google Ads tag once under the chosen consent route. */
function AdsTagLoader() {
  useEffect(() => {
    void loadGoogleAds(true);
  }, []);
  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <CartSyncBridge />
      <AdsTagLoader />
      <BrowserRouter>
        <PageMetaProvider>
        <ConsentBanner />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/payment/confirmation" element={<PaymentConfirmation />} />
          <Route path="/group" element={<GroupPage />} />
          {["about", "group-structure", "portfolio", "technology", "governance", "impact", "investors", "careers"].map(page => <Route key={page} path={`/${page}`} element={<InstitutionalPage pageKey={page} />} />)}
          <Route path="/owner-access" element={<OwnerAccess />} />
          <Route path="/advisory" element={<ArmLayout />}>
            <Route index element={<ArmHome />} />
            <Route path="practices" element={<AdvisoryPractices />} />
            <Route path="practices/:slug" element={<AdvisoryPractice />} />
            <Route path="track-record" element={<AdvisoryRecord />} />
            <Route path="engage" element={<AdvisoryEngage />} />
          </Route>
          <Route path="/youthrise" element={<YouthRiseLayout />}>
            <Route index element={<YouthRiseHome />} />
            <Route path="focus-areas" element={<YouthRiseFocus />} />
            <Route path="leadership" element={<YouthRiseLeadership />} />
            <Route path="work-with-us" element={<YouthRiseWork />} />
          </Route>
          <Route path="/fundi-africa-foundation" element={<ArmLayout foundationSite />}>
            <Route index element={<ArmHome />} />
            <Route path="method" element={<FoundationMethodPage />} />
            <Route path="programmes" element={<FoundationProgrammes />} />
            <Route path="programmes/:slug" element={<FoundationProgramme />} />
            <Route path="governance" element={<FoundationGovernance />} />
            <Route path="partner" element={<FoundationPartner />} />
          </Route>
          <Route path="/real-artisan" element={<RealArtisanLayout />}>
            <Route index element={<RAHome />} />
            <Route path="crafts" element={<RACrafts />} />
            <Route path="crafts/:slug" element={<RADepartment />} />
            <Route path="buyers" element={<RABuyers />} />
            <Route path="artisans" element={<RAArtisans />} />
            <Route path="impact" element={<RAImpact />} />
            <Route path="investors" element={<VentureInvestors realArtisan />} />
            <Route path="enquire" element={<RAEnquire />} />
          </Route>
          <Route path="/shop" element={<ShopHome />} />
          <Route path="/product/:handle" element={<ShopProduct />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/sell" element={<SellPage />} />
          <Route path="/agroevolution/processing/:page?" element={<AgroEvolutionProcessing />} />
          <Route path="/:venture" element={<VentureLayout />}>
            <Route index element={<VentureHome />} />
            <Route path="solutions" element={<VentureSolutions />} />
            <Route path="solutions/:service" element={<VentureService />} />
            <Route path="impact" element={<VentureImpact />} />
            <Route path="investors" element={<VentureInvestors />} />
            <Route path="get-involved" element={<VentureInvolve />} />
            <Route path="market" element={<VentureMarket />} />
          </Route>
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </PageMetaProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
