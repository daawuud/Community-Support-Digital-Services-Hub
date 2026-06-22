import { Mail, Send } from "lucide-react";
import AboutService from "@/components/AboutService";
import DisclaimerSection from "@/components/DisclaimerSection";
import FaqSection from "@/components/FaqSection";
import HowItWorks from "@/components/HowItWorks";
import MainMenu from "@/components/MainMenu";
import HeroSlider from "@/components/HeroSlider";
import ImpactStats from "@/components/ImpactStats";
import LanguagePrep from "@/components/LanguagePrep";
import PartnerProfile from "@/components/PartnerProfile";
import PricingSection from "@/components/PricingSection";
import ServiceCategories from "@/components/ServiceCategories";
import TestimonialsSection from "@/components/TestimonialsSection";
import TrustIndicators from "@/components/TrustIndicators";
import WhoWeHelp from "@/components/WhoWeHelp";
import { siteConfig } from "@/data/site";

export default function Home() {
  return (
    <main>
      <MainMenu />

      <section className="hero" id="home" aria-labelledby="page-title">
        <HeroSlider />
        <div className="heroCopy">
          <p className="eyebrow">{siteConfig.name}</p>
          <h1 id="page-title">{siteConfig.title}</h1>
          <p className="intro">
            {siteConfig.description}
          </p>
          <div className="actions" aria-label="Primary actions">
            <a className="button primary" href={siteConfig.requestSupportPath}>
              <Mail size={18} aria-hidden="true" />
              Request Support
            </a>
            <a className="button" href="#services">
              <Send size={18} aria-hidden="true" />
              Explore Services
            </a>
          </div>
        </div>
      </section>

      <WhoWeHelp />
      <ServiceCategories />
      <AboutService />
      <PartnerProfile />
      <TrustIndicators />
      <HowItWorks />
      <ImpactStats />
      <PricingSection />
      <TestimonialsSection />
      <FaqSection />
      <LanguagePrep />
      <DisclaimerSection />
    </main>
  );
}
