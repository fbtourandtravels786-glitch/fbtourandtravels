import type { Metadata } from "next";
import Link from "next/link";
import { Award, CheckCircle2, Phone } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AboutSection } from "@/components/AboutSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { CtaBanner } from "@/components/CtaBanner";
import { WhatsAppIcon } from "@/components/BrandIcons";

export const metadata: Metadata = {
  title: "About FB Tour & Travels | Srinagar Tour Operator (15+ Years)",
  description:
    "Meet FB Tour & Travels, founded by Rifat Mir in Srinagar. Over 15 years of trusted Jammu & Kashmir and Leh Ladakh tour operations for B2C & B2B travellers.",
  alternates: {
    canonical: "/about/",
  },
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "About Us", path: "/about/" }]} />

      {/* Page Hero */}
      <section className="bg-gradient-to-r from-[#14287F] via-[#1E40C8] to-[#14287F] text-white py-12 sm:py-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#166534] border border-white/25 text-white text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" aria-hidden="true" />
            {siteConfig.experienceBadge}
          </span>
          <h1 className="text-[28px] sm:text-[40px] font-extrabold leading-tight max-w-[820px]">
            About FB Tour &amp; Travels – Srinagar&apos;s Trusted Kashmir &amp;
            Leh Ladakh Tour Operator
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#EAF6FB] max-w-[720px] leading-relaxed">
            Founded by {siteConfig.founder}, we have spent over 15 years helping
            families, honeymoon couples, group travellers and partner travel
            agents experience Jammu &amp; Kashmir and Leh Ladakh with complete
            peace of mind.{" "}
            <span className="italic font-semibold text-white tracking-wider">
              {siteConfig.tagline}.
            </span>
          </p>
        </div>
      </section>

      {/* Main About Us Section */}
      <AboutSection showReadMore={false} />

      {/* Founder & Core Values Block */}
      <section className="py-10 sm:py-12 bg-[#EAF6FB]/45 border-t border-[#1E40C8]/10">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-white border border-[#1E40C8]/12 p-6 sm:p-8 shadow-xs">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#14287F]">
              Leadership Rooted in Kashmiri Hospitality
            </h2>
            <p className="mt-3 text-[15px] text-[#5B6470] leading-relaxed">
              Under the guidance of founder{" "}
              <strong className="text-[#111111]">{siteConfig.founder}</strong>,
              FB Tour &amp; Travels operates directly from our office at{" "}
              {siteConfig.address.full}. Because our team lives and works in
              Srinagar, we personally inspect our partner hotels, deluxe and
              luxury Dal Lake houseboats, and mountain vehicles rather than
              relying on distant third-party listings.
            </p>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                "Direct Srinagar B2C & B2B operations",
                "Inspected hotels, houseboats & reliable fleet",
                "Transparent communication from enquiry to drop",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl bg-[#166534] border border-[#14532D] p-3.5 text-sm font-semibold text-white"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-white shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/packages"
                className="px-5 py-2.5 rounded-lg bg-[#1E40C8] text-white font-bold text-sm hover:bg-[#14287F] transition-colors"
              >
                Explore Tour Packages
              </Link>
              <a
                href={siteConfig.phone1Href}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg border-2 border-[#1E40C8] text-[#1E40C8] font-bold text-sm hover:bg-[#1E40C8] hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {siteConfig.phone1Display}
              </a>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#166534] hover:bg-[#14532D] text-white font-bold text-sm transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 9 Key Strengths + Mission & Promise */}
      <WhyChooseUsSection />

      <CtaBanner />
    </>
  );
}
