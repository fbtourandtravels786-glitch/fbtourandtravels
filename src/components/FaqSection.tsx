"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/faqs";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faqs" className="py-12 sm:py-16 bg-white">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1E40C8] mb-1">
          FAQs
        </p>
        <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#111111] mb-6">
          Frequently Asked Questions
        </h2>

        <div className="flex flex-col gap-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`rounded-[12px] border transition-colors ${
                  isOpen
                    ? "border-[#1E40C8]/40 bg-[#EAF6FB]/35"
                    : "border-slate-200 bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  id={`faq-button-${idx}`}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-[15px] sm:text-[16px] font-bold text-[#111111]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#1E40C8] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`faq-button-${idx}`}
                    className="px-5 pb-4 text-[14px] sm:text-[15px] text-[#5B6470] leading-relaxed"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
