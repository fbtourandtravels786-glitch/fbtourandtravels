import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DestinationTabsBar } from "@/components/DestinationTabsBar";
import { EnquiryFormSection } from "@/components/EnquiryFormSection";

export const metadata: Metadata = {
  title:
    "Manali Places to Visit – Solang Valley, Atal Tunnel, Rohtang Pass & Kullu | FB Tour & Travels",
  description:
    "Explore top destinations in Manali: Solang Valley snow point, Atal Tunnel & Sissu, Rohtang Pass, Hadimba Devi Temple, Old Manali, Kullu & Kasol.",
  alternates: {
    canonical: "/destinations/manali/",
  },
};

const manaliSpots = [
  {
    id: "solang-valley",
    name: "Solang Valley – Snow Slopes & Adventure Hub",
    image: "/images/manali-tour-package.jpg",
    alt: "Snow-dusted Himalayan peaks and pine forests of Manali and Solang Valley – FB Tour & Travels",
    description:
      "Located 14 km from Manali town, Solang Valley is famous for panoramic glacier views, winter skiing, paragliding, ropeway rides, zorbing and snow scooters surrounded by towering pine slopes.",
    highlights: ["Paragliding & Ropeway Views", "Winter Snow & Skiing Point"],
  },
  {
    id: "atal-tunnel-sissu",
    name: "Atal Tunnel & Sissu – Lahaul Valley Gateway",
    image: "/images/kashmir-mountains-cta-bg.webp",
    alt: "High mountain peaks around Atal Tunnel and Sissu Valley near Manali – FB Tour & Travels",
    description:
      "Drive through the engineering marvel of Atal Tunnel under Rohtang Pass to enter Lahaul Valley, home to Sissu Waterfall, Sissu Lake and dramatic snow-covered mountain cliffs.",
    highlights: ["Atal Tunnel Scenic Drive", "Sissu Waterfall & Lahaul Views"],
  },
  {
    id: "rohtang-pass",
    name: "Rohtang Pass – High Himalayan Snow Point",
    image: "/images/about-fb-tour-and-travels.webp",
    alt: "Snow peaks at Rohtang Pass near Manali – FB Tour & Travels",
    description:
      "Perched at 13,050 ft on the Pir Panjal Range, Rohtang Pass offers breathtaking glacial vistas, snow play zones and sweeping mountain photography stops along the Manali–Leh corridor.",
    highlights: ["13,050 ft Mountain Pass", "Panoramic Glacier Views"],
  },
  {
    id: "hadimba-old-manali",
    name: "Hadimba Devi Temple, Vashisht & Old Manali",
    image: "/images/kashmir-himalayas-banner-bg.webp",
    alt: "Cedar pine forests around Hadimba Temple and Old Manali – FB Tour & Travels",
    description:
      "Walk beneath towering deodar cedar trees at the ancient wooden Hadimba Devi Temple, visit Vashisht natural hot-water springs, and explore Old Manali riverside lanes and Mall Road.",
    highlights: ["Ancient Cedar-Wood Temple", "Vashisht Springs & Mall Road"],
  },
  {
    id: "kullu-kasol",
    name: "Kullu Valley, Naggar Castle & Kasol",
    image: "/images/pahalgam-destination.webp",
    alt: "Lush river valley and evergreen pines in Kullu and Kasol near Manali – FB Tour & Travels",
    description:
      "Discover river rafting along the Beas in Kullu, heritage art at Naggar Castle, shawl weaving factories, and serene Parvati Valley spots including Kasol and Manikaran Sahib.",
    highlights: ["Beas River & Naggar Castle", "Kasol & Manikaran Sahib"],
  },
];

export default function ManaliDestinationPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Destinations", path: "/destinations/manali/" },
          { name: "Manali", path: "/destinations/manali/" },
        ]}
      />
      <DestinationTabsBar active="manali" />

      {/* Destination Hero */}
      <section className="relative overflow-hidden bg-neutral-900 text-white py-14 sm:py-20">
        <img
          src="/images/manali-tour-package.jpg"
          alt="Snow peaks, pine forests and Beas River in Manali – FB Tour & Travels"
          width={1200}
          height={675}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/48" />
        <div className="relative max-w-[1160px] mx-auto px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#166534] text-white text-xs font-extrabold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            Himachal Valley · 5 Top Places
          </span>
          <h1 className="text-[28px] sm:text-[42px] font-extrabold leading-tight max-w-[820px]">
            Manali Destinations – Solang Valley, Atal Tunnel, Rohtang &amp;
            Kullu
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#EAF6FB] max-w-[740px] leading-relaxed">
            Explore snow-capped mountain passes, cedar-lined temples, waterfalls
            and adventure valleys across Manali, Kullu and Lahaul.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="#enquiry-form"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#166534] hover:bg-[#14532D] text-white font-extrabold text-sm transition-colors"
            >
              Plan Your Manali Visit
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

      {/* Top Places in Manali */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="max-w-[720px] mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1E40C8] mb-1">
              Manali Sightseeing Places
            </p>
            <h2 className="text-[26px] sm:text-[34px] font-extrabold text-[#111111]">
              Top Places to Visit in Manali
            </h2>
          </div>

          <div className="space-y-6">
            {manaliSpots.map((spot) => (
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
