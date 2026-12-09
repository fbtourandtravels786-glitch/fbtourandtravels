import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DestinationTabsBar } from "@/components/DestinationTabsBar";
import { EnquiryFormSection } from "@/components/EnquiryFormSection";

export const metadata: Metadata = {
  title:
    "Kashmir Places to Visit – Srinagar, Gulmarg, Pahalgam, Sonamarg & Doodhpathri | FB Tour & Travels",
  description:
    "Explore top travel destinations in Kashmir: Srinagar Dal Lake & Mughal Gardens, Gulmarg snow meadows, Pahalgam valleys, Sonamarg Thajiwas Glacier & Doodhpathri.",
  alternates: {
    canonical: "/destinations/kashmir/",
  },
};

const kashmirSpots = [
  {
    id: "srinagar",
    name: "Srinagar – Dal Lake & Mughal Gardens",
    image: "/images/srinagar-dal-lake-destination.jpg",
    alt: "Srinagar Dal Lake houseboats and shikara boats – FB Tour & Travels",
    description:
      "The summer capital of Jammu & Kashmir welcomes you with cedarwood Dal Lake houseboats, tranquil Shikara rides, historic Mughal Gardens (Nishat Bagh, Shalimar Bagh, Chashme Shahi), Shankaracharya Temple and authentic Kashmiri craft bazaars.",
    highlights: ["Dal Lake & Nigeen Houseboats", "Mughal Gardens & Old City"],
  },
  {
    id: "gulmarg",
    name: "Gulmarg – Meadow of Flowers & Snow",
    image: "/images/gulmarg-holiday-package.webp",
    alt: "Snow at Gulmarg mountain slopes – FB Tour & Travels",
    description:
      "Home to the iconic two-stage Gulmarg Gondola, powdery winter ski slopes and lush wildflower meadows in summer. Gulmarg is a must-visit destination for snow lovers, families and honeymooners.",
    highlights: ["Gulmarg Gondola Phase 1 & 2", "Skiing & Alpine Meadows"],
  },
  {
    id: "pahalgam",
    name: "Pahalgam – Valley of Shepherds",
    image: "/images/pahalgam-destination.webp",
    alt: "Pahalgam pine forests and Lidder River – Kashmir sightseeing by FB Tour & Travels",
    description:
      "Set along the sparkling Lidder River, Pahalgam offers peaceful walks, Betaab Valley, Aru Valley, Chandanwari and Baisaran meadows, reached via Pampore saffron fields and Avantipora ruins.",
    highlights: ["Betaab, Aru & Baisaran Valleys", "Lidder River & Pine Forests"],
  },
  {
    id: "sonamarg",
    name: "Sonamarg – Meadow of Gold",
    image: "/images/sonamarg-destination.webp",
    alt: "Sonamarg alpine valley and Thajiwas Glacier – FB Tour & Travels",
    description:
      "Surrounded by soaring glacial peaks and the Sindh River, Sonamarg is renowned for excursions to Thajiwas Glacier, snow viewpoints and dramatic Himalayan drives toward Zoji La.",
    highlights: ["Thajiwas Glacier", "Sindh River & Zoji La Gateway"],
  },
  {
    id: "doodhpathri",
    name: "Doodhpathri – Valley of Milk",
    image: "/images/doodhpathri-destination.jpg",
    alt: "Emerald green meadows and streams in Doodhpathri Kashmir – FB Tour & Travels",
    description:
      "A tranquil hidden gem roughly 42 km from Srinagar, Doodhpathri charms travellers with rolling green pastures, dense pine groves and the foaming white waters of the Shaliganga stream.",
    highlights: ["Emerald Alpine Meadows", "Shaliganga Mountain Stream"],
  },
];

export default function KashmirDestinationPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Destinations", path: "/destinations/kashmir/" },
          { name: "Kashmir", path: "/destinations/kashmir/" },
        ]}
      />
      <DestinationTabsBar active="kashmir" />

      {/* Destination Hero */}
      <section className="relative overflow-hidden bg-neutral-900 text-white py-14 sm:py-20">
        <img
          src="/images/kashmir-destination.webp"
          alt="Shikara ride on Dal Lake Srinagar at sunset – Kashmir Destinations"
          width={640}
          height={640}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/48" />
        <div className="relative max-w-[1160px] mx-auto px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#166534] text-white text-xs font-extrabold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            Paradise on Earth · 5 Top Places
          </span>
          <h1 className="text-[28px] sm:text-[42px] font-extrabold leading-tight max-w-[820px]">
            Kashmir Destinations – Srinagar, Gulmarg, Pahalgam, Sonamarg &amp;
            Doodhpathri
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#EAF6FB] max-w-[740px] leading-relaxed">
            Discover the iconic valleys, lakes, glaciers and meadows of Jammu
            &amp; Kashmir — guided by our Srinagar local team with 15+ years of
            experience.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="#enquiry-form"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#166534] hover:bg-[#14532D] text-white font-extrabold text-sm transition-colors"
            >
              Plan Your Kashmir Visit
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/40 text-white hover:bg-white/10 font-bold text-sm"
            >
              View Tour Packages
            </Link>
          </div>
        </div>
      </section>

      {/* Top Places in Kashmir */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="max-w-[720px] mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1E40C8] mb-1">
              Kashmir Sightseeing Places
            </p>
            <h2 className="text-[26px] sm:text-[34px] font-extrabold text-[#111111]">
              Top Places to Visit in Kashmir
            </h2>
          </div>

          <div className="space-y-6">
            {kashmirSpots.map((spot) => (
              <article
                key={spot.id}
                id={spot.id}
                className="scroll-mt-24 grid grid-cols-1 md:grid-cols-12 gap-6 items-center rounded-2xl border border-[#1E40C8]/12 bg-[#EAF6FB]/35 p-4 sm:p-6"
              >
                <div className="md:col-span-5 rounded-xl overflow-hidden aspect-[16/10] bg-neutral-200">
                  <img
                    src={spot.image}
                    alt={spot.alt}
                    width={640}
                    height={400}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-7">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#14287F]">
                    {spot.name}
                  </h3>
                  <p className="mt-2.5 text-[15px] text-[#5B6470] leading-relaxed">
                    {spot.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold text-[#14287F]">
                    {spot.highlights.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 bg-[#166534] text-white px-3 py-1 rounded-full"
                      >
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-white"
                          aria-hidden="true"
                        />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <EnquiryFormSection />
    </>
  );
}
