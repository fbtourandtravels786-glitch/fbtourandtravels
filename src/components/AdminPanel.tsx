"use client";

import { useState, useEffect, type FormEvent } from "react";
import Link from "next/link";
import {
  Lock,
  LogOut,
  Eye,
  EyeOff,
  Plus,
  Pencil,
  Trash2,
  RotateCcw,
  Download,
  CheckCircle2,
  Package,
  MessageSquare,
  Settings,
  ExternalLink,
  Phone,
  X,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/BrandIcons";
import type { TourPackage } from "@/data/packages";
import {
  getManagedPackages,
  saveManagedPackages,
  resetManagedPackages,
  getEnquiries,
  saveEnquiries,
  getSiteSettings,
  saveSiteSettings,
  resetSiteSettings,
  type EnquiryRecord,
  type SiteSettingsOverride,
} from "@/lib/adminStore";

const ADMIN_PASS = "FB@101";
const SESSION_KEY = "fb_admin_unlocked_v1";

const IMAGE_PRESETS = [
  { label: "Kashmir Group / Valley", value: "/images/kashmir-group-tour-package.webp" },
  { label: "Gulmarg Snow", value: "/images/gulmarg-holiday-package.webp" },
  { label: "Kashmir Honeymoon", value: "/images/kashmir-honeymoon-package.jpg" },
  { label: "Leh Ladakh Pangong", value: "/images/leh-ladakh-destination.webp" },
  { label: "Leh Ladakh Nubra Camel", value: "/images/leh-ladakh-nubra-camel-safari-fb-tour-and-travels.webp" },
  { label: "Manali Beas Valley", value: "/images/manali-tour-package.jpg" },
  { label: "Vaishno Devi Katra", value: "/images/vaishno-devi-tour-package.jpg" },
  { label: "Srinagar Dal Lake", value: "/images/srinagar-dal-lake-destination.jpg" },
  { label: "Pahalgam Valley", value: "/images/pahalgam-destination.webp" },
  { label: "Sonamarg Glacier", value: "/images/sonamarg-destination.webp" },
  { label: "Doodhpathri Meadows", value: "/images/doodhpathri-destination.jpg" },
];

function formatInr(num: number): string {
  return `₹${num.toLocaleString("en-IN")}`;
}

interface PackageFormState {
  id: string;
  title: string;
  destination: TourPackage["destination"];
  category: string;
  duration: string;
  durationLong: string;
  price: string;
  oldPrice: string;
  image: string;
  routeSummary: string;
  routeExtra: string;
  highlightsText: string;
  inclusionsText: string;
}

const emptyForm: PackageFormState = {
  id: "",
  title: "",
  destination: "Kashmir",
  category: "Holiday Package",
  duration: "5D/4N",
  durationLong: "5 Days & 4 Nights",
  price: "12999",
  oldPrice: "",
  image: "/images/kashmir-group-tour-package.webp",
  routeSummary: "",
  routeExtra: "",
  highlightsText: "",
  inclusionsText:
    "Comfortable hotel stay\nDaily breakfast & dinner\nPrivate cab with local driver",
};

export function AdminPanel() {
  const [unlocked, setUnlocked] = useState(false);
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState("");

  const [tab, setTab] = useState<"packages" | "enquiries" | "settings">(
    "packages"
  );
  const [packages, setPackages] = useState<TourPackage[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [settings, setSettings] = useState<SiteSettingsOverride | null>(null);

  const [destFilter, setDestFilter] = useState<
    "All" | TourPackage["destination"]
  >("All");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<PackageFormState>(emptyForm);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.sessionStorage.getItem(SESSION_KEY) === "true") {
      setUnlocked(true);
    }
    setPackages(getManagedPackages());
    setEnquiries(getEnquiries());
    setSettings(getSiteSettings());
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (password.trim() === ADMIN_PASS) {
      setAuthError("");
      setUnlocked(true);
      window.sessionStorage.setItem(SESSION_KEY, "true");
      setPackages(getManagedPackages());
      setEnquiries(getEnquiries());
      setSettings(getSiteSettings());
    } else {
      setAuthError("Incorrect password. Please try again.");
    }
  };

  const handleLogout = () => {
    setUnlocked(false);
    setPassword("");
    window.sessionStorage.removeItem(SESSION_KEY);
  };

  const openAddPackage = () => {
    setEditingId(null);
    setForm(emptyForm);
    setEditorOpen(true);
  };

  const openEditPackage = (pkg: TourPackage) => {
    setEditingId(pkg.id);
    setForm({
      id: pkg.id,
      title: pkg.title,
      destination: pkg.destination,
      category: pkg.category,
      duration: pkg.duration,
      durationLong: pkg.durationLong,
      price: String(pkg.price),
      oldPrice: pkg.oldPrice ? String(pkg.oldPrice) : "",
      image: pkg.image,
      routeSummary: pkg.routeSummary,
      routeExtra: pkg.routeExtra || "",
      highlightsText: pkg.highlights.join("\n"),
      inclusionsText: pkg.inclusions.join("\n"),
    });
    setEditorOpen(true);
  };

  const handleSavePackage = (e: FormEvent) => {
    e.preventDefault();
    const numericPrice = Math.max(0, Number(form.price) || 0);
    const numericOld = form.oldPrice ? Math.max(0, Number(form.oldPrice) || 0) : 0;
    const hasDiscount = numericOld > numericPrice;
    const saveAmt = hasDiscount ? numericOld - numericPrice : 0;

    const slugBase = form.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const newPkg: TourPackage = {
      id: editingId || `${slugBase || "package"}-${Date.now()}`,
      slug: slugBase || `package-${Date.now()}`,
      title: form.title.trim(),
      duration: form.duration.trim() || "5D/4N",
      durationLong: form.durationLong.trim() || "5 Days & 4 Nights",
      price: numericPrice,
      priceFormatted: formatInr(numericPrice),
      ...(hasDiscount
        ? {
            oldPrice: numericOld,
            oldPriceFormatted: formatInr(numericOld),
            saveAmount: saveAmt,
            saveFormatted: formatInr(saveAmt),
          }
        : {}),
      destination: form.destination,
      category: form.category.trim() || "Tour Package",
      image: form.image.trim() || "/images/kashmir-group-tour-package.webp",
      imageAlt: `${form.title.trim()} – FB Tour & Travels`,
      routeSummary: form.routeSummary.trim() || form.destination,
      ...(form.routeExtra.trim() ? { routeExtra: form.routeExtra.trim() } : {}),
      highlights: form.highlightsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      inclusions: form.inclusionsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    const next = editingId
      ? packages.map((p) => (p.id === editingId ? newPkg : p))
      : [newPkg, ...packages];

    setPackages(next);
    saveManagedPackages(next);
    setEditorOpen(false);
    showToast(editingId ? "Package updated!" : "New package added!");
  };

  const handleDeletePackage = (id: string) => {
    const next = packages.filter((p) => p.id !== id);
    setPackages(next);
    saveManagedPackages(next);
    showToast("Package removed.");
  };

  const handleResetPackages = () => {
    resetManagedPackages();
    setPackages(getManagedPackages());
    showToast("Packages reset to defaults.");
  };

  const handleToggleEnquiryStatus = (id: string) => {
    const next: EnquiryRecord[] = enquiries.map((item) =>
      item.id === id
        ? {
            ...item,
            status: item.status === "New" ? "Contacted" : "New",
          }
        : item
    );
    setEnquiries(next);
    saveEnquiries(next);
  };

  const handleDeleteEnquiry = (id: string) => {
    const next = enquiries.filter((item) => item.id !== id);
    setEnquiries(next);
    saveEnquiries(next);
    showToast("Enquiry deleted.");
  };

  const handleExportPackagesJson = () => {
    const blob = new Blob([JSON.stringify(packages, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "fb-packages-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportEnquiriesCsv = () => {
    const headers = [
      "Date",
      "Type",
      "Name",
      "Phone",
      "Email",
      "Destination/Package",
      "Travel Date",
      "Travelers",
      "Status",
      "Message",
    ];
    const rows = enquiries.map((e) => [
      new Date(e.createdAt).toLocaleString(),
      e.type,
      e.name,
      e.phone,
      e.email || "",
      e.packageTitle || e.destination || "",
      e.travelDate || "",
      e.travelers || "",
      e.status,
      (e.message || "").replace(/"/g, '""'),
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((v) => `"${v}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "fb-enquiries.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveSettings = (e: FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    saveSiteSettings(settings);
    showToast("Settings saved locally.");
  };

  if (!unlocked) {
    return (
      <section className="py-16 sm:py-24 bg-[#F8FAFF] min-h-[70vh] flex items-center justify-center px-4">
        <div className="w-full max-w-[420px] rounded-2xl bg-white border border-[#E3EAF6] shadow-[0_20px_50px_rgba(15,23,42,0.10)] overflow-hidden">
          <div className="bg-gradient-to-r from-[#14287F] to-[#1E40C8] px-6 py-5 text-white">
            <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center mb-3">
              <Lock className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <h1 className="text-xl font-extrabold">Admin Panel Login</h1>
            <p className="text-xs text-[#EAF6FB]/85 mt-1">
              FB Tour &amp; Travels · Manage packages, enquiries &amp; details
            </p>
          </div>

          <form onSubmit={handleLogin} className="p-6 space-y-4">
            {authError && (
              <p
                role="alert"
                className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5"
              >
                {authError}
              </p>
            )}

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold text-[#111111] mb-1.5"
              >
                Admin Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  autoFocus
                  required
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 pr-10 text-sm text-[#111111] focus:border-[#1E40C8]"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5B6470] hover:text-[#111111] p-1 cursor-pointer"
                >
                  {showPass ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-[#1E40C8] to-[#14287F] hover:from-[#14287F] hover:to-[#1E40C8] text-white font-bold text-sm py-3 shadow-md transition cursor-pointer"
            >
              Unlock Admin Panel
            </button>

            <div className="text-center pt-1">
              <Link
                href="/"
                className="text-xs font-semibold text-[#1E40C8] hover:underline"
              >
                ← Back to Website
              </Link>
            </div>
          </form>
        </div>
      </section>
    );
  }

  const filteredPackages =
    destFilter === "All"
      ? packages
      : packages.filter((p) => p.destination === destFilter);
  const newEnquiriesCount = enquiries.filter((e) => e.status === "New").length;

  return (
    <section className="py-8 sm:py-12 bg-[#F8FAFF] min-h-[80vh]">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white rounded-2xl border border-[#E3EAF6] p-5 shadow-xs mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#166534] text-white text-[11px] font-extrabold uppercase tracking-wider">
              Admin Dashboard
            </span>
            <h1 className="text-2xl font-extrabold text-[#111111] mt-1">
              FB Tour &amp; Travels – Control Panel
            </h1>
            <p className="text-xs text-[#5B6470] mt-0.5">
              Changes save in this browser&apos;s storage and reflect live on the
              Packages section.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/packages"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#1E40C8]/25 text-[#14287F] hover:bg-[#EAF6FB] text-xs font-bold"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              View Live Packages
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-red-700 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Lock / Logout
            </button>
          </div>
        </div>

        {toast && (
          <div
            role="status"
            className="mb-5 flex items-center gap-2 rounded-xl bg-[#14532D] border border-[#166534] px-4 py-3 text-sm font-bold text-white"
          >
            <CheckCircle2 className="w-4 h-4 text-white" />
            <span>{toast}</span>
          </div>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="rounded-2xl bg-white border border-[#E3EAF6] p-4">
            <p className="text-xs font-semibold text-[#5B6470]">Total Packages</p>
            <p className="text-2xl font-extrabold text-[#14287F] mt-1">
              {packages.length}
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#E3EAF6] p-4">
            <p className="text-xs font-semibold text-[#5B6470]">
              Saved Enquiries
            </p>
            <p className="text-2xl font-extrabold text-[#14287F] mt-1">
              {enquiries.length}
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#E3EAF6] p-4">
            <p className="text-xs font-semibold text-[#5B6470]">New Leads</p>
            <p className="text-2xl font-extrabold text-[#166534] mt-1">
              {newEnquiriesCount}
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#E3EAF6] p-4">
            <p className="text-xs font-semibold text-[#5B6470]">Destinations</p>
            <p className="text-2xl font-extrabold text-[#14287F] mt-1">4</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <button
            type="button"
            onClick={() => setTab("packages")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer transition ${
              tab === "packages"
                ? "bg-[#1E40C8] text-white shadow-sm"
                : "bg-white border border-[#E3EAF6] text-[#14287F] hover:bg-[#EAF6FB]"
            }`}
          >
            <Package className="w-4 h-4" />
            Tour Packages ({packages.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("enquiries")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer transition ${
              tab === "enquiries"
                ? "bg-[#1E40C8] text-white shadow-sm"
                : "bg-white border border-[#E3EAF6] text-[#14287F] hover:bg-[#EAF6FB]"
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            Enquiries &amp; Callbacks ({enquiries.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("settings")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer transition ${
              tab === "settings"
                ? "bg-[#1E40C8] text-white shadow-sm"
                : "bg-white border border-[#E3EAF6] text-[#14287F] hover:bg-[#EAF6FB]"
            }`}
          >
            <Settings className="w-4 h-4" />
            Contact &amp; Social Info
          </button>
        </div>

        {/* TAB 1: PACKAGES */}
        {tab === "packages" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {(
                  ["All", "Kashmir", "Leh Ladakh", "Manali", "Vaishno Devi"] as const
                ).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDestFilter(d)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer transition ${
                      destFilter === d
                        ? "bg-[#14287F] text-white"
                        : "bg-white border border-[#E3EAF6] text-[#5B6470] hover:text-[#14287F]"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={openAddPackage}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#166534] text-white font-bold text-xs shadow-xs hover:bg-[#14532D] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add Package
                </button>
                <button
                  type="button"
                  onClick={handleExportPackagesJson}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E3EAF6] text-[#14287F] font-bold text-xs hover:bg-[#EAF6FB] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export JSON
                </button>
                <button
                  type="button"
                  onClick={handleResetPackages}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-red-200 text-red-700 font-bold text-xs hover:bg-red-50 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Defaults
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="rounded-2xl bg-white border border-[#E3EAF6] p-4 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="flex items-start gap-3">
                      <img
                        src={pkg.image}
                        alt={pkg.title}
                        className="w-20 h-14 rounded-lg object-cover shrink-0 bg-neutral-100"
                      />
                      <div className="min-w-0">
                        <span className="inline-block px-2 py-0.5 rounded bg-[#EAF6FB] text-[#1E40C8] text-[10px] font-bold uppercase">
                          {pkg.destination} · {pkg.duration}
                        </span>
                        <h3 className="text-sm font-extrabold text-[#111111] mt-1 line-clamp-2">
                          {pkg.title}
                        </h3>
                      </div>
                    </div>

                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-lg font-extrabold text-[#14287F]">
                        {pkg.priceFormatted}
                      </span>
                      {pkg.oldPriceFormatted && (
                        <span className="text-xs text-[#5B6470] line-through">
                          {pkg.oldPriceFormatted}
                        </span>
                      )}
                      <span className="text-xs text-[#5B6470]">
                        · {pkg.category}
                      </span>
                    </div>
                    <p className="text-xs text-[#5B6470] mt-1 truncate">
                      {pkg.routeSummary}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEditPackage(pkg)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg border border-[#1E40C8] text-[#1E40C8] hover:bg-[#1E40C8] hover:text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeletePackage(pkg.id)}
                      className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg border border-red-200 text-red-700 hover:bg-red-50 text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: ENQUIRIES */}
        {tab === "enquiries" && (
          <div className="bg-white rounded-2xl border border-[#E3EAF6] p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="text-lg font-extrabold text-[#111111]">
                  Recent Customer Enquiries &amp; Callbacks
                </h2>
                <p className="text-xs text-[#5B6470]">
                  Leads submitted from the Enquiry Form and Request Callback modal
                  on this browser are logged here.
                </p>
              </div>
              {enquiries.length > 0 && (
                <button
                  type="button"
                  onClick={handleExportEnquiriesCsv}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1E40C8] text-white text-xs font-bold cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export CSV
                </button>
              )}
            </div>

            {enquiries.length === 0 ? (
              <div className="py-12 text-center text-sm text-[#5B6470]">
                No enquiries recorded yet in this browser.
              </div>
            ) : (
              <div className="space-y-3">
                {enquiries.map((item) => {
                  const cleanDigits = item.phone.replace(/\D/g, "");
                  const waDigits =
                    cleanDigits.length === 10
                      ? `91${cleanDigits}`
                      : cleanDigits;
                  return (
                    <div
                      key={item.id}
                      className="rounded-xl border border-slate-200 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                              item.status === "New"
                                ? "bg-[#166534] text-white"
                                : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {item.status}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-[#EAF6FB] text-[#14287F] text-[10px] font-bold uppercase">
                            {item.type}
                          </span>
                          <span className="text-xs text-[#5B6470]">
                            {new Date(item.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <p className="text-base font-extrabold text-[#111111]">
                          {item.name} ·{" "}
                          <span className="text-[#1E40C8]">{item.phone}</span>
                        </p>
                        <p className="text-xs text-[#5B6470]">
                          <strong>Interest:</strong>{" "}
                          {item.packageTitle || item.destination || "General"} ·{" "}
                          <strong>Date:</strong> {item.travelDate || "Flexible"}{" "}
                          · <strong>Travelers:</strong>{" "}
                          {item.travelers || "Not specified"}
                        </p>
                        {item.message && (
                          <p className="text-xs text-[#111111] bg-slate-50 rounded-lg px-3 py-2 mt-1">
                            {item.message}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <a
                          href={`tel:${item.phone}`}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#1E40C8] text-white text-xs font-bold"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          Call
                        </a>
                        {waDigits && (
                          <a
                            href={`https://wa.me/${waDigits}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#166534] hover:bg-[#14532D] text-white text-xs font-bold transition-colors"
                          >
                            <WhatsAppIcon className="w-3.5 h-3.5" />
                            WhatsApp
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => handleToggleEnquiryStatus(item.id)}
                          className="px-3 py-2 rounded-lg border border-slate-300 text-xs font-bold text-[#14287F] hover:bg-slate-50 cursor-pointer"
                        >
                          {item.status === "New"
                            ? "Mark Contacted"
                            : "Reopen"}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteEnquiry(item.id)}
                          aria-label="Delete enquiry"
                          className="p-2 rounded-lg border border-red-200 text-red-700 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: SETTINGS */}
        {tab === "settings" && settings && (
          <form
            onSubmit={handleSaveSettings}
            className="bg-white rounded-2xl border border-[#E3EAF6] p-6 shadow-xs space-y-4 max-w-[740px]"
          >
            <div>
              <h2 className="text-lg font-extrabold text-[#111111]">
                Business Contact &amp; Social Links
              </h2>
              <p className="text-xs text-[#5B6470] mt-0.5">
                Current configured numbers and social links for FB Tour &amp;
                Travels.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#111111] mb-1">
                  Call Button Number
                </label>
                <input
                  type="text"
                  value={settings.callPhone}
                  onChange={(e) =>
                    setSettings({ ...settings, callPhone: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#111111] mb-1">
                  WhatsApp Button Number
                </label>
                <input
                  type="text"
                  value={settings.whatsappPhone}
                  onChange={(e) =>
                    setSettings({ ...settings, whatsappPhone: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#111111] mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) =>
                    setSettings({ ...settings, email: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#111111] mb-1">
                  Office Address
                </label>
                <input
                  type="text"
                  value={settings.address}
                  onChange={(e) =>
                    setSettings({ ...settings, address: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#111111] mb-1">
                  Instagram Link
                </label>
                <input
                  type="url"
                  value={settings.instagram}
                  onChange={(e) =>
                    setSettings({ ...settings, instagram: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#111111] mb-1">
                  Facebook Link
                </label>
                <input
                  type="url"
                  value={settings.facebook}
                  onChange={(e) =>
                    setSettings({ ...settings, facebook: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#1E40C8] text-white font-bold text-xs cursor-pointer"
              >
                Save Notes Locally
              </button>
              <button
                type="button"
                onClick={() => {
                  resetSiteSettings();
                  setSettings(getSiteSettings());
                  showToast("Settings reset to defaults.");
                }}
                className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-[#111111] cursor-pointer"
              >
                Reset Defaults
              </button>
            </div>
          </form>
        )}
      </div>

      {/* ADD / EDIT PACKAGE MODAL */}
      {editorOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            onClick={() => setEditorOpen(false)}
          />
          <div className="relative z-10 w-full max-w-[600px] max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-[#E3EAF6]">
            <div className="sticky top-0 bg-gradient-to-r from-[#14287F] to-[#1E40C8] px-5 py-4 text-white flex items-center justify-between">
              <h2 className="text-base font-extrabold">
                {editingId ? "Edit Tour Package" : "Add New Tour Package"}
              </h2>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSavePackage} className="p-5 space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-[#111111] mb-1">
                  Package Title *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Kashmir Family Special Package"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">
                    Destination
                  </label>
                  <select
                    value={form.destination}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        destination: e.target.value as TourPackage["destination"],
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                  >
                    <option value="Kashmir">Kashmir</option>
                    <option value="Leh Ladakh">Leh Ladakh</option>
                    <option value="Manali">Manali</option>
                    <option value="Vaishno Devi">Vaishno Devi</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    placeholder="Honeymoon / Group"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">
                    Short Duration
                  </label>
                  <input
                    type="text"
                    value={form.duration}
                    onChange={(e) =>
                      setForm({ ...form, duration: e.target.value })
                    }
                    placeholder="5D/4N"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">
                    Duration Label
                  </label>
                  <input
                    type="text"
                    value={form.durationLong}
                    onChange={(e) =>
                      setForm({ ...form, durationLong: e.target.value })
                    }
                    placeholder="5 Days & 4 Nights"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">
                    Price (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">
                    Old Price (₹ optional)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.oldPrice}
                    onChange={(e) =>
                      setForm({ ...form, oldPrice: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">
                    Photo Preset
                  </label>
                  <select
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                  >
                    {IMAGE_PRESETS.map((preset) => (
                      <option key={preset.value} value={preset.value}>
                        {preset.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">
                    Route Summary
                  </label>
                  <input
                    type="text"
                    value={form.routeSummary}
                    onChange={(e) =>
                      setForm({ ...form, routeSummary: e.target.value })
                    }
                    placeholder="2D Srinagar • 1D Gulmarg"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#111111] mb-1">
                  Highlights (one per line)
                </label>
                <textarea
                  rows={3}
                  value={form.highlightsText}
                  onChange={(e) =>
                    setForm({ ...form, highlightsText: e.target.value })
                  }
                  placeholder="Day 1: Arrival & sightseeing..."
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-bold text-[#111111] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#1E40C8] text-white text-xs font-bold cursor-pointer"
                >
                  {editingId ? "Update Package" : "Save Package"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
