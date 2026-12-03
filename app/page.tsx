import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import ServicesSection from "@/components/ServicesSection";

const ProjectsSection = dynamic(() => import("@/components/ProjectsSection"));
const WhyChooseUs = dynamic(() => import("@/components/WhyChooseUs"));
const ImpactAndGrowth = dynamic(() => import("@/components/ImpactAndGrowth"));
const GallerySection = dynamic(() => import("@/components/GallerySection"));
const FloatingContact = dynamic(() => import("@/components/FloatingContact"));

export default function Home() {
  return (
    <main className="bg-[#f3fbf6] text-slate-950">
      {/* 1. Split Hero with Live Telemetry Card */}
      <Hero />

      {/* 2. Enterprise Partners Validation Strip (Olectra, Evey Trans, GSRTC, MSRTC, VerdeMobility) */}
      <TrustedBy />

      {/* 3. Core Capabilities & Services Bento Grid */}
      <ServicesSection />

      {/* 4. Active Operations & Regional Projects Showcase */}
      <ProjectsSection />

      {/* 5. Why Choose Dada Green (Strategic Pillars & Statutory Compliance) */}
      <WhyChooseUs />

      {/* 6. Environmental Impact & Annual Turnover Growth */}
      <ImpactAndGrowth />

      {/* 7. On-Ground Fleet Moments Showcase (Clean Auto-Playing Slider) */}
      <GallerySection />

      {/* 8. Floating Quick Contact Widget */}
      <FloatingContact />
    </main>
  );
}