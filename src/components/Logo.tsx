import React from "react";

type LogoProps = {
  theme?: "dark" | "light";
  showText?: boolean;
};

export function LogoMarkPaths({ color = "currentColor" }: { color?: string }) {
  return (
    <>
      {/* Left and right curly braces */}
      <path
        d="M44 11H40C37.5 11 36.5 12.5 36.5 15V31.5C36.5 34.2 34.5 36.3 31.5 37.5C34.5 38.7 36.5 40.8 36.5 43.5V60C36.5 62.5 37.5 64 40 64H44"
        stroke={color}
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M76 11H80C82.5 11 83.5 12.5 83.5 15V31.5C83.5 34.2 85.5 36.3 88.5 37.5C85.5 38.7 83.5 40.8 83.5 43.5V60C83.5 62.5 82.5 64 80 64H76"
        stroke={color}
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Sweeping horizon arc */}
      <path d="M5 55Q60 19 115 55Q60 28 5 55Z" fill={color} />

      {/* Outer left circuit loop */}
      <path
        d="M36.5 23H29L22 36L29 53H36.5"
        stroke={color}
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="22" cy="36" r="2.9" fill={color} />
      <circle cx="29" cy="53" r="2.5" fill={color} />

      {/* Outer right circuit loop */}
      <path
        d="M83.5 23H91L98 36L91 53H83.5"
        stroke={color}
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="98" cy="36" r="2.9" fill={color} />
      <circle cx="91" cy="53" r="2.5" fill={color} />

      {/* Inner circuit traces (above horizon arc) */}
      <path
        d="M46 21H53L58 16H69"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="46" cy="21" r="2.4" fill={color} />
      <circle cx="69" cy="16" r="2.4" fill={color} />

      <path
        d="M37 29H54L60 23H72"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="72" cy="23" r="2.4" fill={color} />

      <path
        d="M66 30H83"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="66" cy="30" r="2.4" fill={color} />

      {/* Inner circuit traces (below horizon arc) */}
      <path
        d="M37 48H52"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="52" cy="48" r="2.4" fill={color} />

      <path
        d="M48 58H56L61 52H74"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="48" cy="58" r="2.4" fill={color} />
      <circle cx="61" cy="52" r="2.4" fill={color} />
      <circle cx="74" cy="52" r="2.4" fill={color} />
    </>
  );
}

export function Logo({ theme = "dark", showText = true }: LogoProps) {
  const textColor = theme === "dark" ? "text-white" : "text-ink";
  const subTextColor = theme === "dark" ? "text-navy-muted" : "text-muted";

  return (
    <span className="inline-flex items-center gap-3">
      <svg
        width="56"
        height="36"
        viewBox="0 0 120 76"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Vyom Technology logo mark"
        className={`shrink-0 ${textColor}`}
      >
        <LogoMarkPaths />
      </svg>

      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-lg font-bold tracking-[-0.025em] ${textColor}`}
          >
            Vyom
          </span>
          <span
            className={`font-display text-[11px] font-semibold tracking-[0.06em] mt-0.5 ${subTextColor}`}
          >
            Technology
          </span>
        </span>
      )}
    </span>
  );
}
