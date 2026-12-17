import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import TickerBar from "@/components/TickerBar";
import Navbar from "@/components/Navbar";
import Onboarding from "@/components/Onboarding";
import HeroSection from "@/components/HeroSection";
import EnquiryPanel from "@/components/EnquiryPanel";
import SectorDock from "@/components/SectorDock";
import DashboardSection from "@/components/DashboardSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import EcosystemSection from "@/components/EcosystemSection";
import MarketplaceSection from "@/components/MarketplaceSection";
import MarketDataSection from "@/components/MarketDataSection";
import ImpactSection from "@/components/ImpactSection";
import InvestorSection from "@/components/InvestorSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import InvestorAdvisor from "@/components/InvestorAdvisor";
import PaymentsSection from "@/components/PaymentsSection";
import EnquiryInbox from "@/components/EnquiryInbox";
import InvestorAlertPreferences from "@/components/InvestorAlertPreferences";

const Index = () => {
  const ref = useScrollReveal();
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash || hash.startsWith("#demo-")) return;
    const timer = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }), 100);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <div ref={ref}>
      <Onboarding />
      <TickerBar />
      <Navbar />
      <HeroSection />
      <EnquiryPanel />
      <SectorDock />
      <div className="h-px bg-border mx-[5vw]" />
      <DashboardSection />
      <div className="h-px bg-border mx-[5vw]" />
      <ProblemSection />
      <div className="h-px bg-border mx-[5vw]" />
      <SolutionSection />
      <div className="h-px bg-border mx-[5vw]" />
      <EcosystemSection />
      <div className="h-px bg-border mx-[5vw]" />
      <MarketplaceSection />
      <div className="h-px bg-border mx-[5vw]" />
      <PaymentsSection />
      <div className="h-px bg-border mx-[5vw]" />
      <MarketDataSection />
      <div className="h-px bg-border mx-[5vw]" />
      <ImpactSection />
      <div className="h-px bg-border mx-[5vw]" />
      <InvestorSection />
      <div className="h-px bg-border mx-[5vw]" />
      <InvestorAdvisor />
      <InvestorAlertPreferences />
      <div className="h-px bg-border mx-[5vw]" />
      <EnquiryInbox ownerOnly />
      <div className="h-px bg-border mx-[5vw]" />
      <AboutSection />
      <div className="h-px bg-border mx-[5vw]" />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
