import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AudienceSection } from "@/components/sections/audience-section";
import { CapabilitiesSection } from "@/components/sections/capabilities-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProblemSection } from "@/components/sections/problem-section";
import { ProductSection } from "@/components/sections/product-section";
import { WhyNowSection } from "@/components/sections/why-now-section";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <HeroSection />
        <ProblemSection />
        <ProductSection />
        <CapabilitiesSection />
        <AudienceSection />
        <WhyNowSection />
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
