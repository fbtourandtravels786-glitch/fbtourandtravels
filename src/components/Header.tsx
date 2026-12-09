"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Mail, Menu, X, ChevronDown, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { WhatsAppIcon } from "@/components/BrandIcons";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Packages", href: "/packages" },
  { label: "Destinations", href: "/destinations/kashmir" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const destinationLinks = [
  { label: "Kashmir", sub: "5 Places", href: "/destinations/kashmir" },
  { label: "Leh Ladakh", sub: "4 Places", href: "/destinations/leh-ladakh" },
  { label: "Manali", sub: "5 Places", href: "/destinations/manali" },
  { label: "Vaishno Devi", sub: "4 Places", href: "/destinations/vaishno-devi" },
];

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [destOpen, setDestOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setDrawerOpen(false);
    setDestOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/destinations")) {
      return pathname?.startsWith("/destinations");
    }
    return pathname?.startsWith(href);
  };

  return (
    <>
      {/* 1) Dark Green Top Contact Bar */}
      <div className="w-full bg-[#14532D] text-white text-[13px] sm:text-[14px] font-medium border-b border-[#166534]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 xl:px-[72px] py-[10px] flex items-center justify-between gap-3">
          {/* Left: Clickable contacts (Mobile shows phone 1 only) */}
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap min-w-0">
            <a
              href={siteConfig.phone1Href}
              className="inline-flex items-center gap-1.5 text-white hover:text-[#EAF6FB] transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{siteConfig.phone1Display}</span>
            </a>

            <span aria-hidden="true" className="hidden sm:inline text-white/40">
              ·
            </span>

            <a
              href={siteConfig.phone2Href}
              className="hidden sm:inline-flex items-center gap-1.5 text-white hover:text-[#EAF6FB] transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{siteConfig.phone2Display}</span>
            </a>

            <span aria-hidden="true" className="hidden md:inline text-white/40">
              ·
            </span>

            <a
              href={siteConfig.emailHref}
              className="hidden md:inline-flex items-center gap-1.5 text-white hover:text-[#EAF6FB] transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{siteConfig.email}</span>
            </a>
          </div>

          {/* Right: Desktop 24/7 location status | Mobile WhatsApp icon */}
          <div className="flex items-center shrink-0">
            <div className="hidden sm:inline-flex items-center gap-2 text-white whitespace-nowrap">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-white ring-2 ring-white/30 shrink-0"
              />
              <span>Open 24/7 · Karan Nagar, Srinagar</span>
            </div>

            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp with FB Tour & Travels"
              className="sm:hidden inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#166534] border border-white/25 text-white shadow-xs hover:bg-[#14532D] transition"
            >
              <WhatsAppIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* 2) Sticky White Main Navigation Header (soft shadow only after scrolling) */}
      <header
        className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-200 border-b border-[#E3EAF6]/75 ${
          scrolled ? "shadow-[0_8px_28px_rgba(15,23,42,0.08)]" : "shadow-none"
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="max-w-[1440px] mx-auto px-4 sm:px-6 xl:px-[72px] py-3 xl:py-[14px] flex items-center justify-between gap-4"
        >
          {/* Left: FB Logo + Brand Name + Tagline */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src={siteConfig.logo.main}
              alt="FB Tour & Travels Logo – Always Touch the Sky"
              width={78}
              height={62}
              className="h-[46px] sm:h-[52px] xl:h-[62px] w-auto object-contain"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-[var(--font-poppins)] font-extrabold text-[16px] sm:text-[18px] xl:text-[19px] text-[#0F172A] tracking-tight group-hover:text-[#1E3FBF] transition-colors">
                {siteConfig.brandName}
              </span>
              <span className="text-[9.5px] sm:text-[10.5px] xl:text-[11px] italic font-bold text-[#1E3FBF] tracking-[1.8px] xl:tracking-[2.5px] uppercase mt-0.5">
                {siteConfig.tagline}
              </span>
            </div>
          </Link>

          {/* Centre Menu (Desktop) */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            {navItems.map((item) => {
              const active = isActive(item.href);
              if (item.label === "Destinations") {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setDestOpen(true)}
                    onMouseLeave={() => setDestOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setDestOpen((prev) => !prev)}
                      aria-expanded={destOpen}
                      aria-haspopup="true"
                      className={`inline-flex items-center gap-1 rounded-[10px] px-2.5 xl:px-[15px] py-2 xl:py-[10px] text-[14px] xl:text-[15px] transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? "bg-[#166534] text-white font-bold"
                          : "text-[#0F172A] font-medium hover:bg-[#166534] hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          destOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {destOpen && (
                      <div className="absolute left-0 top-full pt-2 z-50 w-[250px]">
                        <div className="rounded-2xl bg-white border border-[#E3EAF6] shadow-[0_18px_40px_rgba(15,23,42,0.14)] p-2 space-y-1">
                          {destinationLinks.map((dest) => {
                            const isCurrent = pathname?.startsWith(dest.href);
                            return (
                              <Link
                                key={dest.href}
                                href={dest.href}
                                onClick={() => setDestOpen(false)}
                                className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-[14px] transition-colors ${
                                  isCurrent
                                    ? "bg-[#1E40C8] text-white font-bold"
                                    : "text-[#0F172A] font-semibold hover:bg-[#EAF6FB] hover:text-[#14287F]"
                                }`}
                              >
                                <span className="inline-flex items-center gap-2">
                                  <MapPin
                                    className={`w-4 h-4 ${
                                      isCurrent ? "text-white" : "text-[#1E40C8]"
                                    }`}
                                    aria-hidden="true"
                                  />
                                  {dest.label}
                                </span>
                                <span
                                  className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#166534] text-white"
                                >
                                  {dest.sub}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-[10px] px-2.5 xl:px-[15px] py-2 xl:py-[10px] text-[14px] xl:text-[15px] transition-colors whitespace-nowrap ${
                    active
                      ? "bg-[#166534] text-white font-bold"
                      : "text-[#0F172A] font-medium hover:bg-[#166534] hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right CTA Button (Desktop) */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              href="/#enquiry-form"
              className="inline-flex items-center gap-2 rounded-[14px] bg-[#166534] text-white hover:bg-[#14532D] font-bold text-[14px] xl:text-[15px] px-4 xl:px-[22px] py-2.5 xl:py-[14px] transition-colors whitespace-nowrap"
            >
              <span aria-hidden="true">✦</span>
              <span>Customize Package</span>
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            className="lg:hidden w-10 h-10 rounded-[10px] bg-[#166534] text-white border border-[#14532D] flex items-center justify-center hover:bg-[#14532D] transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </nav>

        {/* Mobile Slide-In Drawer */}
        {drawerOpen && (
          <div
            className="fixed inset-0 z-[60] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Drawer"
          >
            <div
              className="fixed inset-0 bg-[#0F172A]/55 backdrop-blur-xs"
              onClick={() => setDrawerOpen(false)}
            />
            <div className="fixed inset-y-0 right-0 w-[84%] max-w-[320px] bg-white shadow-2xl flex flex-col justify-between overflow-y-auto">
              <div>
                <div className="flex items-center justify-between px-4 py-3.5 border-b border-[#166534] bg-[#14532D]">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={siteConfig.logo.white}
                      alt="FB Tour & Travels"
                      width={46}
                      height={38}
                      className="h-9 w-auto object-contain"
                    />
                    <div>
                      <p className="font-extrabold text-sm text-white">
                        {siteConfig.brandName}
                      </p>
                      <p className="text-[10px] italic font-bold text-[#EAF6FB] tracking-[1.5px] uppercase">
                        {siteConfig.tagline}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-9 h-9 rounded-[10px] bg-white text-[#14287F] flex items-center justify-center shadow-xs border border-[#E3EAF6] cursor-pointer"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="py-3 px-3 flex flex-col gap-1">
                  {navItems.map((item) => {
                    const active = isActive(item.href);
                    if (item.label === "Destinations") {
                      return (
                        <div key={item.href} className="space-y-1">
                          <div className="px-4 pt-2 pb-1 text-[11px] font-extrabold uppercase tracking-wider text-[#1E40C8]">
                            Destinations
                          </div>
                          <div className="grid grid-cols-2 gap-1.5 px-2 pb-1">
                            {destinationLinks.map((dest) => {
                              const isCurrent = pathname?.startsWith(dest.href);
                              return (
                                <Link
                                  key={dest.href}
                                  href={dest.href}
                                  onClick={() => setDrawerOpen(false)}
                                  className={`px-3 py-2 rounded-[10px] text-[13.5px] font-bold transition-colors border ${
                                    isCurrent
                                      ? "bg-[#1E40C8] text-white border-[#1E40C8]"
                                      : "bg-[#F8FAFF] text-[#14287F] border-[#1E40C8]/15 hover:bg-[#166534] hover:text-white"
                                  }`}
                                >
                                  {dest.label}
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      );
                    }
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setDrawerOpen(false)}
                        className={`px-4 py-3 rounded-[10px] text-[15px] transition-colors ${
                          active
                            ? "bg-[#166534] text-white font-bold"
                            : "text-[#0F172A] font-medium hover:bg-[#166534] hover:text-white"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                  <Link
                    href="/blog"
                    onClick={() => setDrawerOpen(false)}
                    className="px-4 py-3 rounded-[10px] text-[15px] font-medium text-[#0F172A] hover:bg-[#166534] hover:text-white transition-colors"
                  >
                    Travel Blog
                  </Link>
                </div>

                <div className="px-4 pt-2 pb-4">
                  <Link
                    href="/#enquiry-form"
                    onClick={() => setDrawerOpen(false)}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-[14px] bg-[#166534] hover:bg-[#14532D] text-white font-bold text-sm transition-colors"
                  >
                    <span aria-hidden="true">✦</span>
                    <span>Customize Package</span>
                  </Link>
                </div>
              </div>

              <div className="p-4 border-t border-[#E3EAF6] bg-[#FBFCFF] space-y-2.5">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#14287F]">
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-[#166534]"
                  />
                  Open 24/7 · Karan Nagar, Srinagar
                </p>
                <a
                  href={siteConfig.phone1Href}
                  className="flex items-center gap-2 text-sm font-semibold text-[#14287F]"
                >
                  <Phone className="w-4 h-4 text-[#1E3FBF]" aria-hidden="true" />
                  {siteConfig.phone1Display}
                </a>
                <a
                  href={siteConfig.phone2Href}
                  className="flex items-center gap-2 text-sm font-semibold text-[#14287F]"
                >
                  <Phone className="w-4 h-4 text-[#1E3FBF]" aria-hidden="true" />
                  {siteConfig.phone2Display}
                </a>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-[12px] bg-[#166534] hover:bg-[#14532D] text-white font-bold text-sm transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
