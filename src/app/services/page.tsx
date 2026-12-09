import type { Metadata } from "next";
import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { siteConfig, buildWhatsAppLink } from "@/config/site.config";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { services } from "@/data/services";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ServiceIcon } from "@/components/ServiceIcon";
import { EnquiryFormSection } from "@/components/EnquiryFormSection";

export const metadata: Metadata = {
  title: "Our Travel Services in Srinagar | FB Tour & Travels",
  description:
    "Explore all 14 services by FB Tour & Travels: Kashmir & Leh Ladakh packages, flights, hotels, Dal Lake houseboats, Srinagar taxi, airport transfers & B2B.",
  alternates: {
    canonical: "/services/",
  },
};

export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Services", path: "/services/" }]} />

      {/* Page Hero */}
      <section className="bg-gradient-to-r from-[#14287F] via-[#1E40C8] to-[#14287F] text-white py-12 sm:py-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#166534] text-white text-xs font-extrabold uppercase tracking-wider mb-3">
            14 Specialized Travel Services
          </span>
          <h1 className="text-[28px] sm:text-[40px] font-extrabold leading-tight max-w-[820px]">
            Our Services – Complete Travel Solutions Under One Roof
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#EAF6FB] max-w-[780px] leading-relaxed">
            At F. B Tour and Travels, we offer a wide range of travel services
            designed to make every journey comfortable, convenient and
            memorable. Whether you are travelling with family, planning a
            honeymoon or looking for professional travel arrangements, we are
            here to assist you.
          </p>
        </div>
      </section>

      {/* One Dedicated Section Per Service (All 14 Services) */}
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12 space-y-6">
        {services.map((service, index) => {
          const waHref = buildWhatsAppLink(
            `Hi ${siteConfig.brandName}, I would like details about your ${service.title} service.`
          );

          return (
            <section
              key={service.id}
              id={service.id}
              className="scroll-mt-24 rounded-2xl bg-white border border-[#1E40C8]/15 p-6 sm:p-8 shadow-[0_4px_18px_rgba(20,40,127,0.05)] flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-4 max-w-[740px]">
                <span className="w-12 h-12 rounded-xl bg-[#166534] text-white flex items-center justify-center shrink-0 border border-[#14532D]">
                  <ServiceIcon name={service.icon} className="w-6 h-6" />
                </span>
                <div>
                  <span className="text-xs font-bold text-[#1E40C8] uppercase tracking-wider">
                    Service {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#111111] mt-0.5">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#5B6470] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap md:flex-col gap-2.5 shrink-0">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#166534] hover:bg-[#14532D] text-white font-bold text-xs sm:text-sm transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  WhatsApp Enquiry
                </a>
                <a
                  href={siteConfig.phone1Href}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#1E40C8] text-[#1E40C8] hover:bg-[#1E40C8] hover:text-white font-bold text-xs sm:text-sm transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  Call Srinagar Desk
                </a>
                <Link
                  href="#enquiry-form"
                  className="inline-flex items-center justify-center gap-1 text-xs font-bold text-[#14287F] hover:text-[#1E40C8] pt-0.5"
                >
                  Get Custom Quote
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </section>
          );
        })}
      </div>

      <EnquiryFormSection />
    </>
  );
}
