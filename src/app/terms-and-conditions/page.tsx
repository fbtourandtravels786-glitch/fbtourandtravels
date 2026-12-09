import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { siteConfig } from "@/config/site.config";

export const metadata: Metadata = {
  title: "Terms & Conditions | FB Tour & Travels",
  description:
    "Review the booking, payment, cancellation and travel terms and conditions for Kashmir & Leh Ladakh tours operated by FB Tour & Travels, Srinagar.",
  alternates: {
    canonical: "/terms-and-conditions/",
  },
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Terms & Conditions", path: "/terms-and-conditions/" },
        ]}
      />

      <article className="py-12 sm:py-16 bg-white">
        <div className="max-w-[860px] mx-auto px-4 sm:px-6 space-y-6">
          <div className="border-b border-slate-200 pb-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1E40C8]">
              Booking Terms
            </p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#14287F]">
              Terms &amp; Conditions
            </h1>
            <p className="mt-2 text-xs text-[#5B6470]">
              Effective Date: January 1, {siteConfig.copyrightYear} •{" "}
              {siteConfig.brandName}
            </p>
          </div>

          <section className="space-y-3 text-sm sm:text-[15px] text-[#5B6470] leading-relaxed">
            <h2 className="text-lg sm:text-xl font-bold text-[#111111]">
              1. Bookings &amp; Confirmations
            </h2>
            <p>
              All tour packages, hotel bookings, Dal Lake houseboat stays, air
              tickets and taxi arrangements provided by {siteConfig.brandName}{" "}
              are confirmed upon receipt of the agreed booking advance and
              written confirmation of itinerary inclusions. All services are
              delivered strictly as committed in your final voucher.
            </p>
          </section>

          <section className="space-y-3 text-sm sm:text-[15px] text-[#5B6470] leading-relaxed">
            <h2 className="text-lg sm:text-xl font-bold text-[#111111]">
              2. Pricing &amp; Inclusions
            </h2>
            <p>
              Package prices displayed on this website are starting per-adult
              rates in Indian Rupees (INR) and may vary depending on travel
              season, hotel/houseboat category, group size and customization
              requests. Exact inclusions and exclusions are shared clearly
              before booking confirmation.
            </p>
          </section>

          <section className="space-y-3 text-sm sm:text-[15px] text-[#5B6470] leading-relaxed">
            <h2 className="text-lg sm:text-xl font-bold text-[#111111]">
              3. Mountain Weather &amp; Local Regulations
            </h2>
            <p>
              Travel in Jammu &amp; Kashmir and Leh Ladakh involves high-altitude
              mountain passes and seasonal weather changes. In the event of
              snowfall, road closures, local transport union rules (such as in
              Gulmarg, Pahalgam or Sonamarg) or administrative advisories,{" "}
              {siteConfig.brandName} will coordinate the safest practical
              alternative itinerary in consultation with guests.
            </p>
          </section>

          <section className="space-y-3 text-sm sm:text-[15px] text-[#5B6470] leading-relaxed">
            <h2 className="text-lg sm:text-xl font-bold text-[#111111]">
              4. Cancellations &amp; Modifications
            </h2>
            <p>
              Cancellation and rescheduling charges depend on the policies of
              hotels, houseboats, airlines and transport partners for your
              travel dates and are communicated transparently in writing at the
              time of booking.
            </p>
          </section>

          <section className="space-y-3 text-sm sm:text-[15px] text-[#5B6470] leading-relaxed">
            <h2 className="text-lg sm:text-xl font-bold text-[#111111]">
              5. Contact &amp; Jurisdiction
            </h2>
            <p>
              All disputes are subject to the jurisdiction of Srinagar, Jammu
              &amp; Kashmir. For clarifications, contact our Srinagar office at{" "}
              {siteConfig.address.full}, email{" "}
              <a
                href={siteConfig.emailHref}
                className="font-semibold text-[#1E40C8] underline"
              >
                {siteConfig.email}
              </a>{" "}
              or call{" "}
              <a
                href={siteConfig.phone1Href}
                className="font-semibold text-[#1E40C8] underline"
              >
                {siteConfig.phone1Display}
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
