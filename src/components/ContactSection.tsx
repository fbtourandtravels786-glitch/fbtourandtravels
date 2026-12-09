import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { LazyGoogleMap } from "@/components/LazyGoogleMap";
import { WhatsAppIcon } from "@/components/BrandIcons";

export function ContactSection() {
  return (
    <section
      id="contact-us"
      className="py-12 sm:py-16 bg-white border-t border-slate-100"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-[680px] mx-auto mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1E40C8] mb-1">
            Contact Us
          </p>
          <h2 className="text-[26px] sm:text-[34px] font-extrabold text-[#111111]">
            Visit Our Srinagar Office or Reach Us Anytime
          </h2>
          <p className="mt-2 text-[15px] text-[#5B6470]">
            Have a question about Kashmir tour packages, Leh Ladakh road trips,
            houseboats, taxis or B2B partnerships? Call or WhatsApp us directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Contact Details Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="rounded-xl bg-[#EAF6FB]/70 border border-[#1E40C8]/12 p-4 flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-lg bg-[#166534] text-white flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-[#111111]">
                  Office Address
                </h3>
                <p className="text-xs sm:text-[13.5px] text-[#5B6470] mt-1 leading-relaxed">
                  {siteConfig.address.full}
                </p>
                <a
                  href={siteConfig.googleMapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#1E40C8] mt-1.5 hover:underline"
                >
                  Open in Google Maps
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-xl bg-[#EAF6FB]/70 border border-[#1E40C8]/12 p-4 flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-lg bg-[#166534] text-white flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-[#111111]">
                  Phone &amp; WhatsApp
                </h3>
                <div className="mt-1 space-y-1 text-xs sm:text-[13.5px]">
                  <p>
                    <a
                      href={siteConfig.phone1Href}
                      className="inline-flex items-center min-h-[28px] font-semibold text-[#14287F] hover:text-[#1E40C8]"
                    >
                      {siteConfig.phone1Display}
                    </a>
                  </p>
                  <p>
                    <a
                      href={siteConfig.phone2Href}
                      className="inline-flex items-center min-h-[28px] font-semibold text-[#14287F] hover:text-[#1E40C8]"
                    >
                      {siteConfig.phone2Display}
                    </a>
                  </p>
                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-1 px-3 py-2 rounded-md bg-[#166534] text-white font-bold text-xs hover:bg-[#14532D] transition-colors"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    WhatsApp {siteConfig.whatsappDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#EAF6FB]/70 border border-[#1E40C8]/12 p-4 flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-lg bg-[#166534] text-white flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-[#111111]">Email</h3>
                <a
                  href={siteConfig.emailHref}
                  className="text-xs sm:text-[13.5px] font-semibold text-[#14287F] hover:text-[#1E40C8] break-all mt-1 inline-block"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>

            <div className="rounded-xl bg-[#14532D] border border-[#166534] p-4 flex items-start gap-3.5 text-white">
              <span className="w-10 h-10 rounded-lg bg-white/15 text-white flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-white">
                  Office Hours
                </h3>
                <p className="text-xs sm:text-[13.5px] font-semibold text-white/95 mt-0.5">
                  {siteConfig.officeHours}
                </p>
                <p className="text-xs text-white/80 mt-0.5">
                  Dedicated local assistance throughout your journey in Kashmir
                  &amp; Leh Ladakh.
                </p>
              </div>
            </div>
          </div>

          {/* Embedded Google Map (IntersectionObserver lazy mount for instant Lighthouse performance) */}
          <LazyGoogleMap />
        </div>
      </div>
    </section>
  );
}
