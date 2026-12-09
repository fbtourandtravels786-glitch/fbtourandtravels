import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DestinationTabsBar } from "@/components/DestinationTabsBar";
import { EnquiryFormSection } from "@/components/EnquiryFormSection";

export const metadata: Metadata = {
  title:
    "Leh Ladakh Places to Visit – Leh, Nubra Valley, Pangong Lake & Khardung La | FB Tour & Travels",
  description:
    "Explore top destinations in Leh Ladakh: Leh City monasteries, Nubra Valley sand dunes, Pangong Tso Lake, Khardung La Pass, Magnetic Hill & Kargil.",
  alternates: {
    canonical: "/destinations/leh-ladakh/",
  },
};

const ladakhSpots = [
  {
    id: "leh-city",
    name: "Leh City – Shanti Stupa, Leh Palace & Monasteries",
    image: "/images/blog-best-time-leh-ladakh.webp",
    alt: "Leh City monasteries and dramatic Himalayan landscape in Ladakh – FB Tour & Travels",
    description:
      "The cultural heart of Ladakh sits at 11,500 ft, offering serene views from Shanti Stupa, the historic 17th-century Leh Palace, Hall of Fame museum, and iconic Buddhist monasteries including Thiksey, Hemis and Shey.",
    highlights: ["Shanti Stupa & Leh Palace", "Thiksey & Hemis Monasteries"],
  },
  {
    id: "nubra-valley",
    name: "Nubra Valley – Hunder Sand Dunes & Diskit Monastery",
    image: "/images/leh-ladakh-nubra-camel-safari-fb-tour-and-travels.webp",
    alt: "Double-humped Bactrian camel safari at Hunder sand dunes in Nubra Valley, Ladakh – FB Tour & Travels",
    description:
      "Cross into the lush orchard-lined Nubra Valley to witness the towering Maitreya Buddha statue at Diskit Monastery, silvery cold-desert sand dunes of Hunder, and unique double-humped Bactrian camels.",
    highlights: ["Hunder Sand Dunes & Camel Safari", "Diskit Monastery & Turtuk"],
  },
  {
    id: "pangong-lake",
    name: "Pangong Tso – Turquoise High-Altitude Lake",
    image: "/images/leh-ladakh-pangong-lake-fb-tour-and-travels.webp",
    alt: "Turquoise waters of Pangong Lake surrounded by snow mountains in Leh Ladakh – FB Tour & Travels",
    description:
      "Stretching across India and Tibet at over 14,000 ft, Pangong Lake mesmerizes visitors as its crystal waters shift shades from turquoise to deep sapphire blue from sunrise to sunset.",
    highlights: ["Shyok Valley Scenic Drive", "Lakeside Sunset & Starry Skies"],
  },
  {
    id: "khardung-la",
    name: "Khardung La, Magnetic Hill & Sangam Confluence",
    image: "/images/leh-ladakh-destination.webp",
    alt: "High-altitude mountain passes and alpine lake views in Leh Ladakh – FB Tour & Travels",
    description:
      "Experience legendary Himalayan drives across Khardung La Pass and Chang La Pass, witness the gravity-defying Magnetic Hill, and admire the meeting of the Indus and Zanskar rivers at Sangam.",
    highlights: ["Khardung La & Chang La Passes", "Indus–Zanskar Sangam & Magnetic Hill"],
  },
];

export default function LehLadakhDestinationPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Destinations", path: "/destinations/leh-ladakh/" },
          { name: "Leh Ladakh", path: "/destinations/leh-ladakh/" },
        ]}
      />
      <DestinationTabsBar active="leh-ladakh" />

      {/* Destination Hero */}
      <section className="relative overflow-hidden bg-neutral-900 text-white py-14 sm:py-20">
        <img
          src="/images/leh-ladakh-destination.webp"
          alt="Pangong Lake and Himalayan mountains in Leh Ladakh – FB Tour & Travels"
          width={900}
          height={502}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/48" />
        <div className="relative max-w-[1160px] mx-auto px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#166534] text-white text-xs font-extrabold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            Land of High Passes · 4 Top Places
          </span>
          <h1 className="text-[28px] sm:text-[42px] font-extrabold leading-tight max-w-[820px]">
            Leh Ladakh Destinations – Leh, Nubra Valley, Pangong Lake &amp;
            Khardung La
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#EAF6FB] max-w-[740px] leading-relaxed">
            Explore dramatic mountain passes, ancient monasteries, cold-desert
            dunes and turquoise alpine lakes across Leh Ladakh with experienced
            local mountain support.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="#enquiry-form"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#166534] hover:bg-[#14532D] text-white font-extrabold text-sm transition-colors"
            >
              Plan Your Ladakh Visit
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

      {/* Top Places in Leh Ladakh */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="max-w-[720px] mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1E40C8] mb-1">
              Ladakh Sightseeing Places
            </p>
            <h2 className="text-[26px] sm:text-[34px] font-extrabold text-[#111111]">
              Top Places to Visit in Leh Ladakh
            </h2>
          </div>

          <div className="space-y-6">
            {ladakhSpots.map((spot) => (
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
