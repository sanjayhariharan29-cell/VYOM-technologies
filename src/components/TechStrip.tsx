"use client";

import React, { useState } from "react";
import { siteContent } from "@/data/content";

export function TechStrip() {
  const [tapPaused, setTapPaused] = useState(false);

  return (
    <section
      aria-label="Technologies we build with"
      className="bg-navy border-y border-navy-line overflow-hidden"
    >
      <div
        className="marquee-wrapper py-4"
        onClick={() => setTapPaused((prev) => !prev)}
        title={tapPaused ? "Tap to resume marquee" : "Hover or tap to pause marquee"}
      >
        <div
          className="marquee-track"
          style={tapPaused ? { animationPlayState: "paused" } : undefined}
        >
          <ul className="flex items-center shrink-0">
            {siteContent.techStack.map((tech) => (
              <li
                key={`primary-${tech}`}
                className="inline-flex items-center whitespace-nowrap"
              >
                <span className="font-display text-sm sm:text-base font-medium tracking-[0.01em] text-navy-muted px-4 sm:px-5">
                  {tech}
                </span>
                <span
                  aria-hidden="true"
                  className="text-amber font-display font-bold text-sm sm:text-base select-none"
                >
                  /
                </span>
              </li>
            ))}
          </ul>

          <ul
            aria-hidden="true"
            className="marquee-duplicate flex items-center shrink-0"
          >
            {siteContent.techStack.map((tech) => (
              <li
                key={`duplicate-${tech}`}
                className="inline-flex items-center whitespace-nowrap"
              >
                <span className="font-display text-sm sm:text-base font-medium tracking-[0.01em] text-navy-muted px-4 sm:px-5">
                  {tech}
                </span>
                <span className="text-amber font-display font-bold text-sm sm:text-base select-none">
                  /
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
