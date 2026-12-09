import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";

interface ServicesSectionProps {
  headingAs?: "h1" | "h2";
}

export function ServicesSection({ headingAs = "h2" }: ServicesSectionProps) {
  return (
    <section id="our-services" className="py-12 sm:py-16 bg-white">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-[820px] mx-auto mb-9 sm:mb-11">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#166534] border border-[#14532D] text-white text-[11px] font-bold uppercase tracking-wider mb-2.5">
            Our Services
          </span>

          {headingAs === "h1" ? (
            <h1 className="text-[28px] sm:text-[36px] font-extrabold text-[#111111] leading-tight">
              Complete Travel Solutions{" "}
              <span className="text-[#1E40C8]">Under One Roof</span>
            </h1>
          ) : (
            <h2 className="text-[26px] sm:text-[34px] font-extrabold text-[#111111] leading-tight">
              Complete Travel Solutions{" "}
              <span className="text-[#1E40C8]">Under One Roof</span>
            </h2>
          )}

          <p className="mt-3 text-[15px] sm:text-[16px] text-[#5B6470] leading-relaxed">
            At F. B Tour and Travels, we offer a wide range of travel services
            designed to make every journey comfortable, convenient and
            memorable. Whether you are travelling with family, planning a
            honeymoon or looking for professional travel arrangements, we are
            here to assist you.
          </p>
        </div>

        {/* 14 Service Cards in 3-Column Grid (1 column on mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className="group scroll-mt-24 rounded-[12px] bg-white border border-slate-200/90 hover:border-[#1E40C8] p-5 sm:p-6 shadow-[0_2px_12px_rgba(20,40,127,0.04)] hover:shadow-[0_12px_26px_rgba(20,40,127,0.10)] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3.5">
                  <span className="w-11 h-11 rounded-[10px] bg-[#166534] text-white group-hover:bg-[#1E40C8] group-hover:text-white flex items-center justify-center transition-colors">
                    <ServiceIcon name={service.icon} className="w-5 h-5" />
                  </span>
                  <span className="text-xs font-bold text-[#14287F]/80">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="text-[17.5px] font-bold text-[#111111] group-hover:text-[#1E40C8] transition-colors leading-snug">
                  {service.title}
                </h3>

                <p className="mt-2 text-[14px] text-[#5B6470] leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100">
                <Link
                  href="/#enquiry-form"
                  className="inline-flex items-center gap-1.5 min-h-[28px] text-xs font-bold text-[#1E40C8] hover:text-[#14287F] transition-colors"
                >
                  <span>Enquire About This Service</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
