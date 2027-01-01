"use client";

import React, { useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import {
  Send,
  ArrowUpRight,
  Building2,
  MessageSquare,
  Mail,
  ShieldCheck,
  User,
  Phone,
  Layers,
  Gauge,
  Briefcase,
  MapPin,
  Search,
  ChevronDown,
  Check,
  X,
} from "lucide-react";
import { BRAND_INFO, SERVICES_DATA } from "@/data/siteData";

type FormTab = "business" | "sales" | "general";

const OFFICIAL_EMAIL = "info@earthlinkbroadband.com.pk";
const SALES_EMAIL = "sales@earthlinkbroadband.com.pk";

const BANDWIDTH_TIERS = [
  {
    short: "50–100 Mbps",
    sub: "Corporate Fiber",
    value: "50 Mbps – 100 Mbps (Corporate Fiber)",
  },
  {
    short: "100M–1 Gbps",
    sub: "1:1 Symmetrical DIA",
    value: "100 Mbps – 1 Gbps (1:1 Symmetrical DIA)",
  },
  {
    short: "1–10 Gbps",
    sub: "Metro Ring / P2P",
    value: "1 Gbps – 10 Gbps (Metro Ring / P2P Wave)",
  },
  {
    short: "10–100 Gbps",
    sub: "DWDM Wavelength",
    value: "10 Gbps – 100 Gbps (DWDM Core Wavelength)",
  },
] as const;

const PAKISTAN_CITIES: string[] = [
  "Abbottabad",
  "Ahmadpur East",
  "Arifwala",
  "Astore",
  "Attock",
  "Badin",
  "Bagh",
  "Bahawalnagar",
  "Bahawalpur",
  "Bannu",
  "Batkhela",
  "Bhakkar",
  "Bhalwal",
  "Bhimber",
  "Burewala",
  "Chakwal",
  "Chaman",
  "Charsadda",
  "Chilas",
  "Chiniot",
  "Chishtian",
  "Chitral",
  "Dadu",
  "Daska",
  "Dera Allah Yar",
  "Dera Ghazi Khan",
  "Dera Ismail Khan",
  "Dera Murad Jamali",
  "Faisalabad",
  "Gahkuch",
  "Ghotki",
  "Gilgit",
  "Gojra",
  "Gujar Khan",
  "Gujranwala",
  "Gujrat",
  "Gwadar",
  "Hafizabad",
  "Hangu",
  "Haripur",
  "Haroonabad",
  "Hasilpur",
  "Hub",
  "Hunza",
  "Hyderabad",
  "Islamabad",
  "Jacobabad",
  "Jalalpur Jattan",
  "Jamshoro",
  "Jaranwala",
  "Jhang",
  "Jhelum",
  "Kala Shah Kaku",
  "Kalat",
  "Kamalia",
  "Kamber Shahdadkot",
  "Kamoke",
  "Kandhkot",
  "Karachi",
  "Karak",
  "Kasur",
  "Khairpur",
  "Khanewal",
  "Khanpur",
  "Kharan",
  "Kharian",
  "Khushab",
  "Khuzdar",
  "Kohat",
  "Kot Addu",
  "Kotli",
  "Kotri",
  "Lahore",
  "Lakki Marwat",
  "Lalamusa",
  "Larkana",
  "Layyah",
  "Lodhran",
  "Loralai",
  "Lower Dir",
  "Malakand",
  "Mandi Bahauddin",
  "Mansehra",
  "Mardan",
  "Mastung",
  "Matiari",
  "Mian Channu",
  "Mianwali",
  "Mingora",
  "Mirpur",
  "Mirpur Khas",
  "Moro",
  "Multan",
  "Muridke",
  "Murree",
  "Muzaffarabad",
  "Muzaffargarh",
  "Nankana Sahib",
  "Narowal",
  "Naushahro Feroze",
  "Nawabshah",
  "Nowshera",
  "Nushki",
  "Okara",
  "Pakpattan",
  "Panjgur",
  "Pasni",
  "Pattoki",
  "Peshawar",
  "Pishin",
  "Quetta",
  "Rahim Yar Khan",
  "Rajanpur",
  "Rawalakot",
  "Rawalpindi",
  "Sadiqabad",
  "Sahiwal",
  "Sanghar",
  "Sargodha",
  "Shahdadpur",
  "Shakargarh",
  "Sheikhupura",
  "Shikarpur",
  "Sialkot",
  "Sibi",
  "Sillanwali",
  "Skardu",
  "Sujawal",
  "Sukkur",
  "Swabi",
  "Swat",
  "Talagang",
  "Tando Adam",
  "Tando Allahyar",
  "Tando Muhammad Khan",
  "Tank",
  "Taxila",
  "Thatta",
  "Toba Tek Singh",
  "Turbat",
  "Umerkot",
  "Upper Dir",
  "Usta Muhammad",
  "Vehari",
  "Wah Cantt",
  "Wazirabad",
  "Zhob",
  "Ziarat",
].sort((a, b) => a.localeCompare(b));

export default function ContactInteractive() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<FormTab>("business");

  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [citySearch, setCitySearch] = useState("");
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const cityDropdownRef = useRef<HTMLDivElement>(null);
  const [selectedService, setSelectedService] = useState(
    SERVICES_DATA[1].title
  );
  const [bandwidthTier, setBandwidthTier] = useState<string>(
    BANDWIDTH_TIERS[1].value
  );
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [sendState, setSendState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [honeypot, setHoneypot] = useState("");

  const filteredCities = PAKISTAN_CITIES.filter((city) =>
    city.toLowerCase().includes(citySearch.trim().toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        cityDropdownRef.current &&
        !cityDropdownRef.current.contains(e.target as Node)
      ) {
        setCityDropdownOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCityDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    const svc = searchParams.get("service");
    if (svc) {
      setSelectedService(svc);
      setActiveTab("business");
    }
  }, [searchParams]);

  const handleTabChange = (tab: FormTab) => {
    setActiveTab(tab);
    setErrors({});
    setPreparedMailto(null);
    setSendState("idle");
  };

  const targetEmail = activeTab === "sales" ? SALES_EMAIL : OFFICIAL_EMAIL;
  const isEnterpriseMode = activeTab === "business" || activeTab === "sales";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sendState === "sending") return;
    const nextErrors: Record<string, string> = {};

    if (!fullName.trim()) nextErrors.fullName = "Please enter your full name";
    if (isEnterpriseMode && !companyName.trim())
      nextErrors.companyName = "Please enter your company name";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      nextErrors.email = "Please enter a valid email address";
    if (!phone.trim()) nextErrors.phone = "Please enter your phone number";
    if (!selectedCity) nextErrors.selectedCity = "Please select your city";
    if (!message.trim()) nextErrors.message = "Please share brief details";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setPreparedMailto(null);
      return;
    }

    const modeLabel =
      activeTab === "sales"
        ? "Sales Inquiry"
        : activeTab === "business"
        ? "Enterprise Connectivity Inquiry"
        : "General Inquiry";

    const subject = encodeURIComponent(
      `[${BRAND_INFO.companyName} - ${modeLabel}] ${companyName || fullName} (${selectedCity})`
    );

    const bodyLines = [
      `${BRAND_INFO.companyName} — ${modeLabel}`,
      `Name: ${fullName}`,
      `Organization: ${companyName || "N/A"}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `City: ${selectedCity}`,
      isEnterpriseMode ? `Solution: ${selectedService}` : "",
      isEnterpriseMode ? `Target Capacity: ${bandwidthTier}` : "",
      `Details: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    const mailtoUrl = `mailto:${targetEmail}?subject=${subject}&body=${encodeURIComponent(
      bodyLines
    )}`;

    // Send through the website's own handler (/api/contact -> company mail server).
    // If that fails, offer the old mailto button as a fallback instead of losing the enquiry.
    setPreparedMailto(null);
    setSendState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tab: activeTab,
          fullName,
          companyName,
          email,
          phone,
          city: selectedCity,
          service: isEnterpriseMode ? selectedService : "",
          bandwidth: isEnterpriseMode ? bandwidthTier : "",
          message,
          website: honeypot,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || `HTTP ${res.status}`);
      setSendState("sent");
      setFullName("");
      setCompanyName("");
      setEmail("");
      setPhone("");
      setSelectedCity("");
      setMessage("");
    } catch {
      setSendState("failed");
      setPreparedMailto(mailtoUrl);
    }
  };

  const inputBase =
    "w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200/90 bg-[#F8FBFF] text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 font-medium focus:outline-none focus:bg-white focus:border-[#008FFF] focus:ring-4 focus:ring-[#008FFF]/12 transition-all";

  return (
    <div
      id="inquiry-form"
      className="scroll-mt-28 flex-1 flex flex-col justify-between bg-white p-7 sm:p-9 lg:p-10"
    >
      <div className="space-y-6">
        {/* Sleek Top Header + 2-Mode Dual Switcher (Site Survey Removed) */}
        <div
          id="site-survey"
          className="scroll-mt-28 space-y-5 pb-6 border-b border-slate-100"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#008FFF]/10 border border-[#008FFF]/25 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#0284C7]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#008FFF]" />
                Enterprise Inquiry Portal
              </span>
              <h2 className="text-2xl sm:text-[30px] font-extrabold tracking-normal text-slate-900 leading-[1.24]">
                Start Your{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#008FFF] via-[#0FA4E8] to-[#06B6D4]">
                  Optical Project
                </span>
              </h2>
            </div>
          </div>

          {/* Unique 3-Column Tactile Mode Switcher (Business, Sales, General) */}
          <div
            className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
            role="tablist"
            aria-label="Inquiry Type"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "business"}
              onClick={() => handleTabChange("business")}
              className={`group relative flex items-center gap-3 p-3 rounded-2xl border text-left transition-all duration-300 ${
                activeTab === "business"
                  ? "bg-gradient-to-r from-[#008FFF] via-[#0FA4E8] to-[#0284C7] border-transparent shadow-[0_12px_28px_rgba(0,143,255,0.3)]"
                  : "bg-[#F8FBFF] hover:bg-white border-sky-100 hover:border-[#008FFF]/50"
              }`}
            >
              <span
                style={activeTab === "business" ? { color: "#FFFFFF" } : undefined}
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                  activeTab === "business"
                    ? "bg-white/20 border border-white/25"
                    : "bg-[#008FFF]/10 text-[#008FFF]"
                }`}
              >
                <Building2 className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <span
                  style={activeTab === "business" ? { color: "#FFFFFF" } : undefined}
                  className={`block text-xs font-extrabold leading-tight ${
                    activeTab === "business" ? "" : "text-slate-900"
                  }`}
                >
                  Business Inquiry
                </span>
                <span
                  style={activeTab === "business" ? { color: "#E0F2FE" } : undefined}
                  className={`block text-[10px] font-medium truncate mt-0.5 ${
                    activeTab === "business" ? "" : "text-slate-500"
                  }`}
                >
                  DIA, MPLS &amp; Fiber
                </span>
              </div>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "sales"}
              onClick={() => handleTabChange("sales")}
              className={`group relative flex items-center gap-3 p-3 rounded-2xl border text-left transition-all duration-300 ${
                activeTab === "sales"
                  ? "bg-gradient-to-r from-[#008FFF] via-[#0FA4E8] to-[#0284C7] border-transparent shadow-[0_12px_28px_rgba(0,143,255,0.3)]"
                  : "bg-[#F8FBFF] hover:bg-white border-sky-100 hover:border-[#008FFF]/50"
              }`}
            >
              <span
                style={activeTab === "sales" ? { color: "#FFFFFF" } : undefined}
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                  activeTab === "sales"
                    ? "bg-white/20 border border-white/25"
                    : "bg-[#008FFF]/10 text-[#008FFF]"
                }`}
              >
                <Briefcase className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <span
                  style={activeTab === "sales" ? { color: "#FFFFFF" } : undefined}
                  className={`block text-xs font-extrabold leading-tight ${
                    activeTab === "sales" ? "" : "text-slate-900"
                  }`}
                >
                  Sales Inquiry
                </span>
                <span
                  style={activeTab === "sales" ? { color: "#E0F2FE" } : undefined}
                  className={`block text-[10px] font-medium truncate mt-0.5 ${
                    activeTab === "sales" ? "" : "text-slate-500"
                  }`}
                >
                  Quotes &amp; Packages
                </span>
              </div>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "general"}
              onClick={() => handleTabChange("general")}
              className={`group relative flex items-center gap-3 p-3 rounded-2xl border text-left transition-all duration-300 ${
                activeTab === "general"
                  ? "bg-gradient-to-r from-[#008FFF] via-[#0FA4E8] to-[#0284C7] border-transparent shadow-[0_12px_28px_rgba(0,143,255,0.3)]"
                  : "bg-[#F8FBFF] hover:bg-white border-sky-100 hover:border-[#008FFF]/50"
              }`}
            >
              <span
                style={activeTab === "general" ? { color: "#FFFFFF" } : undefined}
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                  activeTab === "general"
                    ? "bg-white/20 border border-white/25"
                    : "bg-[#008FFF]/10 text-[#008FFF]"
                }`}
              >
                <MessageSquare className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <span
                  style={activeTab === "general" ? { color: "#FFFFFF" } : undefined}
                  className={`block text-xs font-extrabold leading-tight ${
                    activeTab === "general" ? "" : "text-slate-900"
                  }`}
                >
                  General Inquiry
                </span>
                <span
                  style={activeTab === "general" ? { color: "#E0F2FE" } : undefined}
                  className={`block text-[10px] font-medium truncate mt-0.5 ${
                    activeTab === "general" ? "" : "text-slate-500"
                  }`}
                >
                  Support &amp; Billing
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Labeled Icon-Prefixed Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Honeypot: hidden from people and screen readers; bots that fill it are dropped server-side */}
          <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
            <label>
              Website
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </label>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
                Full Name *
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#008FFF]" />
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className={inputBase}
                />
              </div>
              {errors.fullName && (
                <p className="text-[11px] text-rose-500 font-medium">
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Company Name */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
                {isEnterpriseMode
                  ? "Company / Organization *"
                  : "Company (Optional)"}
              </label>
              <div className="relative">
                <Building2 className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#008FFF]" />
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Your organization name"
                  className={inputBase}
                />
              </div>
              {errors.companyName && (
                <p className="text-[11px] text-rose-500 font-medium">
                  {errors.companyName}
                </p>
              )}
            </div>

            {/* Official Email */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
                Official Email *
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#008FFF]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className={inputBase}
                />
              </div>
              {errors.email && (
                <p className="text-[11px] text-rose-500 font-medium">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Phone Number */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
                Phone Number *
              </label>
              <div className="relative">
                <Phone className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#008FFF]" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+92 300 0000000"
                  className={inputBase}
                />
              </div>
              {errors.phone && (
                <p className="text-[11px] text-rose-500 font-medium">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          {/* Searchable A-Z City Dropdown (All Pakistan Cities — Visible Across Business, Sales & General Inquiries) */}
          <div className="space-y-1.5" ref={cityDropdownRef}>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
              City (Pakistan) *
            </label>
            <div className="relative">
              <button
                type="button"
                aria-expanded={cityDropdownOpen}
                aria-haspopup="listbox"
                onClick={() => setCityDropdownOpen((prev) => !prev)}
                className="w-full pl-11 pr-10 py-3 rounded-xl border border-slate-200/90 bg-[#F8FBFF] hover:bg-white text-left text-xs sm:text-sm font-medium focus:outline-none focus:bg-white focus:border-[#008FFF] focus:ring-4 focus:ring-[#008FFF]/12 transition-all flex items-center justify-between"
              >
                <MapPin className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#008FFF]" />
                <span
                  className={
                    selectedCity ? "text-slate-900 font-semibold" : "text-slate-400"
                  }
                >
                  {selectedCity || "Search or select your city in Pakistan..."}
                </span>
                <ChevronDown
                  className={`pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 transition-transform duration-200 ${
                    cityDropdownOpen ? "rotate-180 text-[#008FFF]" : ""
                  }`}
                />
              </button>

              {cityDropdownOpen && (
                <div className="absolute left-0 right-0 top-full mt-2 z-50 rounded-xl bg-white border border-sky-200 shadow-[0_18px_45px_rgba(15,23,42,0.14)] overflow-hidden">
                  {/* Search Input Box */}
                  <div className="p-2.5 border-b border-slate-100 bg-[#F8FBFF]">
                    <div className="relative">
                      <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#008FFF]" />
                      <input
                        type="text"
                        autoFocus
                        value={citySearch}
                        onChange={(e) => setCitySearch(e.target.value)}
                        placeholder="Type city name to search (e.g. Lahore, Karachi)..."
                        className="w-full pl-9 pr-8 py-2 rounded-lg border border-sky-200 bg-white text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 font-medium focus:outline-none focus:border-[#008FFF]"
                      />
                      {citySearch && (
                        <button
                          type="button"
                          aria-label="Clear search"
                          onClick={() => setCitySearch("")}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Clean A-Z Line-Wise Scrollable City List */}
                  <ul
                    role="listbox"
                    className="max-h-60 overflow-y-auto divide-y divide-slate-50 py-1"
                  >
                    {filteredCities.length > 0 ? (
                      filteredCities.map((city) => {
                        const isSelected = selectedCity === city;
                        return (
                          <li key={city}>
                            <button
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => {
                                setSelectedCity(city);
                                setCitySearch("");
                                setCityDropdownOpen(false);
                                setErrors((prev) => {
                                  const next = { ...prev };
                                  delete next.selectedCity;
                                  return next;
                                });
                              }}
                              className={`w-full px-4 py-2.5 text-left text-xs sm:text-sm flex items-center justify-between transition-colors ${
                                isSelected
                                  ? "bg-[#F0F9FF] text-[#008FFF] font-bold"
                                  : "text-slate-700 hover:bg-[#F8FBFF] hover:text-[#008FFF] font-medium"
                              }`}
                            >
                              <span className="flex items-center gap-2.5">
                                <MapPin
                                  className={`w-3.5 h-3.5 shrink-0 ${
                                    isSelected ? "text-[#008FFF]" : "text-slate-300"
                                  }`}
                                />
                                <span>{city}</span>
                              </span>
                              {isSelected && (
                                <Check className="w-4 h-4 text-[#008FFF] shrink-0" />
                              )}
                            </button>
                          </li>
                        );
                      })
                    ) : (
                      <li className="px-4 py-4 text-center text-xs text-slate-400 font-medium">
                        No matching city found for &ldquo;{citySearch}&rdquo;
                      </li>
                    )}
                  </ul>
                </div>
              )}
            </div>
            {errors.selectedCity && (
              <p className="text-[11px] text-rose-500 font-medium">
                {errors.selectedCity}
              </p>
            )}
          </div>

          {isEnterpriseMode && (
            <div className="space-y-4">
              {/* Solution Dropdown */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  Required Enterprise Solution
                </label>
                <div className="relative">
                  <Layers className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#008FFF]" />
                  <select
                    aria-label="Required Solution"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className={inputBase}
                  >
                    {SERVICES_DATA.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Interactive Optical Bandwidth Tier Selector Chips */}
              <div className="space-y-2">
                <label className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  <Gauge className="w-3.5 h-3.5 text-[#008FFF]" />
                  <span>Target Optical Bandwidth</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {BANDWIDTH_TIERS.map((tier) => {
                    const selected = bandwidthTier === tier.value;
                    return (
                      <button
                        key={tier.value}
                        type="button"
                        onClick={() => setBandwidthTier(tier.value)}
                        className={`p-3 rounded-xl border text-left transition-all duration-200 ${
                          selected
                            ? "bg-gradient-to-br from-[#008FFF] to-[#0284C7] border-transparent shadow-[0_8px_20px_rgba(0,143,255,0.3)] -translate-y-0.5"
                            : "bg-[#F8FBFF] hover:bg-white border-sky-100 hover:border-[#008FFF]/60"
                        }`}
                      >
                        <span
                          style={selected ? { color: "#FFFFFF" } : undefined}
                          className={`block text-xs font-extrabold leading-tight ${
                            selected ? "" : "text-slate-900"
                          }`}
                        >
                          {tier.short}
                        </span>
                        <span
                          style={selected ? { color: "#E0F2FE" } : undefined}
                          className={`block text-[10px] font-medium mt-0.5 truncate ${
                            selected ? "" : "text-slate-500"
                          }`}
                        >
                          {tier.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Project / Inquiry Details */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
              Project Details &amp; Location *
            </label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your office location, branch count, or connectivity requirements..."
              className="w-full px-4 py-3 rounded-xl border border-slate-200/90 bg-[#F8FBFF] text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 font-medium focus:outline-none focus:bg-white focus:border-[#008FFF] focus:ring-4 focus:ring-[#008FFF]/12 transition-all"
            />
            {errors.message && (
              <p className="text-[11px] text-rose-500 font-medium">
                {errors.message}
              </p>
            )}
          </div>

          {/* Action Row */}
          <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={sendState === "sending"}
                style={{ color: "#FFFFFF" }}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#008FFF] via-[#0FA4E8] to-[#06B6D4] hover:from-[#0284C7] hover:to-[#0A192F] font-extrabold text-xs sm:text-sm tracking-wide shadow-[0_12px_28px_rgba(0,143,255,0.35)] hover:shadow-[0_16px_34px_rgba(0,143,255,0.45)] hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-wait disabled:hover:translate-y-0"
              >
                <Send className="w-4 h-4" />
                <span>{sendState === "sending" ? "Sending…" : "Submit Request"}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              {preparedMailto && (
                <a
                  href={preparedMailto}
                  style={{ color: "#FFFFFF" }}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#0B1F3A] hover:bg-[#008FFF] text-xs sm:text-sm font-bold transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Open Email to {targetEmail}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>

            {sendState === "sent" && (
              <p role="status" className="w-full flex items-center gap-2 text-xs sm:text-sm font-semibold text-emerald-600">
                <Check className="w-4 h-4 shrink-0" />
                <span>Thank you. Your request has been sent and our team will contact you shortly.</span>
              </p>
            )}
            {sendState === "failed" && (
              <p role="alert" className="w-full text-xs sm:text-sm font-semibold text-rose-500">
                We could not send your request just now. Please use the email button above, or call us.
              </p>
            )}

            <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500">
              <ShieldCheck className="w-4 h-4 text-[#008FFF] shrink-0" />
              <span>
                {activeTab === "sales"
                  ? `Direct Sales Desk · ${SALES_EMAIL}`
                  : "Direct EARTHLINK Enterprise Desk"}
              </span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
