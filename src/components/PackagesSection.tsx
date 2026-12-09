"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Flame,
  ArrowRight,
  Tag,
  Clock,
  Check,
} from "lucide-react";
import { CallIcon, WhatsAppIcon } from "@/components/BrandIcons";
import type { TourPackage } from "@/data/packages";
import { siteConfig, buildWhatsAppLink } from "@/config/site.config";
import { CallbackModal } from "@/components/CallbackModal";
import { useManagedPackages } from "@/lib/adminStore";

interface PackagesSectionProps {
  packages?: TourPackage[];
  showViewAll?: boolean;
  headingAs?: "h1" | "h2";
  sectionTitle?: string;
  enableFilter?: boolean;
}

const filterOptions: Array<{
  key: "All" | TourPackage["destination"];
  label: string;
}> = [
  { key: "All", label: "All Packages" },
  { key: "Kashmir", label: "Kashmir" },
  { key: "Leh Ladakh", label: "Leh Ladakh" },
  { key: "Manali", label: "Manali" },
  { key: "Vaishno Devi", label: "Vaishno Devi" },
];

export function PackagesSection({
  packages,
  showViewAll = true,
  headingAs = "h2",
  sectionTitle,
  enableFilter = false,
}: PackagesSectionProps) {
  const managedPackages = useManagedPackages(packages);
  const [selectedPkg, setSelectedPkg] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<
    "All" | TourPackage["destination"]
  >("All");

  const visiblePackages =
    enableFilter && activeFilter !== "All"
      ? managedPackages.filter((pkg) => pkg.destination === activeFilter)
      : managedPackages;

  return (
    <section
      id="trending-packages"
      className="relative py-10 sm:py-14 bg-gradient-to-b from-white via-[#EAF6FB]/45 to-white overflow-hidden"
    >
      {/* Subtle reference-style decorative background glows (GPU-free radial gradients) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-24 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(22,101,52,0.16)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(30,64,200,0.12)_0%,transparent_70%)]"
      />

      <div className="relative max-w-[1180px] mx-auto px-4 sm:px-6">
        {/* Section Header matching Reference */}
        <div className="flex items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#166534] border border-[#14532D] text-white text-[10.5px] sm:text-[11px] font-bold uppercase tracking-wider mb-2">
              <Flame className="w-3.5 h-3.5 text-white" aria-hidden="true" />
              Trending Now
            </span>
            {headingAs === "h1" ? (
              <h1 className="text-[28px] sm:text-[36px] font-extrabold text-[#111111] leading-tight">
                {sectionTitle || (
                  <>
                    Best Kashmir &amp; Ladakh{" "}
                    <span className="text-[#1E40C8]">Tour Packages</span>
                  </>
                )}
              </h1>
            ) : (
              <h2 className="text-[26px] sm:text-[34px] font-extrabold text-[#111111] leading-tight">
                {sectionTitle || (
                  <>
                    Best Kashmir &amp; Ladakh{" "}
                    <span className="text-[#1E40C8]">Tour Packages</span>
                  </>
                )}
              </h2>
            )}
            <p className="hidden sm:block text-[15px] text-[#5B6470] mt-2">
              Hand-picked itineraries curated by our Srinagar destination experts — hotels, houseboats, private transport &amp; local support included.
            </p>
          </div>

          {showViewAll && (
            <Link
              href="/packages"
              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full border-[1.5px] border-[#14287F] text-[#14287F] hover:bg-[#14287F] hover:text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Styled Destination Filter Buttons */}
        {enableFilter && (
          <div
            role="tablist"
            aria-label="Filter packages by destination"
            className="flex flex-wrap items-center gap-2.5 mb-6"
          >
            {filterOptions.map((opt) => {
              const count =
                opt.key === "All"
                  ? managedPackages.length
                  : managedPackages.filter((p) => p.destination === opt.key)
                      .length;
              const isSelected = activeFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(opt.key)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-gradient-to-r from-[#1E40C8] to-[#14287F] text-white shadow-[0_6px_16px_rgba(20,40,127,0.22)]"
                      : "bg-white border border-[#1E40C8]/20 text-[#14287F] hover:border-[#1E40C8] hover:bg-[#EAF6FB]"
                  }`}
                >
                  <span>{opt.label}</span>
                  <span
                    className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-[#166534] text-white"
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Cards Row: Mobile horizontal snap-scroll / Desktop balanced grid */}
        <div
          className={`flex sm:grid sm:grid-cols-2 ${
            visiblePackages.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
          } gap-4 sm:gap-5 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 sm:pb-0`}
        >
          {visiblePackages.map((pkg) => {
            const pkgWaUrl = buildWhatsAppLink(
              `Hi ${siteConfig.brandName}, I am interested in the ${pkg.title} (${pkg.duration}, starting ${pkg.priceFormatted}/adult). Please share full itinerary & details.`
            );

            return (
              <article
                key={pkg.id}
                id={pkg.id}
                className="fb-package-card shrink-0 w-[84%] sm:w-auto snap-start flex flex-col justify-between p-2"
              >
                <div>
                  {/* Image Container (1.875/1 ratio like reference) */}
                  <div className="relative aspect-[1.875/1] rounded-[8px] overflow-hidden bg-[#EAF6FB]">
                    <img
                      src={pkg.image}
                      alt={pkg.imageAlt}
                      width={450}
                      height={240}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    {pkg.saveFormatted ? (
                      <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] bg-[#166534] text-white text-[11px] font-extrabold shadow-sm">
                        <Tag className="w-3 h-3" aria-hidden="true" />
                        Save {pkg.saveFormatted}
                      </span>
                    ) : (
                      <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] bg-[#14287F] text-white text-[11px] font-bold shadow-sm">
                        {pkg.category}
                      </span>
                    )}

                    <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#14532D]/95 text-white text-[10.5px] font-bold">
                      <Clock className="w-3 h-3 text-white" aria-hidden="true" />
                      {pkg.duration}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="px-1.5 pt-3">
                    <p className="text-[12px] font-semibold text-[#5B6470]">
                      {pkg.durationLong}
                    </p>
                    <h3 className="mt-1 text-[15.5px] sm:text-[16px] font-extrabold text-[#111111] leading-snug min-h-[42px]">
                      {pkg.title}
                    </h3>

                    {/* Route Highlight Bar (Reference style) */}
                    <div className="mt-2 flex items-center justify-between gap-1 rounded-[6px] bg-[#EAF6FB] px-2.5 py-1.5 text-[11.5px] font-semibold text-[#14287F]">
                      <span className="truncate">{pkg.routeSummary}</span>
                      {pkg.routeExtra && (
                        <span className="shrink-0 font-bold text-[#1E40C8]">
                          {pkg.routeExtra}
                        </span>
                      )}
                    </div>

                    {/* Short 3-4 Day-by-Day Highlight Bullets */}
                    <ul className="mt-2.5 space-y-1.5">
                      {pkg.highlights.map((bullet, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-1.5 text-[12.5px] text-[#5B6470] leading-snug"
                        >
                          <Check
                            className="w-3.5 h-3.5 text-[#1E40C8] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Pricing & Action Row */}
                <div className="px-1.5 pt-3 mt-3 border-t border-slate-100">
                  <div className="flex items-center gap-2 min-h-[20px]">
                    {pkg.oldPriceFormatted && (
                      <span className="text-[12px] text-[#5B6470] line-through">
                        {pkg.oldPriceFormatted}
                      </span>
                    )}
                    {pkg.saveFormatted && (
                      <span className="px-2 py-0.5 rounded bg-[#166534] text-white text-[10.5px] font-extrabold uppercase">
                        Save {pkg.saveFormatted}
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-[20px] font-extrabold text-[#111111]">
                      {pkg.priceFormatted}
                    </span>
                    <span className="text-[12px] font-medium text-[#5B6470]">
                      /adult
                    </span>
                  </div>

                  {/* Call + WhatsApp + Request Callback Buttons */}
                  <div className="mt-3 flex items-center gap-1.5">
                    <a
                      href={siteConfig.phone1Href}
                      aria-label={`Call FB Tour & Travels about ${pkg.title}`}
                      className="w-10 h-10 shrink-0 rounded-[7px] border-[1.5px] border-[#1E40C8] text-[#1E40C8] hover:bg-[#1E40C8] hover:text-white flex items-center justify-center transition-colors"
                    >
                      <CallIcon className="w-4 h-4" />
                    </a>
                    <a
                      href={pkgWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp FB Tour & Travels about ${pkg.title}`}
                      className="w-10 h-10 shrink-0 rounded-[7px] bg-[#166534] text-white hover:bg-[#14532D] flex items-center justify-center transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedPkg(pkg.title)}
                      className="flex-1 h-10 rounded-[7px] bg-gradient-to-r from-[#1E40C8] to-[#14287F] hover:from-[#14287F] hover:to-[#1E40C8] text-white font-bold text-[12.5px] tracking-wide px-2 shadow-xs transition-all cursor-pointer"
                    >
                      Request Callback
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <CallbackModal
        open={selectedPkg !== null}
        packageTitle={selectedPkg || ""}
        onClose={() => setSelectedPkg(null)}
      />
    </section>
  );
}
