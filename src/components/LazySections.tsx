"use client";

import dynamic from "next/dynamic";

export const LazyBuildYoursSection = dynamic(() =>
  import("./BuildYoursSection").then((m) => m.BuildYoursSection)
);

export const LazyWhyVyomSection = dynamic(() =>
  import("./WhyVyomSection").then((m) => m.WhyVyomSection)
);

export const LazyContactSection = dynamic(() =>
  import("./ContactSection").then((m) => m.ContactSection)
);
