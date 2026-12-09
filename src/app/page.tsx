import type { Metadata } from "next";
import { HeroSection } from "@/components/HeroSection";
import { ChooseAdventureBanner } from "@/components/ChooseAdventureBanner";
import { PackagesSection } from "@/components/PackagesSection";
import { AboutSection } from "@/components/AboutSection";
import { DestinationsSection } from "@/components/DestinationsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { BlogSection } from "@/components/BlogSection";
import { CtaBanner } from "@/components/CtaBanner";
import { EnquiryFormSection } from "@/components/EnquiryFormSection";
import { FaqSection } from "@/components/FaqSection";
import { TravelGuideSeoBlock } from "@/components/TravelGuideSeoBlock";
import { ContactSection } from "@/components/ContactSection";
import { JsonLd } from "@/components/JsonLd";
import { getFaqSchema, getPackagesSchema } from "@/lib/schema";
import { faqs } from "@/data/faqs";
import { tourPackages } from "@/data/packages";

export const metadata: Metadata = {
  title: "Kashmir & Leh Ladakh Tour Packages | FB Tour & Travels",
  description:
    "Srinagar-based tour operator with 15+ years' experience. Kashmir & Leh Ladakh tour packages, houseboats, hotels, taxi & airport transfers. Call 8899411183.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={getPackagesSchema(tourPackages)} />
      <JsonLd data={getFaqSchema(faqs)} />

      {/* 5.3 Hero + H1 & 5.4 Service Shortcut Buttons */}
      <HeroSection />

      {/* Choose Your Adventure – Kashmir or Ladakh Split Banner */}
      <ChooseAdventureBanner />

      {/* Anchor target for #packages links */}
      <div id="packages" aria-hidden="true" />

      {/* 5.5 Trending Now – Best Kashmir, Ladakh, Manali & Vaishno Devi Packages */}
      <PackagesSection enableFilter />

      {/* 5.6 About Us */}
      <AboutSection />

      {/* 5.7 Top Travel Destinations */}
      <DestinationsSection />

      {/* 5.8 Our Services – 14 Complete Travel Solutions */}
      <ServicesSection />

      {/* 5.9 Why Choose Us + 5.10 Key Strengths + 5.11 Mission & Promise */}
      <WhyChooseUsSection />

      {/* 5.12 Travel Stories & Guides */}
      <BlogSection />

      {/* 5.13 All-Inclusive CTA Banner */}
      <CtaBanner />

      {/* 5.14 Working Enquiry Form (opens WhatsApp + confirmation) */}
      <EnquiryFormSection />

      {/* 5.15 FAQ Accordion */}
      <FaqSection />

      {/* 5.16 Travel Guide SEO Content Block */}
      <TravelGuideSeoBlock />

      {/* 5.17 Contact Section with Google Map */}
      <ContactSection />
    </>
  );
}
