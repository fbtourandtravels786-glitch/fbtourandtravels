import Link from "next/link";

export function TravelGuideSeoBlock() {
  return (
    <section
      aria-labelledby="travel-guide-heading"
      className="py-10 sm:py-12 bg-[#EAF6FB]/35 border-t border-slate-100"
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1E40C8] mb-1">
          Travel Guide
        </p>
        <h2
          id="travel-guide-heading"
          className="text-[24px] sm:text-[30px] font-extrabold text-[#111111] mb-3.5"
        >
          Plan Your Kashmir &amp; Ladakh Holiday With FB Tour &amp; Travels
        </h2>

        <div className="space-y-3.5 text-[15px] text-[#5B6470] leading-[1.85]">
          <p>
            Looking for a reliable Kashmir tour operator in Srinagar?{" "}
            <strong className="text-[#111111]">FB Tour &amp; Travels</strong>{" "}
            brings over 15 years of on-ground experience crafting memorable{" "}
            <Link
              href="/destinations/kashmir"
              className="font-bold text-[#14287F] hover:text-[#1E40C8] underline decoration-[#166534] decoration-2 underline-offset-2"
            >
              Kashmir tour packages
            </Link>{" "}
            and{" "}
            <Link
              href="/destinations/leh-ladakh"
              className="font-bold text-[#14287F] hover:text-[#1E40C8] underline decoration-[#166534] decoration-2 underline-offset-2"
            >
              Leh Ladakh tour packages
            </Link>{" "}
            for families, couples, and group travellers. Explore iconic Dal Lake
            houseboat stays, Gulmarg snow slopes, Pahalgam&apos;s pine-lined
            valleys, Sonamarg&apos;s Thajiwas Glacier, Doodhpathri&apos;s green
            meadows, and Ladakh&apos;s Pangong Lake and Nubra Valley with
            transparent itineraries and competitive pricing.
          </p>

          <p>
            From{" "}
            <Link
              href="/packages"
              className="font-bold text-[#14287F] hover:text-[#1E40C8] underline decoration-[#166534] decoration-2 underline-offset-2"
            >
              Kashmir honeymoon and group tour packages
            </Link>{" "}
            to{" "}
            <Link
              href="/services"
              className="font-bold text-[#14287F] hover:text-[#1E40C8] underline decoration-[#166534] decoration-2 underline-offset-2"
            >
              Dal Lake houseboat booking, Srinagar taxi service, airport
              transfers, air tickets and B2B ground handling
            </Link>
            , every arrangement is backed by professional local drivers and 24/7
            customer support.{" "}
            <Link
              href="/contact"
              className="font-bold text-[#14287F] hover:text-[#1E40C8] underline decoration-[#166534] decoration-2 underline-offset-2"
            >
              Contact our Srinagar office
            </Link>{" "}
            today to start planning your personalized journey.
          </p>
        </div>
      </div>
    </section>
  );
}
