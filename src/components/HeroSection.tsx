import { serviceShortcuts } from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";
import { siteConfig } from "@/config/site.config";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { HeroBackgroundSlider } from "@/components/HeroBackgroundSlider";

const heroStats = [
  { value: "15+", label: "Years experience" },
  { value: "24/7", label: "Live support" },
  { value: "100%", label: "As promised" },
] as const;

export function HeroSection() {
  return (
    <>
      {/* 3) Live Trip Tracker Hero Section with Rotating Scenic Background */}
      <section className="hero-tracker-bg relative overflow-x-clip border-b border-[#E3EAF6]/80">
        <HeroBackgroundSlider />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-[72px] pt-8 pb-12 sm:pt-12 sm:pb-14 xl:pt-[60px] xl:pb-[74px]">
          <div className="max-w-[640px]">
            {/* Announcement Pill */}
              <a
                href="#gulmarg-holiday-package"
                className="inline-flex items-center gap-2.5 bg-white/95 backdrop-blur-sm border border-[#E3EAF6] rounded-full px-3.5 py-2 shadow-[0_6px_18px_rgba(15,23,42,0.08)] hover:border-[#166534] transition-colors max-w-full"
              >
                <span className="shrink-0 bg-[#166534] text-white font-extrabold text-[11px] tracking-wider uppercase px-2.5 py-0.5 rounded-full">
                  NEW
                </span>
                <span className="text-[12.5px] sm:text-[13.5px] font-medium text-[#0F172A] leading-snug">
                  Winter 2027 Gulmarg snow packages are live →
                </span>
              </a>

              {/* Only H1 on the Page */}
              <h1 className="mt-6 font-extrabold text-[32px] sm:text-[42px] xl:text-[48px] leading-[1.12] tracking-[-0.02em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                Kashmir &amp; Leh Ladakh{" "}
                <span className="text-[#86EFAC]">
                  Tour Packages
                </span>
              </h1>

              {/* Short Green Accent Bar */}
              <div
                aria-hidden="true"
                className="mt-3.5 h-1 w-12 rounded-full bg-[#4ADE80] shadow-xs"
              />

              {/* Subtitle */}
              <p className="mt-4 text-[15.5px] sm:text-[17px] text-white/95 font-medium leading-[1.65] max-w-[560px] drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]">
                Hotels, houseboats &amp; taxi services — planned, booked and
                tracked by a Srinagar team with 15+ years of experience.
              </p>

              {/* CTA Buttons */}
              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  href="#enquiry-form"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-[14px] bg-[#14287F] hover:bg-[#1E40C8] border border-white/20 text-white font-bold text-[15px] px-[26px] py-[15px] shadow-[0_10px_24px_rgba(15,23,42,0.28)] transition-colors"
                >
                  <span aria-hidden="true">✈</span>
                  <span>Get Free Quote</span>
                </a>

                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-[14px] bg-[#166534] hover:bg-[#14532D] text-white font-bold text-[15px] px-[26px] py-[15px] shadow-[0_10px_24px_rgba(22,101,52,0.28)] transition"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>WhatsApp Us</span>
                </a>
              </div>

              {/* 3 Stat Boxes */}
              <div className="mt-8 grid grid-cols-3 gap-2.5 sm:gap-[12px] max-w-[560px]">
                {heroStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white/92 backdrop-blur-sm border border-[#E3EAF6] rounded-[16px] p-2.5 sm:p-[14px] shadow-[0_6px_18px_rgba(15,23,42,0.06)]"
                  >
                    <p className="font-[var(--font-poppins)] font-extrabold text-[20px] sm:text-[23px] leading-tight text-[#0F172A]">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[12px] sm:text-[13px] text-[#5B6470] leading-snug">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

      {/* 5.4 Service Shortcut Buttons (Preserved directly below the new hero with identical design) */}
      <section aria-label="Quick Service Shortcuts" className="bg-white pt-6 sm:pt-8">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="rounded-[16px] bg-white/95 border border-white p-3 sm:p-4 shadow-[0_8px_28px_rgba(20,40,127,0.22)]">
            <div className="grid grid-rows-2 grid-flow-col auto-cols-[118px] sm:auto-cols-auto sm:grid-flow-row sm:grid-cols-4 lg:grid-cols-6 gap-2.5 overflow-x-auto no-scrollbar pb-0.5">
              {serviceShortcuts.map((shortcut) => (
                <a
                  key={shortcut.id}
                  href={`#${shortcut.id}`}
                  className="group flex flex-col items-center justify-center text-center gap-1.5 rounded-[12px] bg-gradient-to-b from-white via-[#F9FBFF] to-[#EAF6FB] border border-[#1E40C8]/12 px-2 py-2.5 shadow-[0_1px_4px_rgba(20,40,127,0.06)] hover:border-[#1E40C8] hover:shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <span className="w-10 h-10 rounded-[10px] bg-[#166534] text-white group-hover:bg-[#1E40C8] group-hover:text-white flex items-center justify-center transition-colors">
                    <ServiceIcon name={shortcut.icon} className="w-5 h-5" />
                  </span>
                  <span className="text-[12px] sm:text-[12.5px] font-semibold text-[#111111] group-hover:text-[#1E40C8] leading-tight">
                    {shortcut.shortLabel}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
