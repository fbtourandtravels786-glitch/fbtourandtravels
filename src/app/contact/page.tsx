import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryFormSection } from "@/components/EnquiryFormSection";
import { ContactSection } from "@/components/ContactSection";
import { siteConfig } from "@/config/site.config";

export const metadata: Metadata = {
  title: "Contact FB Tour & Travels Srinagar | Call +91 88994 11183",
  description:
    "Contact FB Tour & Travels in Karan Nagar, Srinagar for Kashmir & Leh Ladakh tour packages, Dal Lake houseboats, taxi services and B2B partnerships. 24/7 support.",
  alternates: {
    canonical: "/contact/",
  },
};

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Contact Us", path: "/contact/" }]} />

      <section className="bg-gradient-to-r from-[#14287F] via-[#1E40C8] to-[#14287F] text-white py-10 sm:py-14">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <p className="inline-block px-3 py-1 rounded-full bg-[#166534] text-xs font-bold uppercase tracking-[0.14em] text-white mb-2">
            24/7 Srinagar Support Desk
          </p>
          <h1 className="text-[28px] sm:text-[40px] font-extrabold leading-tight">
            Contact FB Tour &amp; Travels – Srinagar, Kashmir
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#EAF6FB] max-w-[700px]">
            Call {siteConfig.phone1Display} or {siteConfig.phone2Display},
            message us on WhatsApp, or visit our office in Karan Nagar,
            Srinagar for B2C holiday planning and B2B travel solutions.
          </p>
        </div>
      </section>

      <EnquiryFormSection />
      <ContactSection />
    </>
  );
}
