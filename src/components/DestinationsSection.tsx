import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { destinations } from "@/data/destinations";

export function DestinationsSection() {
  return (
    <section
      id="top-destinations"
      className="py-12 sm:py-16 bg-[#EAF6FB]/55 border-y border-[#1E40C8]/8"
    >
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
        {/* Centered Header like Reference */}
        <div className="text-center max-w-[680px] mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1E40C8] mb-1.5">
            Explore Paradise
          </p>
          <h2 className="text-[26px] sm:text-[34px] font-extrabold text-[#111111] leading-tight">
            Top Travel Destinations
          </h2>
          <p className="mt-2.5 text-[15px] text-[#5B6470] leading-relaxed">
            Explore our handpicked destinations across Jammu &amp; Kashmir and
            Leh Ladakh — crafted by local experts who know every valley and pass.
          </p>
        </div>

        <div className="mt-4 mb-5 flex justify-end">
          <Link
            href="/packages"
            className="inline-flex items-center gap-1 text-sm font-bold text-[#1E40C8] hover:text-[#14287F] transition-colors"
          >
            <span>View All Packages</span>
            <span className="w-5 h-5 rounded-full bg-[#1E40C8] text-white inline-flex items-center justify-center">
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </Link>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {destinations.map((dest, idx) => (
            <Link
              key={dest.id}
              href={dest.href}
              className={`group relative block h-[255px] rounded-[10px] overflow-hidden shadow-[0_6px_20px_rgba(15,23,42,0.12)] bg-neutral-900 ${
                idx === 0 || dest.id === "manali" ? "sm:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <img
                src={dest.image}
                alt={dest.imageAlt}
                width={640}
                height={420}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Subtle neutral dark bottom scrim only for text contrast (no blue shading) */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-black/75 via-black/30 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <h3 className="text-[20px] font-extrabold leading-tight drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
                      {dest.name}
                    </h3>
                    <p className="text-[13px] text-white/90 mt-0.5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
                      {dest.subtitle}
                    </p>
                  </div>
                </div>

                {/* Horizontal white divider line like reference */}
                <div className="my-2.5 h-[1.5px] w-full bg-white/40 rounded-full" />

                <div className="flex items-center justify-between gap-2 text-[12.5px]">
                  <span className="font-medium text-white/90">
                    Must-Visit Destination
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-white group-hover:underline transition-colors">
                    Explore Places
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
