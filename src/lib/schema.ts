import { siteConfig } from "@/config/site.config";
import type { TourPackage } from "@/data/packages";
import type { BlogPost } from "@/data/blogs";
import type { FaqItem } from "@/data/faqs";

export function getTravelAgencySchema() {
  const sameAs = (Object.values(siteConfig.social) as string[]).filter(
    (url) => url && url !== "#"
  );

  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${siteConfig.domain}/#organization`,
    name: siteConfig.brandName,
    alternateName: siteConfig.alternateName,
    slogan: siteConfig.tagline,
    description:
      "Srinagar-based destination tour operator specializing in Jammu & Kashmir and Leh Ladakh tour packages, hotels, Dal Lake houseboats, taxi services, airport transfers, B2C and B2B ground handling with 15+ years of experience.",
    url: siteConfig.domain,
    logo: `${siteConfig.domain}${siteConfig.logo.png}`,
    image: `${siteConfig.domain}${siteConfig.logo.ogImage}`,
    telephone: [siteConfig.phone1Display, siteConfig.phone2Display],
    email: siteConfig.email,
    founder: {
      "@type": "Person",
      name: siteConfig.founder,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    areaServed: [
      {
        "@type": "AdministrativeArea",
        name: "Jammu & Kashmir",
      },
      {
        "@type": "AdministrativeArea",
        name: "Ladakh",
      },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    priceRange: "₹₹",
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.domain}/#website`,
    url: siteConfig.domain,
    name: siteConfig.brandName,
    description:
      "Kashmir & Leh Ladakh Tour Packages, Hotels, Dal Lake Houseboats, Taxi & Airport Transfers by FB Tour & Travels, Srinagar.",
    publisher: {
      "@id": `${siteConfig.domain}/#organization`,
    },
    inLanguage: "en-IN",
  };
}

export function getFaqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function getPackagesSchema(packages: TourPackage[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Kashmir & Leh Ladakh Tour Packages by FB Tour & Travels",
    itemListElement: packages.map((pkg, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": ["TouristTrip", "Product"],
        name: pkg.title,
        description: `${pkg.durationLong} ${pkg.destination} tour package covering ${pkg.routeSummary}. ${pkg.highlights.join(" ")}`,
        image: `${siteConfig.domain}${pkg.image}`,
        touristType: pkg.category,
        provider: {
          "@id": `${siteConfig.domain}/#organization`,
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: pkg.price,
          availability: "https://schema.org/InStock",
          url: `${siteConfig.domain}/packages/#${pkg.id}`,
        },
      },
    })),
  };
}

export function getArticleSchema(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    image: `${siteConfig.domain}${post.image}`,
    datePublished: post.publishedIso,
    dateModified: post.publishedIso,
    author: {
      "@type": "Person",
      name: siteConfig.founder,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brandName,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.domain}${siteConfig.logo.png}`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.domain}/blog/${post.slug}/`,
    },
  };
}

export function getBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.domain}${item.path}`,
    })),
  };
}
