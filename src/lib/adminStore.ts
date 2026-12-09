"use client";

import { useState, useEffect } from "react";
import { tourPackages, type TourPackage } from "@/data/packages";
import { siteConfig } from "@/config/site.config";

const PACKAGES_KEY = "fb_admin_packages_v1";
const ENQUIRIES_KEY = "fb_admin_enquiries_v1";
const SETTINGS_KEY = "fb_admin_settings_v1";
const UPDATE_EVENT = "fb-admin-storage-updated";

export interface EnquiryRecord {
  id: string;
  type: "Enquiry" | "Callback";
  name: string;
  phone: string;
  email?: string;
  destination?: string;
  packageTitle?: string;
  travelDate?: string;
  travelers?: string;
  message?: string;
  createdAt: string;
  status: "New" | "Contacted";
}

export interface SiteSettingsOverride {
  callPhone: string;
  whatsappPhone: string;
  email: string;
  address: string;
  facebook: string;
  instagram: string;
}

export const defaultSiteSettings: SiteSettingsOverride = {
  callPhone: siteConfig.callPhoneDisplay,
  whatsappPhone: siteConfig.whatsappDisplay,
  email: siteConfig.email,
  address: siteConfig.address.full,
  facebook: siteConfig.social.facebook,
  instagram: siteConfig.social.instagram,
};

function notifyUpdate() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(UPDATE_EVENT));
  }
}

export function getManagedPackages(): TourPackage[] {
  if (typeof window === "undefined") return tourPackages;
  try {
    const raw = window.localStorage.getItem(PACKAGES_KEY);
    if (!raw) return tourPackages;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : tourPackages;
  } catch {
    return tourPackages;
  }
}

export function saveManagedPackages(packages: TourPackage[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(PACKAGES_KEY, JSON.stringify(packages));
  notifyUpdate();
}

export function resetManagedPackages() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(PACKAGES_KEY);
  notifyUpdate();
}

export function useManagedPackages(initialPackages?: TourPackage[]): TourPackage[] {
  const [packages, setPackages] = useState<TourPackage[]>(
    initialPackages ?? tourPackages
  );

  useEffect(() => {
    if (initialPackages) {
      setPackages(initialPackages);
      return;
    }
    const sync = () => setPackages(getManagedPackages());
    sync();
    window.addEventListener(UPDATE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(UPDATE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [initialPackages]);

  return packages;
}

export function getEnquiries(): EnquiryRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(ENQUIRIES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function recordEnquiry(
  entry: Omit<EnquiryRecord, "id" | "createdAt" | "status">
) {
  if (typeof window === "undefined") return;
  const existing = getEnquiries();
  const next: EnquiryRecord = {
    ...entry,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
    status: "New",
  };
  window.localStorage.setItem(ENQUIRIES_KEY, JSON.stringify([next, ...existing]));
  notifyUpdate();
}

export function saveEnquiries(items: EnquiryRecord[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(ENQUIRIES_KEY, JSON.stringify(items));
  notifyUpdate();
}

export function getSiteSettings(): SiteSettingsOverride {
  if (typeof window === "undefined") return defaultSiteSettings;
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return defaultSiteSettings;
    return { ...defaultSiteSettings, ...JSON.parse(raw) };
  } catch {
    return defaultSiteSettings;
  }
}

export function saveSiteSettings(settings: SiteSettingsOverride) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  notifyUpdate();
}

export function resetSiteSettings() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(SETTINGS_KEY);
  notifyUpdate();
}

export { UPDATE_EVENT };
