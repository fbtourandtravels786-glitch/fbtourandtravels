import Link from "next/link";
import { Home, Compass, Phone } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export default function NotFound() {
  return (
    <section className="py-20 sm:py-28 bg-[#EAF6FB]/50">
      <div className="max-w-[680px] mx-auto px-4 sm:px-6 text-center">
        <span className="inline-block px-4 py-1.5 rounded-full bg-[#166534] border border-[#14532D] text-white text-xs font-extrabold uppercase tracking-wider">
          404 – Page Not Found
        </span>
        <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold text-[#14287F]">
          Looks Like This Route Went Off the Map
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#5B6470] leading-relaxed">
          The page you are looking for may have moved or no longer exists.
          Explore our Kashmir &amp; Leh Ladakh tour packages or speak directly
          with our Srinagar travel team.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#1E40C8] text-white font-bold text-sm hover:bg-[#14287F] transition-colors"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#166534] text-white font-bold text-sm hover:bg-[#14532D] transition-colors"
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            Explore Tour Packages
          </Link>
          <a
            href={siteConfig.phone1Href}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border-2 border-[#1E40C8] text-[#1E40C8] font-bold text-sm hover:bg-[#1E40C8] hover:text-white transition-colors"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            Call {siteConfig.phone1Display}
          </a>
        </div>
      </div>
    </section>
  );
}
