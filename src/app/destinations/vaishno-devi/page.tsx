import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DestinationTabsBar } from "@/components/DestinationTabsBar";
import { EnquiryFormSection } from "@/components/EnquiryFormSection";

export const metadata: Metadata = {
  title:
    "Vaishno Devi Places to Visit – Bhawan, Katra, Shiv Khori & Patnitop | FB Tour & Travels",
  description:
    "Explore sacred places around Mata Vaishno Devi: Shri Mata Vaishno Devi Bhawan, Katra & Banganga, Ardhkuwari Cave, Bhairon Nath Temple, Shiv Khori & Patnitop.",
  alternates: {
    canonical: "/destinations/vaishno-devi/",
  },
};

const vaishnoSpots = [
  {
    id: "vaishno-devi-bhawan",
    name: "Shri Mata Vaishno Devi Bhawan – Trikuta Hills",
    image: "/images/vaishno-devi-tour-package.jpg",
    alt: "Trikuta Mountains and Mata Vaishno Devi Bhawan pilgrimage pathway – FB Tour & Travels",
    description:
      "Nestled inside the sacred Trikuta Caves at 5,200 ft above sea level, Mata Vaishno Devi Bhawan is one of India's most revered pilgrimage shrines, welcoming devotees throughout the year.",
    highlights: ["Holy Trikuta Cave Darshan", "24/7 Illuminated Yatra Track"],
  },
  {
    id: "katra-banganga",
    name: "Katra Base Camp & Banganga",
    image: "/images/kashmir-himalayas-banner-bg.webp",
    alt: "Scenic Trikuta foothills around Katra and Banganga – FB Tour & Travels",
    description:
      "The bustling base town of Katra offers comfortable family hotels, RFID Yatra registration counters, traditional markets and Banganga — the sacred river point where the 12 km pilgrimage trek begins.",
    highlights: ["Yatra Registration & Helipad Base", "Banganga & Charan Paduka"],
  },
  {
    id: "ardhkuwari-bhairon",
    name: "Ardhkuwari Cave & Bhairon Nath Temple",
    image: "/images/kashmir-mountains-cta-bg.webp",
    alt: "Misty mountain slopes leading to Ardhkuwari and Bhairon Nath Temple – FB Tour & Travels",
    description:
      "Halfway along the climb lies the holy Garbhjoon Cave at Ardhkuwari, while Bhairon Nath Temple sits higher up with panoramic views of the Trikuta range and a convenient passenger ropeway from Bhawan.",
    highlights: ["Garbhjoon Cave at Ardhkuwari", "Bhairon Temple Ropeway Views"],
  },
  {
    id: "shiv-khori-patnitop",
    name: "Shiv Khori Cave & Patnitop Hilltop",
    image: "/images/doodhpathri-destination.jpg",
    alt: "Lush green mountain meadows of Patnitop and Sanasar near Katra – FB Tour & Travels",
    description:
      "Devotees often pair their Katra Yatra with the naturally formed Shiv Khori cave shrine of Lord Shiva, Baba Dhansar waterfalls, and the cool cedar forests and meadows of Patnitop & Sanasar.",
    highlights: ["Sacred Shiv Khori Cave", "Patnitop, Nathatop & Sanasar"],
  },
];

export default function VaishnoDeviDestinationPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Destinations", path: "/destinations/vaishno-devi/" },
          { name: "Vaishno Devi", path: "/destinations/vaishno-devi/" },
        ]}
      />
      <DestinationTabsBar active="vaishno-devi" />

      {/* Destination Hero */}
      <section className="relative overflow-hidden bg-neutral-900 text-white py-14 sm:py-20">
        <img
          src="/images/vaishno-devi-tour-package.jpg"
          alt="Trikuta Mountains and Mata Vaishno Devi pilgrimage route in Katra – FB Tour & Travels"
          width={1200}
          height={675}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/50" />
        <div className="relative max-w-[1160px] mx-auto px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#166534] text-white text-xs font-extrabold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            Sacred Pilgrimage · 4 Top Places
          </span>
          <h1 className="text-[28px] sm:text-[42px] font-extrabold leading-tight max-w-[820px]">
            Vaishno Devi Destinations – Bhawan, Katra, Shiv Khori &amp; Patnitop
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#EAF6FB] max-w-[740px] leading-relaxed">
            Discover all key spiritual stops and scenic nearby hill spots around
            Katra and Shri Mata Vaishno Devi Shrine for a peaceful family yatra.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="#enquiry-form"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#166534] hover:bg-[#14532D] text-white font-extrabold text-sm transition-colors"
            >
              Plan Your Vaishno Devi Yatra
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

      {/* Top Places around Vaishno Devi */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="max-w-[720px] mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1E40C8] mb-1">
              Pilgrimage &amp; Nearby Places
            </p>
            <h2 className="text-[26px] sm:text-[34px] font-extrabold text-[#111111]">
              Top Places to Visit in Vaishno Devi &amp; Katra
            </h2>
          </div>

          <div className="space-y-6">
            {vaishnoSpots.map((spot) => (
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
