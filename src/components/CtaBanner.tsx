import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CtaBanner() {
  return (
    <section
      aria-label="All Inclusive Tour Packages Call to Action"
      className="relative overflow-hidden py-12 sm:py-16 bg-neutral-900"
    >
      {/* Mountain Background */}
      <img
        src="/images/kashmir-mountains-cta-bg.webp"
        alt=""
        aria-hidden="true"
        width={1498}
        height={502}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      {/* Subtle neutral scrim for text readability without blue shading */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#166534] via-[#1E40C8] to-[#166534]"
      />

      <div className="relative max-w-[920px] mx-auto px-4 sm:px-6 text-center text-white">
        <p className="inline-block px-3.5 py-1 rounded-full bg-[#166534] text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-white shadow-xs">
          All-Inclusive Tour Packages
        </p>
        <h2 className="mt-2.5 text-[24px] sm:text-[30px] lg:text-[32px] font-extrabold leading-snug drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
          No matter the size of your group – family, honeymoon, friends or
          corporate – we have the ideal Kashmir or Ladakh package for you.
        </h2>

        <div className="mt-6">
          <Link
            href="#enquiry-form"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[8px] bg-[#166534] text-white hover:bg-[#14532D] font-extrabold text-sm sm:text-[15px] shadow-lg transition-all"
          >
            <span>Get Your Free Query</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
