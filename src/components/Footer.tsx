"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
} from "lucide-react";
import { BRAND_INFO, SERVICES_DATA } from "@/data/siteData";

const OFFICIAL_EMAIL = "info@earthlinkbroadband.com.pk";

export default function Footer() {
  const [emailInput, setEmailInput] = useState("");

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    window.location.href = `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(
      `[${BRAND_INFO.companyName}] Enterprise Connectivity Subscription`
    )}&body=${encodeURIComponent(
      `Please subscribe ${emailInput} to EARTHLINK BROADBAND enterprise network updates and SLA advisories.`
    )}`;
  };

  return (
    <footer className="relative bg-gradient-to-b from-[#F4F9FF] via-[#EAF4FF] to-[#E2F0FF] pt-10 pb-8 px-3 sm:px-6 lg:px-10 overflow-hidden">
      {/* Subtle Light-Theme Ambient Sky Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[460px] h-[220px] rounded-full bg-[#008FFF]/10 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 w-[420px] h-[220px] rounded-full bg-[#06B6D4]/12 blur-[100px]"
      />

      {/* Floating Rounded White Architectural Master Card */}
      <div className="relative z-10 max-w-7xl mx-auto rounded-[32px] bg-white border border-sky-200/80 shadow-[0_24px_70px_rgba(2,132,199,0.11)] overflow-hidden">
        {/* Top Vibrant Optical Accent Line */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#008FFF] via-[#0FA4E8] to-[#06B6D4]" />

        {/* TOP BAR: Logo + Live Status + Quick Contact Pills + Socials */}
        <div className="px-6 sm:px-9 lg:px-12 py-7 border-b border-sky-100 flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-gradient-to-r from-white via-[#F9FCFF] to-[#F2F9FF]">
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/" className="inline-block group shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-color.png"
                className="h-14 sm:h-16 lg:h-[72px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                alt="EARTHLINK BROADBAND (PVT.) LTD. Logo"
              />
            </Link>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200/80">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-[11px] font-bold text-emerald-700 tracking-wide">
                100G Optical Core · Operational
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:${BRAND_INFO.contactDetails.helplinePhone.replace(
                /\s+/g,
                ""
              )}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F4F9FF] hover:bg-[#008FFF] border border-sky-200/80 hover:border-[#008FFF] text-slate-800 hover:text-white text-xs font-mono font-bold transition-all shadow-xs"
            >
              <Phone className="w-3.5 h-3.5 text-[#008FFF] group-hover:text-white shrink-0" />
              <span>{BRAND_INFO.contactDetails.helplinePhone}</span>
            </a>

            <a
              href={`mailto:${OFFICIAL_EMAIL}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F4F9FF] hover:bg-[#008FFF] border border-sky-200/80 hover:border-[#008FFF] text-[#0284C7] hover:text-white text-xs font-mono font-bold transition-all shadow-xs max-w-full break-all"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span>{OFFICIAL_EMAIL}</span>
            </a>

            {/* Compact Social Icons */}
            <div className="flex items-center gap-2 pl-1">
              <a
                href="https://www.linkedin.com/company/earthlink-broadband/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="EARTHLINK BROADBAND on Facebook"
                className="w-9 h-9 rounded-full bg-[#F0F7FF] border border-sky-200 hover:bg-[#1877F2] hover:border-[#1877F2] text-[#1877F2] hover:text-white flex items-center justify-center hover:-translate-y-0.5 transition-all"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.326 24h11.495v-9.294H9.691v-3.622h3.13V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.597 1.323-1.326V1.326C24 .597 23.403 0 22.675 0z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/earthlink-broadband/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="EARTHLINK BROADBAND on LinkedIn"
                className="w-9 h-9 rounded-full bg-[#F0F7FF] border border-sky-200 hover:bg-[#0A66C2] hover:border-[#0A66C2] text-[#0A66C2] hover:text-white flex items-center justify-center hover:-translate-y-0.5 transition-all"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/earthlink-broadband/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="EARTHLINK BROADBAND on Instagram"
                className="w-9 h-9 rounded-full bg-[#F0F7FF] border border-sky-200 hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:border-transparent text-[#DD2A7B] hover:text-white flex items-center justify-center hover:-translate-y-0.5 transition-all"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/earthlink-broadband/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="EARTHLINK BROADBAND on X"
                className="w-9 h-9 rounded-full bg-[#F0F7FF] border border-sky-200 hover:bg-slate-900 hover:border-slate-900 text-slate-800 hover:text-white flex items-center justify-center hover:-translate-y-0.5 transition-all"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* MIDDLE BODY: Bio/HQ + Company + 2-Column All 9 Core Services + Light Sky Newsletter Box */}
        <div className="px-6 sm:px-9 lg:px-12 py-10 grid grid-cols-1 md:grid-cols-12 gap-9 lg:gap-8">
          {/* Col 1: About Bio & Head Office Card */}
          <div className="md:col-span-6 lg:col-span-3 space-y-4">
            <h3 className="text-xs font-mono font-extrabold uppercase tracking-[0.16em] text-slate-900 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-8 after:h-0.5 after:bg-[#008FFF] after:rounded-full">
              About EARTHLINK
            </h3>
            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-medium">
              <strong className="text-slate-900">
                {BRAND_INFO.companyName}
              </strong>{" "}
              delivers 1:1 symmetrical DIA, MPLS VPNs, and 24/7 NOC-managed
              connectivity across 1,200+ km of subterranean armored optical
              fiber.
            </p>
            <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#F4F9FF] border border-sky-100 text-xs text-slate-700 font-medium">
              <MapPin className="w-4 h-4 text-[#008FFF] shrink-0 mt-0.5" />
              <span className="leading-snug">
                {BRAND_INFO.contactDetails.headOfficeAddress}
              </span>
            </div>
          </div>

          {/* Col 2: Company Navigation */}
          <div className="md:col-span-6 lg:col-span-2 space-y-4">
            <h3 className="text-xs font-mono font-extrabold uppercase tracking-[0.16em] text-slate-900 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-8 after:h-0.5 after:bg-[#008FFF] after:rounded-full">
              Company
            </h3>
            <ul className="space-y-2.5 text-[13px]">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Why Choose Us", href: "/why-choose-us" },
                { label: "Careers", href: "/careers" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-600 hover:text-[#008FFF] font-semibold inline-flex items-center gap-1.5 group transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#008FFF]/70 group-hover:translate-x-1 transition-transform shrink-0" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: All 9 Exact Core Services (Balanced 2-Column Grid) */}
          <div className="md:col-span-7 lg:col-span-4 space-y-4">
            <h3 className="text-xs font-mono font-extrabold uppercase tracking-[0.16em] text-slate-900 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-8 after:h-0.5 after:bg-[#008FFF] after:rounded-full">
              Core Services
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-[13px]">
              {SERVICES_DATA.map((srv) => (
                <li key={srv.id}>
                  <Link
                    href={`/services#${srv.id}`}
                    className="text-slate-600 hover:text-[#008FFF] font-medium inline-flex items-start gap-1.5 group transition-colors leading-snug"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#008FFF]/75 group-hover:translate-x-0.5 transition-transform shrink-0 mt-0.5" />
                    <span>{srv.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Soft Sky-Blue Enterprise Updates & SLA Card */}
          <div className="md:col-span-5 lg:col-span-3">
            <div className="rounded-2xl bg-gradient-to-br from-[#F0F9FF] via-[#E8F4FF] to-[#DFF0FF] border border-sky-200/80 p-5 space-y-4 h-full flex flex-col justify-between">
              <div className="space-y-3">
                <div>
                  <span className="inline-block text-[10px] font-mono font-extrabold uppercase tracking-[0.16em] text-[#0284C7]">
                    Enterprise Advisories
                  </span>
                  <h3 className="text-sm font-extrabold text-slate-900 mt-0.5">
                    Stay Connected With NOC
                  </h3>
                </div>

                <form
                  onSubmit={handleNewsletterSubmit}
                  className="flex items-center gap-1.5 bg-white border border-sky-200 focus-within:border-[#008FFF] rounded-xl p-1 shadow-xs transition-colors"
                >
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Corporate Email"
                    aria-label="Corporate Email for Enterprise Updates"
                    className="bg-transparent text-xs text-slate-800 placeholder:text-slate-400 px-2.5 py-2 flex-1 min-w-0 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-gradient-to-r from-[#008FFF] to-[#0284C7] hover:from-[#0284C7] hover:to-[#0A192F] text-white text-[11px] font-bold shadow-xs transition-all shrink-0"
                  >
                    <Send className="w-3 h-3" />
                    <span>Join</span>
                  </button>
                </form>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-sky-200/70 text-[11px] font-bold text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#008FFF] shrink-0" />
                  <span>1,200+ km Subterranean Fiber</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#008FFF] shrink-0" />
                  <span>&lt;50ms Self-Healing Ring Failover</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#008FFF] shrink-0" />
                  <span>99.99% Contractual Uptime SLA</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM LEGAL & BACK-TO-TOP STRIP */}
        <div className="px-6 sm:px-9 lg:px-12 py-5 bg-[#F8FBFF] border-t border-sky-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="text-center sm:text-left font-medium">
            &copy; {new Date().getFullYear()}{" "}
            <strong className="text-slate-900">{BRAND_INFO.companyName}</strong>{" "}
            All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-gradient-to-r hover:from-[#008FFF] hover:to-[#06B6D4] border border-sky-200 hover:border-transparent text-[#0284C7] hover:text-white font-bold text-xs shadow-xs transition-all duration-300"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
