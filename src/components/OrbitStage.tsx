"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import dynamic from "next/dynamic";
import { siteContent } from "@/data/content";
import { LogoMarkPaths } from "./Logo";
import { useOrbitScroll, type OrbitLayerId } from "./OrbitScrollProvider";

function OrbitSvgFallback({
  highlightedLayer,
}: {
  highlightedLayer: OrbitLayerId;
}) {
  return (
    <svg
      viewBox="0 0 480 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Concentric orbits representing Data, Services, Interface, and Delivery around the Vyom Technology core"
      className="w-full h-auto block"
    >
      {siteContent.hero.orbits.map((orbit) => {
        const isLit = highlightedLayer === orbit.id;
        return (
          <circle
            key={orbit.id}
            cx="240"
            cy="240"
            r={orbit.radius}
            stroke={isLit ? orbit.dotColor : "#4B6190"}
            strokeOpacity={isLit ? 1 : 0.85}
            strokeWidth={isLit ? "2" : "1.25"}
          />
        );
      })}

      <circle cx="240" cy="240" r="44" fill="#1F43D1" />
      <g transform="translate(205 218) scale(0.58)">
        <LogoMarkPaths color="#FFFFFF" />
      </g>
    </svg>
  );
}

const emptySubscribe = () => () => {};
let cachedWebglSupport: boolean | null = null;

function getWebglSnapshot(): boolean {
  if (cachedWebglSupport !== null) return cachedWebglSupport;
  try {
    const testCanvas = document.createElement("canvas");
    cachedWebglSupport = Boolean(
      testCanvas.getContext("webgl2") || testCanvas.getContext("webgl")
    );
  } catch {
    cachedWebglSupport = false;
  }
  return cachedWebglSupport;
}

const getWebglServerSnapshot = () => false;

const LazyOrbitCanvas = dynamic(() => import("./OrbitCanvas"), {
  ssr: false,
});

type OrbitStageProps = {
  compact?: boolean;
};

export function OrbitStage({ compact = false }: OrbitStageProps) {
  const { activeLayer, scrollProgress, reducedMotion } = useOrbitScroll();
  const [selectedLayer, setSelectedLayer] = useState<OrbitLayerId | null>(null);
  const [hoveredLayer, setHoveredLayer] = useState<OrbitLayerId | null>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const webglReady = useSyncExternalStore(
    emptySubscribe,
    getWebglSnapshot,
    getWebglServerSnapshot
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const labelRefs = useRef<Record<OrbitLayerId, HTMLButtonElement | null>>({
    data: null,
    services: null,
    interface: null,
    delivery: null,
  });

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsNearViewport(entry.isIntersecting);
        }
      },
      { rootMargin: "240px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selectedLayer) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedLayer(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedLayer]);

  const inspectedLayer = selectedLayer ?? hoveredLayer;
  const highlightedLayer = inspectedLayer ?? activeLayer;
  const inspectedOrbit = inspectedLayer
    ? siteContent.hero.orbits.find((orbit) => orbit.id === inspectedLayer)
    : null;

  const handleToggleLayer = (layer: OrbitLayerId) => {
    setSelectedLayer((prev) => (prev === layer ? null : layer));
  };

  const handleProjectLabel = useCallback(
    (id: OrbitLayerId, x: number, y: number, visible: boolean) => {
      const labelEl = labelRefs.current[id];
      if (!labelEl) return;
      labelEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      labelEl.style.opacity = visible ? "1" : "0";
    },
    []
  );

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const node = containerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
    pointerRef.current = { x: nx, y: ny };
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full"
    >
      {/* 3D stage directly on page background */}
      <div
        className={`relative w-full overflow-hidden ${
          compact
            ? "h-[340px] xl:h-[380px]"
            : "h-[360px] sm:h-[430px] lg:h-[460px]"
        }`}
      >
        {webglReady && isNearViewport ? (
          <LazyOrbitCanvas
            highlightedLayer={highlightedLayer}
            scrollProgress={scrollProgress}
            reducedMotion={reducedMotion}
            pointerRef={pointerRef}
            onProjectLabel={handleProjectLabel}
            onHoverLayer={setHoveredLayer}
            onSelectLayer={handleToggleLayer}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-4">
            <div className="w-full max-w-[300px]">
              <OrbitSvgFallback highlightedLayer={highlightedLayer} />
            </div>
          </div>
        )}

        {/* Floating pill labels following each planet */}
        {webglReady && isNearViewport && (
          <div className="pointer-events-none absolute inset-0">
            {siteContent.hero.orbits.map((orbit) => {
              const isSelected = selectedLayer === orbit.id;
              const isLit = highlightedLayer === orbit.id;

              return (
                <button
                  key={orbit.id}
                  ref={(el) => {
                    labelRefs.current[orbit.id] = el;
                  }}
                  type="button"
                  aria-pressed={isSelected}
                  aria-label={`Inspect ${orbit.label} layer`}
                  onMouseEnter={() => {
                    if (
                      typeof window !== "undefined" &&
                      window.matchMedia("(hover: hover)").matches
                    ) {
                      setHoveredLayer(orbit.id);
                    }
                  }}
                  onMouseLeave={() => setHoveredLayer(null)}
                  onClick={() => handleToggleLayer(orbit.id)}
                  className={`pointer-events-auto absolute top-0 left-0 rounded-full bg-navy/85 backdrop-blur-xs border px-3 py-1 text-xs font-medium text-white inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap min-h-[28px] ${
                    isSelected || isLit
                      ? "border-bright-blue"
                      : "border-[#4B6190]/60 hover:border-bright-blue"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: orbit.dotColor }}
                  />
                  <span>{orbit.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Layer detail panel when hovering or tapping a planet or pill */}
        {inspectedOrbit && (
          <div
            role="region"
            aria-label={`${inspectedOrbit.label} layer details`}
            className="absolute left-2 right-2 bottom-2 z-20 rounded-[12px] bg-navy/95 border border-navy-line p-4 shadow-lg"
          >
            <div className="flex items-start justify-between gap-3 mb-1.5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-amber">
                  {inspectedOrbit.sectionName} layer
                </p>
                <h3 className="font-display font-semibold text-base text-white">
                  {inspectedOrbit.label}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedLayer(null);
                  setHoveredLayer(null);
                }}
                aria-label={`Close ${inspectedOrbit.label} layer details`}
                className="min-h-[44px] min-w-[44px] -mt-2 -mr-2 inline-flex items-center justify-center rounded-[6px] text-navy-muted hover:text-white hover:bg-navy-card transition-colors cursor-pointer"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 4L12 12M12 4L4 12"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <p className="text-xs sm:text-sm leading-[1.55] text-navy-muted mb-3">
              {inspectedOrbit.summary}
            </p>

            <ul
              aria-label={`Tools used for ${inspectedOrbit.label}`}
              className="flex flex-wrap gap-1.5"
            >
              {inspectedOrbit.tools.map((tool) => (
                <li
                  key={tool}
                  className="bg-navy-chip text-navy-muted text-xs font-medium px-2.5 py-1 rounded-[6px]"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <p className="text-xs text-navy-subtle text-center mt-2">
        Move your cursor to turn the system
      </p>
    </div>
  );
}
