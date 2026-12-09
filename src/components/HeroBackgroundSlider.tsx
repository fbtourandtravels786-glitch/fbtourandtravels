"use client";

import { useEffect, useState } from "react";

export interface HeroSlide {
  src: string;
  alt: string;
  label: string;
  objectPosition?: string;
}

const HERO_SLIDES: readonly HeroSlide[] = [
  {
    src: "/images/hero-kashmir-winter-cottage.jpg",
    alt: "Snow-covered wooden cottage and Himalayan peaks in Kashmir – FB Tour & Travels",
    label: "Kashmir Winter Snow",
    objectPosition: "center center",
  },
  {
    src: "/images/hero-dal-lake-summer-shikara.jpg",
    alt: "Shikara and wooden houseboats on Dal Lake in summer, Srinagar – FB Tour & Travels",
    label: "Dal Lake Summer",
    objectPosition: "center center",
  },
  {
    src: "/images/hero-dal-lake-autumn-chinar.jpg",
    alt: "Golden Chinar leaves and Dal Lake houseboats in autumn, Srinagar – FB Tour & Travels",
    label: "Dal Lake Autumn Chinar",
    objectPosition: "center center",
  },
];

const SLIDE_INTERVAL_MS = 5000;

export function HeroBackgroundSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [activeIndex]);

  return (
    <>
      {/* Full-bleed crossfading Kashmir photography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <img
              key={slide.src}
              src={slide.src}
              alt=""
              fetchPriority={idx === 0 ? "high" : "auto"}
              loading={idx === 0 ? "eager" : "lazy"}
              style={{ objectPosition: slide.objectPosition ?? "center" }}
              className={`absolute inset-0 h-full w-full object-cover brightness-[1.03] contrast-[1.04] saturate-[1.12] transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            />
          );
        })}

        {/* Subtle dark gradient scrim only for text contrast — no white blur so scenery stays sharp & vibrant */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(15,23,42,0.52) 0%, rgba(15,23,42,0.28) 46%, rgba(15,23,42,0.06) 80%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(15,23,42,0.16) 0%, transparent 28%, rgba(15,23,42,0.20) 100%)",
          }}
        />
      </div>

      {/* Subtle Slide Indicator Dots */}
      <div
        role="group"
        aria-label="Hero background photo selector"
        className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 rounded-full bg-white/85 backdrop-blur-xs border border-[#E3EAF6] px-2.5 py-1.5 shadow-sm"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show ${slide.label}`}
              aria-pressed={isActive}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? "w-6 bg-[#166534]"
                  : "w-2 bg-[#0F172A]/25 hover:bg-[#1E3FBF]/60"
              }`}
            />
          );
        })}
      </div>
    </>
  );
}
