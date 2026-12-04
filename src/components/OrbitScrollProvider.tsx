"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

export type OrbitLayerId = "interface" | "services" | "data" | "delivery";
export type IndustryId = "Retail" | "Clinics" | "Schools" | "Logistics";
export type BriefStep = 1 | 2 | 3;

type OrbitScrollContextValue = {
  activeLayer: OrbitLayerId;
  scrollProgress: number;
  reducedMotion: boolean;
  selectedIndustry: string;
  setSelectedIndustry: (industry: string) => void;
  briefStep: BriefStep;
  setBriefStep: (step: BriefStep) => void;
};

const OrbitScrollContext = createContext<OrbitScrollContextValue>({
  activeLayer: "interface",
  scrollProgress: 0,
  reducedMotion: false,
  selectedIndustry: "",
  setSelectedIndustry: () => {},
  briefStep: 1,
  setBriefStep: () => {},
});

const SECTION_LAYER_MAP: Array<{ id: string; layer: OrbitLayerId }> = [
  { id: "top", layer: "interface" },
  { id: "services", layer: "services" },
  { id: "process", layer: "data" },
  { id: "contact", layer: "delivery" },
];

export function OrbitScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [activeLayer, setActiveLayer] = useState<OrbitLayerId>("interface");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [briefStep, setBriefStep] = useState<BriefStep>(1);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMedia = () => {
      setReducedMotion(mediaQuery.matches);
      if (mediaQuery.matches) {
        setScrollProgress(0);
      }
    };

    syncMedia();
    mediaQuery.addEventListener("change", syncMedia);

    let rafId = 0;

    const updateOnScroll = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      if (!mediaQuery.matches) {
        setScrollProgress(progress);
      }

      const probeY = window.innerHeight * 0.38;
      let nextLayer: OrbitLayerId = "interface";

      for (const entry of SECTION_LAYER_MAP) {
        const el = document.getElementById(entry.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          nextLayer = entry.layer;
        }
      }

      setActiveLayer(nextLayer);
    };

    const handleScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateOnScroll);
    };

    updateOnScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      mediaQuery.removeEventListener("change", syncMedia);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <OrbitScrollContext.Provider
      value={{
        activeLayer,
        scrollProgress,
        reducedMotion,
        selectedIndustry,
        setSelectedIndustry,
        briefStep,
        setBriefStep,
      }}
    >
      {children}
    </OrbitScrollContext.Provider>
  );
}

export function useOrbitScroll() {
  return useContext(OrbitScrollContext);
}
