import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import {
  LazyBuildYoursSection,
  LazyContactSection,
  LazyWhyVyomSection,
} from "@/components/LazySections";
import { OrbitScrollProvider } from "@/components/OrbitScrollProvider";
import { ProcessSection } from "@/components/ProcessSection";
import { ServicesSection } from "@/components/ServicesSection";
import { StickyStartButton } from "@/components/StickyStartButton";
import { TechStrip } from "@/components/TechStrip";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WorkSection } from "@/components/WorkSection";

export default function HomePage() {
  return (
    <OrbitScrollProvider>
      <a
        href="#services"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-amber focus:text-ink focus:font-semibold focus:px-4 focus:py-2.5 focus:rounded-[6px]"
      >
        Skip to content
      </a>

      <main className="flex-1">
        <HeroSection />
        <TechStrip />
        <ServicesSection />
        <LazyBuildYoursSection />
        <ProcessSection />
        <WorkSection />
        <LazyWhyVyomSection />
        <LazyContactSection />
      </main>

      <StickyStartButton />
      <WhatsAppButton />
      <Footer />
    </OrbitScrollProvider>
  );
}
