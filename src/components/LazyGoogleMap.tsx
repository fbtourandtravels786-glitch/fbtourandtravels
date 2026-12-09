"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export function LazyGoogleMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldLoad) return;

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div
      ref={containerRef}
      className="relative z-0 lg:col-span-7 rounded-2xl overflow-hidden border border-[#1E40C8]/15 shadow-sm min-h-[340px] bg-[#EAF6FB] flex items-center justify-center"
    >
      {shouldLoad ? (
        <iframe
          src={siteConfig.googleMapEmbedUrl}
          title="FB Tour & Travels Srinagar Office Location Map"
          width="100%"
          height="100%"
          className="w-full h-full min-h-[340px] border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="p-8 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-[#166534] text-white mx-auto flex items-center justify-center">
            <MapPin className="w-6 h-6" aria-hidden="true" />
          </div>
          <p className="font-bold text-[#14287F] text-base">
            {siteConfig.brandName} – Srinagar Office
          </p>
          <p className="text-xs text-[#5B6470] max-w-sm mx-auto">
            {siteConfig.address.full}
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setShouldLoad(true)}
              className="px-4 py-2 rounded-lg bg-[#1E40C8] text-white text-xs font-bold cursor-pointer"
            >
              Load Interactive Map
            </button>
            <a
              href={siteConfig.googleMapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-4 py-2 rounded-lg border border-[#1E40C8] text-[#1E40C8] text-xs font-bold"
            >
              Directions
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
