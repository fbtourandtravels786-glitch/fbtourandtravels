import Link from "next/link";
import {
  CheckCircle2,
  Award,
  Headphones,
  CarFront,
  Briefcase,
  Target,
  Handshake,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";

const whyChoosePoints = [
  "15+ Years of Travel Industry Experience",
  "Competitive & Reasonable Pricing",
  "Quality Hotels & Accommodation",
  "Professional and Experienced Drivers",
  "Reliable Transportation",
  "Transparent Communication",
  "Personalized Travel Planning",
  "Dedicated 24/7 Customer Support",
  "Assistance Throughout the Journey",
];

const keyStrengths = [
  {
    icon: Award,
    value: "15+ Years",
    label: "Experience",
    sub: "Local J&K & Ladakh expertise",
  },
  {
    icon: Headphones,
    value: "24/7",
    label: "Support",
    sub: "Assistance throughout your trip",
  },
  {
    icon: CarFront,
    value: "Verified Fleet",
    label: "Professional Drivers",
    sub: "Sedan, Innova & Tempo Traveller",
  },
  {
    icon: Briefcase,
    value: "B2B Partner",
    label: "B2B Net Rates",
    sub: "Ground handling across India",
  },
];

export function WhyChooseUsSection() {
  return (
    <>
      {/* 5.9 Why Choose Us (Exact Reference Layout: Text Left + Dotted Map & Cutout Image Right) */}
      <section className="py-12 sm:py-16 bg-[#EAF6FB]/50 border-t border-[#1E40C8]/8 overflow-hidden">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1E40C8] mb-1.5">
                Why Travel With Us
              </p>
              <h2 className="text-[26px] sm:text-[34px] font-extrabold text-[#111111] leading-snug">
                Why Choose FB Tour &amp; Travels?
              </h2>
              <p className="mt-2.5 text-[15px] sm:text-[15.5px] text-[#5B6470] leading-relaxed">
                Every itinerary, hotel, Dal Lake houseboat and mountain transfer
                is arranged directly by our Srinagar team so your holiday runs
                smoothly from arrival to departure.
              </p>

              {/* 9 Points with Dark Green Tick Icons */}
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                {whyChoosePoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[14px] sm:text-[14.5px] font-medium text-[#111111]"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#166534] text-white flex items-center justify-center shrink-0 mt-0.5 border border-[#14532D]">
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-white"
                        aria-hidden="true"
                      />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Trust Badge Line (replaces reference 24,000+ claim) */}
              <div className="mt-6 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#14532D] text-white shadow-sm">
                <ShieldCheck
                  className="w-5 h-5 text-white shrink-0"
                  aria-hidden="true"
                />
                <span className="text-xs sm:text-sm font-bold tracking-wide">
                  {siteConfig.experienceBadge}
                </span>
              </div>

              <div className="mt-5">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] border-2 border-[#1E40C8] text-[#1E40C8] hover:bg-[#1E40C8] hover:text-white font-bold text-sm transition-colors"
                >
                  Find Out More
                </Link>
              </div>
            </div>

            {/* Right Visual (Exact Reference Dotted Map + Navy Pill Bar + Foreground Photo) */}
            <div className="lg:col-span-6 relative h-[300px] sm:h-[360px] flex items-end justify-center pt-6">
              {/* Dotted World Map Background */}
              <img
                src="/images/world-map-dots.webp"
                alt=""
                aria-hidden="true"
                width={356}
                height={200}
                loading="lazy"
                className="absolute top-2 inset-x-0 mx-auto w-full max-w-[500px] h-auto opacity-65 select-none pointer-events-none"
              />
              {/* Dark Navy Rounded Pill Bar Bottom-Right (Reference .choose-color-div) */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 right-0 w-[86%] h-[110px] sm:h-[128px] rounded-l-full bg-gradient-to-r from-[#14287F] via-[#1E40C8] to-[#14287F] shadow-lg"
              />
              {/* Foreground Cut-out Image */}
              <img
                src="/images/why-choose-fb-tour-and-travels.webp"
                alt="Friendly travel advisor representing FB Tour & Travels Srinagar customer support"
                width={612}
                height={408}
                loading="lazy"
                className="relative z-10 ml-auto mr-2 sm:mr-6 w-[84%] max-w-[420px] h-auto object-contain drop-shadow-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5.10 Key Strengths Strip */}
      <section
        aria-label="Key Strengths"
        className="py-8 sm:py-10 bg-gradient-to-r from-[#14287F] via-[#1E40C8] to-[#14287F] text-white"
      >
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {keyStrengths.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 rounded-xl bg-white/8 border border-white/12 p-4"
                >
                  <span className="w-11 h-11 rounded-xl bg-[#166534] border border-white/20 text-white flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-base sm:text-lg font-extrabold text-white leading-tight">
                      {item.value}
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-[#EAF6FB]">
                      {item.label}
                    </p>
                    <p className="text-[11.5px] text-[#EAF6FB]/85 mt-0.5">
                      {item.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5.11 Our Mission & Our Promise (Two Cards Side by Side) */}
      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-[#EAF6FB] border border-[#1E40C8]/15 p-6 sm:p-8 shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-[#166534] text-white flex items-center justify-center mb-4">
                <Target className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#14287F]">
                Our Mission
              </h2>
              <p className="mt-3 text-[15px] text-[#111111]/85 leading-relaxed">
                To deliver memorable travel experiences through quality
                services, honest commitments, competitive pricing and
                professional hospitality.
              </p>
            </div>

            <div className="rounded-2xl bg-[#14532D] border border-[#166534] p-6 sm:p-8 shadow-xs text-white">
              <div className="w-12 h-12 rounded-xl bg-white/15 text-white flex items-center justify-center mb-4">
                <Handshake className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                Our Promise
              </h2>
              <p className="mt-3 text-[15px] text-white/90 leading-relaxed">
                At FB Tour &amp; Travels, we believe that customer trust is our
                greatest achievement. From the first enquiry until the
                completion of the tour, we ensure personal attention, reliable
                support and services as committed.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
