import type { Metadata, Viewport } from "next";
import { Poppins, Inter } from "next/font/google";
import Script from "next/script";
import { siteConfig } from "@/config/site.config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";
import { JsonLd } from "@/components/JsonLd";
import { getTravelAgencySchema, getWebSiteSchema } from "@/lib/schema";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: siteConfig.themeColor,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: "Kashmir & Leh Ladakh Tour Packages | FB Tour & Travels",
    template: "%s",
  },
  description:
    "Srinagar-based tour operator with 15+ years' experience. Kashmir & Leh Ladakh tour packages, houseboats, hotels, taxi & airport transfers. Call 8899411183.",
  keywords: [
    "Kashmir tour packages",
    "Kashmir tour operator Srinagar",
    "Leh Ladakh tour packages",
    "Kashmir honeymoon package",
    "Gulmarg package",
    "Dal Lake houseboat booking",
    "Srinagar taxi service",
    "Kashmir group tour",
    "B2B ground handler Kashmir",
    "travel agent in Srinagar",
    "FB Tour & Travels",
  ],
  authors: [{ name: siteConfig.founder }],
  creator: siteConfig.brandName,
  publisher: siteConfig.brandName,
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.domain,
    siteName: siteConfig.brandName,
    title: "Kashmir & Leh Ladakh Tour Packages | FB Tour & Travels",
    description:
      "Srinagar-based destination tour operator with 15+ years' experience. Kashmir & Leh Ladakh tour packages, houseboats, hotels, taxi & airport transfers.",
    images: [
      {
        url: siteConfig.logo.ogImage,
        width: 1200,
        height: 630,
        alt: "FB Tour & Travels – Kashmir & Leh Ladakh Tour Packages from Srinagar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kashmir & Leh Ladakh Tour Packages | FB Tour & Travels",
    description:
      "Srinagar-based tour operator with 15+ years' experience. Kashmir & Leh Ladakh tour packages, houseboats, hotels, taxi & airport transfers.",
    images: [siteConfig.logo.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { ga4MeasurementId, gtmContainerId } = siteConfig.analytics;

  return (
    <html
      lang="en-IN"
      className={`${poppins.variable} ${inter.variable}`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/hero-kashmir-winter-cottage.jpg"
          fetchPriority="high"
        />
        <JsonLd data={getTravelAgencySchema()} />
        <JsonLd data={getWebSiteSchema()} />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-[#111111]">
        {/* GTM noscript placed cleanly inside body only when configured */}
        {gtmContainerId ? (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmContainerId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        ) : null}

        {/* Optional GA4 & GTM scripts (active only when IDs are set in site.config.ts) */}
        {gtmContainerId ? (
          <Script id="gtm-script" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmContainerId}');`}
          </Script>
        ) : null}

        {ga4MeasurementId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${ga4MeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-script" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${ga4MeasurementId}');`}
            </Script>
          </>
        ) : null}

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#14287F] focus:text-white focus:font-bold"
        >
          Skip to main content
        </a>

        <Header />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
