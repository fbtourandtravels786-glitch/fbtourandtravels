import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Facebook,
  Instagram,
  Lock,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { WhatsAppIcon } from "@/components/BrandIcons";

const footerServices = [
  { label: "Kashmir Tour Packages", href: "/services#kashmir-tour-packages" },
  { label: "Leh Ladakh Tour Packages", href: "/services#leh-ladakh-tour-packages" },
  { label: "Air Ticket Booking", href: "/services#air-ticket-booking" },
  { label: "Hotel Booking", href: "/services#hotel-booking" },
  { label: "Houseboat Booking", href: "/services#houseboat-booking" },
  { label: "Taxi & Transportation", href: "/services#taxi-transportation-services" },
  { label: "Airport Transfers", href: "/services#airport-transfers" },
  { label: "Honeymoon & Group Tours", href: "/services#honeymoon-packages" },
  { label: "B2B Ground Handling", href: "/services#b2b-ground-handling-travel-solutions" },
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Packages", href: "/packages" },
  { label: "Destinations – Kashmir", href: "/destinations/kashmir" },
  { label: "Destinations – Leh Ladakh", href: "/destinations/leh-ladakh" },
  { label: "Destinations – Manali", href: "/destinations/manali" },
  { label: "Destinations – Vaishno Devi", href: "/destinations/vaishno-devi" },
  { label: "Travel Blog", href: "/blog" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#14287F] to-[#0B174E] text-white pt-12 pb-20 md:pb-8">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-3.5">
            <Link href="/" className="inline-block" aria-label="FB Tour & Travels Home">
              <img
                src={siteConfig.logo.white}
                alt="FB Tour & Travels – Always Touch the Sky"
                width={155}
                height={124}
                loading="lazy"
                className="h-[92px] w-auto object-contain"
              />
            </Link>

            <p className="text-[14px] text-[#EAF6FB]/85 leading-relaxed max-w-[340px]">
              Srinagar-based destination tour operator specializing in Jammu
              &amp; Kashmir and Leh Ladakh with 15+ years of experience. Quality
              packages, transparent service and reliable local support.
            </p>

            <p className="inline-block px-2.5 py-0.5 rounded bg-[#166534] text-xs italic font-semibold text-white tracking-[0.14em] uppercase">
              {siteConfig.tagline}
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FB Tour & Travels on Facebook"
                className="w-9 h-9 rounded-[10px] bg-white/10 hover:bg-[#166534] text-white flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FB Tour & Travels on Instagram"
                className="w-9 h-9 rounded-[10px] bg-white/10 hover:bg-[#166534] text-white flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp with FB Tour & Travels"
                className="w-9 h-9 rounded-[10px] bg-[#166534] text-white hover:bg-[#14532D] flex items-center justify-center transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Our Services Column */}
          <div className="lg:col-span-3">
            <h3 className="inline-block border-b-2 border-[#166534] pb-1 text-xs font-extrabold uppercase tracking-[0.14em] text-white mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#EAF6FB]/85">
              {footerServices.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white hover:underline transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2">
            <h3 className="inline-block border-b-2 border-[#166534] pb-1 text-xs font-extrabold uppercase tracking-[0.14em] text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#EAF6FB]/85">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white hover:underline transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Block Column */}
          <div className="lg:col-span-3">
            <h3 className="inline-block border-b-2 border-[#166534] pb-1 text-xs font-extrabold uppercase tracking-[0.14em] text-white mb-4">
              Contact Srinagar Desk
            </h3>
            <ul className="space-y-3 text-[14px] text-[#EAF6FB]/90">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-white/85 shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span>{siteConfig.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="w-4 h-4 text-white/85 shrink-0"
                  aria-hidden="true"
                />
                <div className="flex flex-col">
                  <a
                    href={siteConfig.phone1Href}
                    className="inline-flex items-center min-h-[28px] hover:text-white hover:underline font-semibold"
                  >
                    {siteConfig.phone1Display}
                  </a>
                  <a
                    href={siteConfig.phone2Href}
                    className="inline-flex items-center min-h-[28px] hover:text-white hover:underline"
                  >
                    {siteConfig.phone2Display}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="w-4 h-4 text-white/85 shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.emailHref}
                  className="hover:text-white hover:underline break-all"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* SSL Security Bar (Exact Reference Footer Pattern) */}
        <div className="border-y border-white/15 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#EAF6FB]/80">
          <div className="flex items-center gap-2 font-bold text-white">
            <ShieldCheck className="w-4 h-4 text-white" aria-hidden="true" />
            <span>Pay Safely With Us</span>
          </div>
          <p className="text-center sm:text-right">
            All payments are encrypted and transmitted securely over SSL.
          </p>
        </div>

        {/* Copyright & Developer Credit */}
        <div className="pt-5 text-center text-xs text-[#EAF6FB]/75 flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2">
          <span>
            © {siteConfig.copyrightYear} {siteConfig.brandName}. All rights
            reserved.
          </span>
          <span className="hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <span>
            Designed &amp; Developed by{" "}
            <a
              href={siteConfig.credit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline hover:text-[#EAF6FB] font-semibold"
            >
              {siteConfig.credit.company}
            </a>
          </span>
          <span className="hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1 text-[#EAF6FB]/80 hover:text-white font-semibold transition-colors"
          >
            <Lock className="w-3 h-3" aria-hidden="true" />
            <span>Admin Panel</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
