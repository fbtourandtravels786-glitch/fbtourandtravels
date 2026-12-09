import Link from "next/link";
import { Award, BadgePercent, ShieldCheck, ArrowRight, User } from "lucide-react";
import { siteConfig } from "@/config/site.config";

interface AboutSectionProps {
  showReadMore?: boolean;
}

export function AboutSection({ showReadMore = true }: AboutSectionProps) {
  return (
    <section id="about-us" className="py-12 sm:py-16 bg-white">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#1E40C8] mb-2">
              About Us
            </p>
            <h2 className="text-[26px] sm:text-[34px] font-extrabold text-[#111111] leading-snug">
              Your Trusted Destination Tour Operator for Jammu &amp; Kashmir and
              Leh Ladakh
            </h2>

            <p className="mt-4 text-[15.5px] text-[#5B6470] leading-relaxed">
              FB Tour &amp; Travels is a Srinagar-based destination tour
              operator specializing in Jammu &amp; Kashmir and Leh Ladakh, with
              over 15 years of experience in the travel industry. We are
              committed to providing high-quality tour packages at competitive
              and reasonable prices. Customer satisfaction, transparency and
              reliability are the foundation of our business.
            </p>

            {/* 3 Highlights with Icons (Reference style circular badges) */}
            <div className="mt-6 space-y-3.5">
              <div className="flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#166534] to-[#14532D] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Award className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-[15px] sm:text-[16px] font-bold text-[#111111]">
                  15+ Years of Experience
                </span>
              </div>

              <div className="flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#166534] to-[#14532D] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <BadgePercent className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-[15px] sm:text-[16px] font-bold text-[#111111]">
                  Competitive Pricing
                </span>
              </div>

              <div className="flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#166534] to-[#14532D] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-[15px] sm:text-[16px] font-bold text-[#111111]">
                  As Promised, As Delivered
                </span>
              </div>
            </div>

            {/* Founder Line */}
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#EAF6FB] border border-[#1E40C8]/15">
              <User className="w-4 h-4 text-[#1E40C8]" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#14287F]">
                Founded by {siteConfig.founder}
              </span>
            </div>

            {showReadMore && (
              <div className="mt-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] border-2 border-[#1E40C8] text-[#1E40C8] hover:bg-[#1E40C8] hover:text-white font-bold text-sm transition-colors"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>

          {/* Right Image Column (Reference style rounded portrait card) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-[16px] overflow-hidden shadow-[0_14px_34px_rgba(20,40,127,0.14)] border-4 border-[#EAF6FB]">
              <img
                src="/images/about-fb-tour-and-travels.webp"
                alt="Himalayan snow mountains and scenic Kashmir view – About FB Tour & Travels Srinagar"
                width={520}
                height={646}
                loading="lazy"
                className="w-full h-[340px] sm:h-[430px] lg:h-[470px] object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-[#14287F]/92 backdrop-blur-xs px-4 py-3 text-white flex items-center justify-between gap-2 border border-white/15">
                <div>
                  <p className="text-xs font-semibold text-[#EAF6FB] uppercase tracking-wider">
                    {siteConfig.brandName}
                  </p>
                  <p className="text-sm font-bold italic tracking-wider">
                    {siteConfig.tagline}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#166534] text-white text-xs font-extrabold shrink-0">
                  15+ Years
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
