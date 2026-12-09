import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PackagesSection } from "@/components/PackagesSection";
import { CtaBanner } from "@/components/CtaBanner";
import { EnquiryFormSection } from "@/components/EnquiryFormSection";
import { JsonLd } from "@/components/JsonLd";
import { getPackagesSchema } from "@/lib/schema";
import { tourPackages } from "@/data/packages";

export const metadata: Metadata = {
  title: "Kashmir & Leh Ladakh Tour Packages | FB Tour & Travels",
  description:
    "Browse affordable Kashmir Group Tour, Gulmarg Snow Holiday, Kashmir Honeymoon and Leh Ladakh Tour Packages from Srinagar with transparent pricing.",
  alternates: {
    canonical: "/packages/",
  },
};

export default function PackagesPage() {
  return (
    <>
      <JsonLd data={getPackagesSchema(tourPackages)} />
      <Breadcrumbs items={[{ name: "Tour Packages", path: "/packages/" }]} />

      <PackagesSection showViewAll={false} headingAs="h1" enableFilter />

      <CtaBanner />
      <EnquiryFormSection />
    </>
  );
}
