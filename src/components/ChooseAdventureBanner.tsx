"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/BrandIcons";

interface AdventurePanel {
  id: string;
  label: string;
  title: string;
  highlights: string;
  price: string;
  ctaLabel: string;
  ctaHref: string;
  whatsappHref: string;
  whatsappAriaLabel: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition: string;
}

const panels: readonly AdventurePanel[] = [
  {
    id: "kashmir",
    label: "PARADISE ON EARTH",
    title: "Kashmir",
    highlights:
      "Dal Lake houseboats · Gulmarg snow · Pahalgam valleys · Sonamarg glaciers",
    price: "From ₹11,999 /person",
    ctaLabel: "View Kashmir Packages",
    ctaHref: "#packages",
    whatsappHref:
      "https://wa.me/918899411183?text=Hi%20FB%20Tour%20%26%20Travels%2C%20I%20want%20details%20about%20a%20Kashmir%20package",
    whatsappAriaLabel: "Chat on WhatsApp about Kashmir",
    imageSrc: "/images/kashmir-dal-lake-shikara-fb-tour-and-travels.webp",
    imageAlt:
      "Shikaras on Dal Lake at dusk, Srinagar – Kashmir tour packages by FB Tour & Travels",
    objectPosition: "center bottom",
  },
  {
    id: "ladakh",
    label: "LAND OF HIGH PASSES",
    title: "Leh Ladakh",
    highlights: "Pangong Lake · Nubra Valley · Khardung La · Monasteries",
    price: "From ₹23,000 /person",
    ctaLabel: "View Ladakh Packages",
    ctaHref: "#packages",
    whatsappHref:
      "https://wa.me/918899411183?text=Hi%20FB%20Tour%20%26%20Travels%2C%20I%20want%20details%20about%20a%20Leh%20Ladakh%20package",
    whatsappAriaLabel: "Chat on WhatsApp about Ladakh",
    imageSrc: "/images/leh-ladakh-pangong-lake-fb-tour-and-travels.webp",
    imageAlt:
      "Yak at Pangong Lake, Leh Ladakh – Ladakh tour packages by FB Tour & Travels",
    objectPosition: "center",
  },
];

function AdventureHalf({
  panel,
  isActive,
  onToggle,
  onMousePointerEnter,
}: {
  panel: AdventurePanel;
  isActive: boolean;
  onToggle: (id: string) => void;
  onMousePointerEnter: () => void;
}) {
  return (
    <div
      data-active={isActive ? "true" : "false"}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) return;
        onToggle(panel.id);
      }}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          onMousePointerEnter();
        }
      }}
      className="adventure-half relative min-h-0 min-w-0 overflow-hidden bg-neutral-900 cursor-pointer touch-manipulation select-none"
    >
      <Image
        src={panel.imageSrc}
        alt={panel.imageAlt}
        width={706}
        height={452}
        loading="lazy"
        style={{ objectPosition: panel.objectPosition }}
        className="adventure-photo absolute inset-0 w-full h-full object-cover"
      />

      {/* Subtle neutral bottom scrim only behind text so image stays natural without blue shading */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(0, 0, 0, 0.56) 0%, rgba(0, 0, 0, 0.22) 28%, transparent 50%)",
        }}
      />

      {/* Bottom-left white content overlay */}
      <div
        className={`relative z-10 h-full flex flex-col justify-end items-start px-4 sm:px-6 md:px-7 md:py-7 text-white ${
          panel.id === "kashmir" ? "pt-3 pb-6" : "pt-5 pb-4"
        }`}
      >
        <span className="inline-block px-2.5 py-1 rounded bg-[#166534]/95 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.14em] text-white leading-none shadow-xs">
          {panel.label}
        </span>

        <h2 className="mt-1 md:mt-1.5 font-extrabold text-[28px] sm:text-[34px] md:text-[40px] leading-[1.08] tracking-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)]">
          {panel.title}
        </h2>

        <p className="mt-1 md:mt-1.5 text-[13px] sm:text-[13.5px] md:text-[14px] text-white/95 leading-snug max-w-[460px] drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)]">
          {panel.highlights}
        </p>

        <span className="mt-2 md:mt-2.5 inline-flex items-center px-3 py-0.5 md:py-1 rounded-full bg-[#166534] text-white text-[11.5px] md:text-[12px] font-extrabold tracking-tight shadow-sm">
          {panel.price}
        </span>

        <div className="mt-2.5 md:mt-3.5 flex items-center gap-2.5 w-full md:w-auto">
          <a
            href={panel.ctaHref}
            className="flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 h-10 sm:h-11 rounded-lg bg-white text-[#1E40C8] hover:bg-[#EAF6FB] hover:text-[#14287F] font-bold text-[13px] sm:text-[14px] shadow-md transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166534]"
          >
            <span>{panel.ctaLabel}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>

          <a
            href={panel.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={panel.whatsappAriaLabel}
            className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#166534] text-white hover:bg-[#14532D] flex items-center justify-center shadow-md transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166534]"
          >
            <WhatsAppIcon className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function ChooseAdventureBanner() {
  const [activePanel, setActivePanel] = useState<string | null>(null);
  const splitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activePanel) return;

    const handleOutsidePointerDown = (e: PointerEvent) => {
      if (splitRef.current && !splitRef.current.contains(e.target as Node)) {
        setActivePanel(null);
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointerDown);
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointerDown);
    };
  }, [activePanel]);

  const handleToggle = (id: string) => {
    setActivePanel((prev) => (prev === id ? null : id));
  };

  const handleClear = () => {
    setActivePanel((prev) => (prev !== null ? null : prev));
  };

  return (
    <section
      aria-label="Choose Your Adventure – Kashmir or Ladakh"
      className="bg-white pt-7 pb-1 sm:pt-9 sm:pb-2"
    >
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
        <div
          ref={splitRef}
          data-has-active={activePanel ? "true" : "false"}
          onMouseLeave={handleClear}
          className="adventure-split relative flex flex-col md:flex-row h-[580px] sm:h-[600px] md:h-[420px] rounded-2xl overflow-hidden shadow-[0_10px_32px_rgba(15,23,42,0.14)] border border-[#1E40C8]/12 bg-neutral-900"
        >
          <AdventureHalf
            panel={panels[0]}
            isActive={activePanel === panels[0].id}
            onToggle={handleToggle}
            onMousePointerEnter={handleClear}
          />

          {/* Dark-green divider with centered navy-on-white "OR" badge */}
          <div
            aria-hidden="true"
            className="relative z-20 shrink-0 h-[2px] w-full md:h-full md:w-[2px] bg-[#166534]"
          >
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white text-[#14287F] border-2 border-[#166534] font-extrabold text-[11px] tracking-wider flex items-center justify-center shadow-[0_4px_12px_rgba(20,40,127,0.28)] select-none">
              OR
            </span>
          </div>

          <AdventureHalf
            panel={panels[1]}
            isActive={activePanel === panels[1].id}
            onToggle={handleToggle}
            onMousePointerEnter={handleClear}
          />
        </div>
      </div>
    </section>
  );
}
