"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  Send,
  ArrowUpRight,
  Compass,
  Building2,
  MessageSquare,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { BRAND_INFO, SERVICES_DATA } from "@/data/siteData";

type FormTab = "general" | "business" | "survey";

const OFFICIAL_EMAIL = "info@earthlinkbroadband.com.pk";

export default function ContactInteractive() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<FormTab>("business");

  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedService, setSelectedService] = useState(
    SERVICES_DATA[1].title
  );
  const [bandwidthTier, setBandwidthTier] = useState(
    "100 Mbps – 1 Gbps (1:1 Symmetrical DIA)"
  );
  const [corridorZone, setCorridorZone] = useState(
    BRAND_INFO.contactDetails.coverageCorridors[0]
  );
  const [siteAddress, setSiteAddress] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);

  useEffect(() => {
    const svc = searchParams.get("service");
    if (svc) {
      setSelectedService(svc);
      setActiveTab("business");
    }
    if (
      typeof window !== "undefined" &&
      window.location.hash === "#site-survey"
    ) {
      setActiveTab("survey");
    }
  }, [searchParams]);

  const handleTabChange = (tab: FormTab) => {
    setActiveTab(tab);
    setErrors({});
    setPreparedMailto(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!fullName.trim()) nextErrors.fullName = "Required";
    if (activeTab !== "general" && !companyName.trim())
      nextErrors.companyName = "Required";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      nextErrors.email = "Valid email required";
    if (!phone.trim()) nextErrors.phone = "Required";
    if (activeTab === "survey" && !siteAddress.trim())
      nextErrors.siteAddress = "Site address required";
    if (!message.trim()) nextErrors.message = "Required";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setPreparedMailto(null);
      return;
    }

    const modeLabel =
      activeTab === "survey"
        ? "Optical Site Survey"
        : activeTab === "business"
        ? "Enterprise Connectivity Inquiry"
        : "General Inquiry";

    const subject = encodeURIComponent(
      `[${BRAND_INFO.companyName} - ${modeLabel}] ${companyName || fullName}`
    );

    const bodyLines = [
      `${BRAND_INFO.companyName} — ${modeLabel}`,
      `Name: ${fullName}`,
      `Organization: ${companyName || "N/A"}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      activeTab !== "general" ? `Solution: ${selectedService}` : "",
      activeTab !== "general" ? `Bandwidth: ${bandwidthTier}` : "",
      activeTab === "survey" ? `Corridor: ${corridorZone}` : "",
      activeTab === "survey" ? `Site Address: ${siteAddress}` : "",
      `Details: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    setPreparedMailto(
      `mailto:${OFFICIAL_EMAIL}?subject=${subject}&body=${encodeURIComponent(
        bodyLines
      )}`
    );
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/75 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 font-medium focus:outline-none focus:bg-white focus:border-[#008FFF] focus:ring-2 focus:ring-[#008FFF]/15 transition-all";

  return (
    <div
      id="inquiry-form"
      className="scroll-mt-28 flex-1 flex flex-col justify-between bg-white p-7 sm:p-9 lg:p-10"
    >
      <div>
        {/* Clean Top Header + Segmented Mode Switcher */}
        <div
          id="site-survey"
          className="scroll-mt-28 pb-6 mb-6 border-b border-slate-100 space-y-4"
        >
          <div className="space-y-1">
            <span className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-mono font-extrabold uppercase tracking-[0.18em] text-[#0284C7]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#008FFF]" />
              Enterprise Inquiry Portal
            </span>
            <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-slate-900 leading-snug">
              Start Your Optical Project
            </h2>
          </div>

          {/* Sleek Light-Surface Segmented Tab Bar */}
          <div
            className="inline-flex flex-wrap gap-2 p-1.5 rounded-2xl bg-[#F0F7FF] border border-sky-100"
            role="tablist"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "business"}
              onClick={() => handleTabChange("business")}
              style={activeTab === "business" ? { color: "#FFFFFF" } : undefined}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === "business"
                  ? "bg-gradient-to-r from-[#008FFF] to-[#0284C7] shadow-[0_6px_16px_rgba(0,143,255,0.3)]"
                  : "text-slate-700 hover:text-[#008FFF] hover:bg-white"
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Business Inquiry</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "survey"}
              onClick={() => handleTabChange("survey")}
              style={activeTab === "survey" ? { color: "#FFFFFF" } : undefined}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === "survey"
                  ? "bg-gradient-to-r from-[#008FFF] to-[#0284C7] shadow-[0_6px_16px_rgba(0,143,255,0.3)]"
                  : "text-slate-700 hover:text-[#008FFF] hover:bg-white"
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Site Survey</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "general"}
              onClick={() => handleTabChange("general")}
              style={activeTab === "general" ? { color: "#FFFFFF" } : undefined}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === "general"
                  ? "bg-gradient-to-r from-[#008FFF] to-[#0284C7] shadow-[0_6px_16px_rgba(0,143,255,0.3)]"
                  : "text-slate-700 hover:text-[#008FFF] hover:bg-white"
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>General</span>
            </button>
          </div>
        </div>

        {/* Clean 2-Column Form Body */}
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name *"
                className={inputClass}
              />
              {errors.fullName && (
                <p className="text-xs text-rose-500 mt-1 font-medium">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder={
                  activeTab !== "general"
                    ? "Company Name *"
                    : "Company (Optional)"
                }
                className={inputClass}
              />
              {errors.companyName && (
                <p className="text-xs text-rose-500 mt-1 font-medium">
                  {errors.companyName}
                </p>
              )}
            </div>

            <div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Official Email *"
                className={inputClass}
              />
              {errors.email && (
                <p className="text-xs text-rose-500 mt-1 font-medium">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number *"
                className={inputClass}
              />
              {errors.phone && (
                <p className="text-xs text-rose-500 mt-1 font-medium">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          {activeTab !== "general" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <select
                aria-label="Required Solution"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className={inputClass}
              >
                {SERVICES_DATA.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>

              <select
                aria-label="Target Capacity"
                value={bandwidthTier}
                onChange={(e) => setBandwidthTier(e.target.value)}
                className={inputClass}
              >
                <option value="50 Mbps – 100 Mbps (Corporate Fiber)">
                  50 Mbps – 100 Mbps (Corporate Fiber)
                </option>
                <option value="100 Mbps – 1 Gbps (1:1 Symmetrical DIA)">
                  100 Mbps – 1 Gbps (1:1 Symmetrical DIA)
                </option>
                <option value="1 Gbps – 10 Gbps (Metro Ring / P2P Wave)">
                  1 Gbps – 10 Gbps (Metro Ring / P2P Wave)
                </option>
                <option value="10 Gbps – 100 Gbps (DWDM Core Wavelength)">
                  10 Gbps – 100 Gbps (DWDM Core Wavelength)
                </option>
              </select>
            </div>
          )}

          {activeTab === "survey" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <select
                aria-label="Metropolitan Corridor"
                value={corridorZone}
                onChange={(e) => setCorridorZone(e.target.value)}
                className={inputClass}
              >
                {BRAND_INFO.contactDetails.coverageCorridors.map((zone) => (
                  <option key={zone} value={zone}>
                    {zone}
                  </option>
                ))}
              </select>

              <div>
                <input
                  type="text"
                  value={siteAddress}
                  onChange={(e) => setSiteAddress(e.target.value)}
                  placeholder="Building / Plot Address *"
                  className={inputClass}
                />
                {errors.siteAddress && (
                  <p className="text-xs text-rose-500 mt-1 font-medium">
                    {errors.siteAddress}
                  </p>
                )}
              </div>
            </div>
          )}

          <div>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Technical requirements, branch locations, or survey notes *"
              className={inputClass}
            />
            {errors.message && (
              <p className="text-xs text-rose-500 mt-1 font-medium">
                {errors.message}
              </p>
            )}
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                style={{ color: "#FFFFFF" }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#008FFF] via-[#0FA4E8] to-[#0284C7] hover:from-[#0284C7] hover:to-[#0A192F] font-extrabold text-xs sm:text-sm shadow-[0_10px_26px_rgba(0,143,255,0.34)] hover:-translate-y-0.5 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Submit Request</span>
              </button>

              {preparedMailto && (
                <a
                  href={preparedMailto}
                  style={{ color: "#FFFFFF" }}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#0B1F3A] hover:bg-[#008FFF] text-xs sm:text-sm font-bold transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send to {OFFICIAL_EMAIL}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-500">
              <ShieldCheck className="w-4 h-4 text-[#008FFF] shrink-0" />
              <span>Direct response from EARTHLINK OSP &amp; Enterprise Desk</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
