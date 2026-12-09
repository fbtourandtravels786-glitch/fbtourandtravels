import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BlogSection } from "@/components/BlogSection";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Kashmir & Ladakh Travel Blog & Guides | FB Tour & Travels",
  description:
    "Read expert travel guides on Kashmir tour packages, best time to visit Leh Ladakh and Dal Lake houseboat stays written by Srinagar local specialists.",
  alternates: {
    canonical: "/blog/",
  },
};

export default function BlogIndexPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Travel Blog", path: "/blog/" }]} />
      <BlogSection showViewAll={false} headingAs="h1" />
      <CtaBanner />
    </>
  );
}
