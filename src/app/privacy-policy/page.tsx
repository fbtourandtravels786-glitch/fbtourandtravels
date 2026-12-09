import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { siteConfig } from "@/config/site.config";

export const metadata: Metadata = {
  title: "Privacy Policy | FB Tour & Travels",
  description:
    "Read the Privacy Policy of FB Tour & Travels (Srinagar, Jammu & Kashmir) explaining how we collect, protect and use traveller enquiry and booking information.",
  alternates: {
    canonical: "/privacy-policy/",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Breadcrumbs
        items={[{ name: "Privacy Policy", path: "/privacy-policy/" }]}
      />

      <article className="py-12 sm:py-16 bg-white">
        <div className="max-w-[860px] mx-auto px-4 sm:px-6 space-y-6">
          <div className="border-b border-slate-200 pb-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1E40C8]">
              Legal Information
            </p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#14287F]">
              Privacy Policy
            </h1>
            <p className="mt-2 text-xs text-[#5B6470]">
              Effective Date: January 1, {siteConfig.copyrightYear} •{" "}
              {siteConfig.brandName}
            </p>
          </div>

          <section className="space-y-3 text-sm sm:text-[15px] text-[#5B6470] leading-relaxed">
            <h2 className="text-lg sm:text-xl font-bold text-[#111111]">
              1. Information We Collect
            </h2>
            <p>
              When you submit a tour enquiry, request a callback or book a
              holiday package with {siteConfig.brandName} ({siteConfig.address.full}),
              we collect only the information necessary to plan and deliver your
              travel services — including your name, phone number, email
              address, travel dates, passenger count and itinerary preferences.
              For certain permits (such as Leh Ladakh Inner Line Permits) or
              hotel/flight bookings, valid government ID details may be
              requested at the time of confirmation.
            </p>
          </section>

          <section className="space-y-3 text-sm sm:text-[15px] text-[#5B6470] leading-relaxed">
            <h2 className="text-lg sm:text-xl font-bold text-[#111111]">
              2. How We Use Your Information
            </h2>
            <p>
              We use your personal information solely to prepare customized tour
              quotations, confirm hotel, houseboat, flight and taxi bookings,
              obtain required regional permits, and provide 24/7 customer
              support before and during your journey. We never sell or rent your
              contact information to third-party marketers.
            </p>
          </section>

          <section className="space-y-3 text-sm sm:text-[15px] text-[#5B6470] leading-relaxed">
            <h2 className="text-lg sm:text-xl font-bold text-[#111111]">
              3. Sharing With Travel Partners
            </h2>
            <p>
              To fulfil your confirmed booking, relevant guest details are
              shared strictly with verified service partners such as hotels, Dal
              Lake houseboat owners, airline ticketing channels, local permit
              authorities and assigned drivers.
            </p>
          </section>

          <section className="space-y-3 text-sm sm:text-[15px] text-[#5B6470] leading-relaxed">
            <h2 className="text-lg sm:text-xl font-bold text-[#111111]">
              4. Data Security &amp; Contact
            </h2>
            <p>
              All website communications are protected using SSL encryption. If
              you wish to update or remove any personal data shared with us,
              please email{" "}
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
