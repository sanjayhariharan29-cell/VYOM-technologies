import React from "react";
import { siteContent } from "@/data/content";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-navy border-t border-navy-line text-white">
      <div className="max-w-[1120px] mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <Logo theme="dark" />
        <p className="text-sm text-navy-subtle">
          {siteContent.brand.footerSubtitle}
        </p>
      </div>
    </footer>
  );
}
