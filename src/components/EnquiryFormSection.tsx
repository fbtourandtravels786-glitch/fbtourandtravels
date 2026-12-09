"use client";

import { useState, type FormEvent } from "react";
import {
  Send,
  CheckCircle2,
  Phone,
  ShieldCheck,
  Clock,
  MapPin,
} from "lucide-react";
import { siteConfig, buildWhatsAppLink } from "@/config/site.config";
import { recordEnquiry } from "@/lib/adminStore";
import { WhatsAppIcon } from "@/components/BrandIcons";

export function EnquiryFormSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");
  const [destination, setDestination] = useState("Kashmir");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submittedWaLink, setSubmittedWaLink] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, "");

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (cleanedPhone.length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    recordEnquiry({
      type: "Enquiry",
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      destination,
      travelDate: travelDate || "Flexible",
      travelers: `${adults || "2"} Adults, ${children || "0"} Children`,
      message: message.trim() || undefined,
    });
    const text = [
      `Hi ${siteConfig.brandName}, I would like a free tour quote:`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Email: ${email.trim() || "Not provided"}`,
      `Destination: ${destination}`,
      `Travel Date: ${travelDate || "Flexible"}`,
      `Adults: ${adults || "2"} | Children: ${children || "0"}`,
      `Message: ${message.trim() || "Please share best itinerary & package rates."}`,
    ].join("\n");

    const waUrl = buildWhatsAppLink(text);
    setSubmittedWaLink(waUrl);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="enquiry-form"
      className="scroll-mt-24 py-12 sm:py-16 bg-[#EAF6FB]/60 border-b border-[#1E40C8]/10"
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Guidance Column */}
          <div className="lg:col-span-5">
            <span className="inline-block px-3 py-1 rounded-full bg-[#166534] border border-[#14532D] text-white text-[11px] font-bold uppercase tracking-wider mb-2.5">
              Free Custom Quote
            </span>
            <h2 className="text-[26px] sm:text-[34px] font-extrabold text-[#111111] leading-snug">
              Plan Your Dream{" "}
              <span className="text-[#1E40C8]">Kashmir or Ladakh</span> Trip
            </h2>
            <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#5B6470] leading-relaxed">
              Share your travel dates, group size and preferences. Our Srinagar
              team will prepare a transparent, personalized itinerary with
              competitive pricing — directly on WhatsApp or phone.
            </p>

            <div className="mt-6 space-y-3.5">
              <div className="flex items-start gap-3 rounded-xl bg-white p-3.5 border border-[#1E40C8]/10 shadow-2xs">
                <span className="w-9 h-9 rounded-lg bg-[#166534] text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-white" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#111111]">
                    Direct Srinagar Tour Operator
                  </p>
                  <p className="text-xs text-[#5B6470]">
                    15+ years local ground expertise • Transparent pricing
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl bg-white p-3.5 border border-[#1E40C8]/10 shadow-2xs">
                <span className="w-9 h-9 rounded-lg bg-[#166534] text-white flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-white" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#111111]">
                    24/7 Customer Support
                  </p>
                  <p className="text-xs text-[#5B6470]">
                    Fast WhatsApp response &amp; assistance throughout your tour
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl bg-white p-3.5 border border-[#1E40C8]/10 shadow-2xs">
                <span className="w-9 h-9 rounded-lg bg-[#166534] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-white" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#111111]">
                    Srinagar Office
                  </p>
                  <p className="text-xs text-[#5B6470]">
                    {siteConfig.address.full}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 rounded-2xl bg-white p-5 sm:p-8 shadow-[0_10px_30px_rgba(20,40,127,0.08)] border border-[#1E40C8]/12">
            {submittedWaLink ? (
              <div className="py-6 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#166534] text-white mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-extrabold text-[#111111]">
                  Thank You, {name}!
                </h3>
                <p className="text-sm sm:text-base text-[#5B6470] max-w-md mx-auto">
                  Your enquiry for <strong>{destination}</strong> has been
                  prepared for WhatsApp. If WhatsApp did not open automatically,
                  click the button below to send your details instantly.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={submittedWaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#166534] hover:bg-[#14532D] text-white font-bold text-sm shadow-sm transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    Open WhatsApp Enquiry
                  </a>
                  <a
                    href={siteConfig.phone1Href}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#1E40C8] text-white font-bold text-sm"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    Call {siteConfig.phone1Display}
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedWaLink(null)}
                    className="px-4 py-3 rounded-lg border border-slate-300 text-sm font-semibold text-[#111111] hover:bg-slate-50 cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#14287F]">
                    Get a Free Kashmir / Ladakh Quote
                  </h3>
                  <p className="text-[13px] text-[#5B6470] mt-0.5">
                    Fill in your trip details below to connect directly via
                    WhatsApp ({siteConfig.whatsappDisplay}).
                  </p>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="text-xs sm:text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5"
                  >
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="enq-name"
                      className="block text-xs font-semibold text-[#111111] mb-1"
                    >
                      Full Name *
                    </label>
                    <input
                      id="enq-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#1E40C8]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enq-phone"
                      className="block text-xs font-semibold text-[#111111] mb-1"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="enq-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#1E40C8]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="enq-email"
                      className="block text-xs font-semibold text-[#111111] mb-1"
                    >
                      Email Address
                    </label>
                    <input
                      id="enq-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#1E40C8]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enq-date"
                      className="block text-xs font-semibold text-[#111111] mb-1"
                    >
                      Travel Date
                    </label>
                    <input
                      id="enq-date"
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#1E40C8]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="enq-adults"
                      className="block text-xs font-semibold text-[#111111] mb-1"
                    >
                      Adults
                    </label>
                    <input
                      id="enq-adults"
                      type="number"
                      min={1}
                      max={100}
                      value={adults}
                      onChange={(e) => setAdults(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#1E40C8]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enq-children"
                      className="block text-xs font-semibold text-[#111111] mb-1"
                    >
                      Children
                    </label>
                    <input
                      id="enq-children"
                      type="number"
                      min={0}
                      max={50}
                      value={children}
                      onChange={(e) => setChildren(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#1E40C8]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enq-destination"
                      className="block text-xs font-semibold text-[#111111] mb-1"
                    >
                      Destination
                    </label>
                    <select
                      id="enq-destination"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-[#111111] bg-white focus:border-[#1E40C8]"
                    >
                      <option value="Kashmir">Kashmir</option>
                      <option value="Leh Ladakh">Leh Ladakh</option>
                      <option value="Manali">Manali</option>
                      <option value="Vaishno Devi">Vaishno Devi</option>
                      <option value="Both (Kashmir & Leh Ladakh)">
                        Kashmir &amp; Leh Ladakh
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enq-message"
                    className="block text-xs font-semibold text-[#111111] mb-1"
                  >
                    Message / Special Requirements
                  </label>
                  <textarea
                    id="enq-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your preferred hotel/houseboat category, trip duration, honeymoon/family needs, or B2B enquiry..."
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#1E40C8]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg bg-gradient-to-r from-[#1E40C8] to-[#14287F] hover:from-[#14287F] hover:to-[#1E40C8] text-white font-bold text-sm sm:text-[15px] shadow-md transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4 text-white" aria-hidden="true" />
                  <span>Submit Enquiry &amp; Send on WhatsApp</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
