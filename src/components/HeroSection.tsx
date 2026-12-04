"use client";

import React, { useEffect, useRef, useState } from "react";
import { siteContent } from "@/data/content";
import { Logo } from "./Logo";
import { useOrbitScroll } from "./OrbitScrollProvider";
import { OrbitStage } from "./OrbitStage";

export function HeroSection() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { reducedMotion } = useOrbitScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number>(0);
  const pendingCoordsRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const section = sectionRef.current;
    if (!section) return;

    const rect = section.getBoundingClientRect();
    pendingCoordsRef.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };

    if (rafRef.current) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      const coords = pendingCoordsRef.current;
      if (!coords || !sectionRef.current) return;
      sectionRef.current.style.setProperty("--glow-x", `${coords.x}px`);
      sectionRef.current.style.setProperty("--glow-y", `${coords.y}px`);
    });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className="relative overflow-hidden bg-navy text-white border-b border-navy-line/40"
    >
      {/* Cheap CSS radial amber glow following pointer */}
      <div
        aria-hidden="true"
        className="hero-amber-glow pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 max-w-[1120px] mx-auto px-6">
        <header className="flex items-center justify-between pt-5 pb-4">
          <a
            href="#top"
            className="inline-flex items-center min-h-[44px] rounded-[6px]"
            aria-label="Vyom Technology home"
          >
            <Logo theme="dark" />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            {siteContent.nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-navy-muted hover:text-white transition-colors min-h-[44px] inline-flex items-center"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center">
            <a
              href={siteContent.nav.cta.href}
              className="bg-amber hover:bg-amber-hover text-ink font-semibold text-sm px-5 min-h-[44px] inline-flex items-center justify-center rounded-[6px] transition-colors"
            >
              {siteContent.nav.cta.label}
            </a>
          </div>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[6px] border border-navy-line text-white hover:bg-navy-card transition-colors"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Menu icon"
            >
              {mobileMenuOpen ? (
                <path
                  d="M5 5L15 15M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3 5.5H17M3 10H17M3 14.5H17"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </header>

        {mobileMenuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="md:hidden pb-5 pt-2 border-t border-navy-line flex flex-col gap-1"
          >
            {siteContent.nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-navy-muted hover:text-white min-h-[44px] flex items-center px-2 rounded-[6px] hover:bg-navy-card transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={siteContent.nav.cta.href}
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 bg-amber hover:bg-amber-hover text-ink font-semibold text-sm px-5 min-h-[44px] inline-flex items-center justify-center rounded-[6px] transition-colors"
            >
              {siteContent.nav.cta.label}
            </a>
          </nav>
        )}

        <div className="pt-8 pb-[72px] grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] items-start gap-10 lg:gap-8">
          <div className="flex flex-col items-start lg:pt-2">
            <p className="inline-flex items-center gap-3 text-sm font-medium text-navy-muted mb-5">
              <span
                className="inline-block w-5 h-[2px] bg-amber shrink-0"
                aria-hidden="true"
              />
              <span>{siteContent.hero.eyebrow}</span>
            </p>

            <h1 className="font-display font-bold text-[44px] sm:text-[60px] lg:text-[76px] leading-[1.0] tracking-[-0.035em] [text-wrap:balance] text-white mb-6">
              {siteContent.hero.headline}
            </h1>

            <p className="text-base sm:text-lg leading-[1.65] text-navy-muted max-w-[54ch] mb-8">
              {siteContent.hero.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <a
                href={siteContent.hero.primaryCta.href}
                className="bg-accent hover:bg-accent-hover text-white font-semibold text-sm sm:text-base px-6 min-h-[48px] inline-flex items-center justify-center rounded-[6px] transition-colors"
              >
                {siteContent.hero.primaryCta.label}
              </a>
              <a
                href={siteContent.hero.secondaryCta.href}
                className="border border-navy-line hover:border-bright-blue hover:bg-navy-card text-white font-semibold text-sm sm:text-base px-6 min-h-[48px] inline-flex items-center justify-center rounded-[6px] transition-colors"
              >
                {siteContent.hero.secondaryCta.label}
              </a>
            </div>
          </div>

          <div className="w-full max-w-[540px] mx-auto lg:max-w-none">
            <OrbitStage />
          </div>
        </div>
      </div>
    </section>
  );
}
