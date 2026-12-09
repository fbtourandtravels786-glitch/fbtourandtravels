"use client";

import { useState, useEffect, type FormEvent } from "react";
import { X, CheckCircle2, Phone } from "lucide-react";
import { siteConfig, buildWhatsAppLink } from "@/config/site.config";
import { recordEnquiry } from "@/lib/adminStore";
import { WhatsAppIcon } from "@/components/BrandIcons";

interface CallbackModalProps {
  open: boolean;
  packageTitle: string;
  onClose: () => void;
}

export function CallbackModal({
  open,
  packageTitle,
  onClose,
}: CallbackModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travelers, setTravelers] = useState("2");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    setError("");
    setSubmitted(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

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

    setError("");
    recordEnquiry({
      type: "Callback",
      name: name.trim(),
      phone: phone.trim(),
      packageTitle,
      travelDate: travelDate || "Flexible",
      travelers: `${travelers || "2"} People`,
    });
    const msg = [
      `Hi ${siteConfig.brandName}, I would like a callback for:`,
      `Package: ${packageTitle}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Travel Date: ${travelDate || "Flexible"}`,
      `Number of People: ${travelers || "2"}`,
    ].join("\n");

    const waLink = buildWhatsAppLink(msg);
    window.open(waLink, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="callback-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#14287F]/65 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-[460px] rounded-2xl bg-white shadow-2xl overflow-hidden border border-[#1E40C8]/15">
        <div className="bg-gradient-to-r from-[#14287F] to-[#1E40C8] px-5 py-4 text-white flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#EAF6FB]">
              Quick Callback Request
            </p>
            <h3
              id="callback-modal-title"
              className="text-base sm:text-lg font-bold leading-snug mt-0.5"
            >
              {packageTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close callback modal"
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5">
          {submitted ? (
            <div className="text-center py-4 space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#166534] text-white mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7 text-white" aria-hidden="true" />
              </div>
              <h4 className="font-bold text-lg text-[#111111]">
                Thank You, {name}!
              </h4>
              <p className="text-sm text-[#5B6470]">
                Your package callback request has been opened in WhatsApp. Our
                Srinagar travel desk will respond shortly.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
                <a
                  href={siteConfig.phone1Href}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#1E40C8] text-white font-semibold text-sm"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  Call {siteConfig.phone1Display}
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-lg border border-slate-300 text-[#111111] font-semibold text-sm hover:bg-slate-50"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
              {error && (
                <p
                  role="alert"
                  className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
                >
                  {error}
                </p>
              )}

              <div>
                <label
                  htmlFor="cb-name"
                  className="block text-xs font-semibold text-[#111111] mb-1"
                >
                  Full Name *
                </label>
                <input
                  id="cb-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#1E40C8]"
                />
              </div>

              <div>
                <label
                  htmlFor="cb-phone"
                  className="block text-xs font-semibold text-[#111111] mb-1"
                >
                  Phone / WhatsApp Number *
                </label>
                <input
                  id="cb-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#1E40C8]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="cb-date"
                    className="block text-xs font-semibold text-[#111111] mb-1"
                  >
                    Travel Date
                  </label>
                  <input
                    id="cb-date"
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-[#111111] focus:border-[#1E40C8]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cb-people"
                    className="block text-xs font-semibold text-[#111111] mb-1"
                  >
                    Number of People
                  </label>
                  <input
                    id="cb-people"
                    type="number"
                    min={1}
                    max={100}
                    value={travelers}
                    onChange={(e) => setTravelers(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-[#111111] focus:border-[#1E40C8]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#166534] text-white hover:bg-[#14532D] font-bold text-sm shadow-sm transition-colors cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Send Callback Request on WhatsApp
              </button>

              <p className="text-[11px] text-center text-[#5B6470]">
                Direct assistance from our Srinagar office • No middlemen
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
