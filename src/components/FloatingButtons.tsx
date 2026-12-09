import { siteConfig } from "@/config/site.config";
import { CallIcon, WhatsAppIcon } from "@/components/BrandIcons";

export function FloatingButtons() {
  return (
    <>
      {/* Bottom Left Call Button (Mobile only, per section 5.19) */}
      <a
        href={siteConfig.callPhoneHref}
        aria-label={`Call Now – ${siteConfig.brandName} ${siteConfig.callPhoneDisplay}`}
        className="fixed bottom-5 left-4 z-40 md:hidden inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#1E40C8] text-white font-bold text-[13px] shadow-[0_6px_20px_rgba(20,40,127,0.35)] border border-white/25 hover:bg-[#14287F] transition"
      >
        <CallIcon className="w-4 h-4 text-white shrink-0" />
        <span>Call Now</span>
      </a>

      {/* Bottom Right Floating WhatsApp Button with Pulse */}
      <a
        href={siteConfig.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${siteConfig.brandName} on WhatsApp`}
        className="wa-pulse fixed bottom-5 right-4 z-40 w-14 h-14 rounded-full bg-[#166534] hover:bg-[#14532D] text-white flex items-center justify-center shadow-[0_6px_22px_rgba(22,101,52,0.45)] hover:scale-105 transition-all"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>
    </>
  );
}
