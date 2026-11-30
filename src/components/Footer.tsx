"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Wifi,
  Activity,
  ShieldCheck,
  Send,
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
      `Please subscribe ${emailInput} to EARTHLINK Broadband enterprise network updates and SLA advisories.`
    )}`;
  };

  return (
    <footer className="relative bg-[#040D1A] text-sky-100/80 overflow-hidden">
      {/* Top Electric Optical Fiber Horizon Line */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#0284C7] via-[#38BDF8] to-[#06B6D4]" />

      {/* Subtle Ambient Optical Mesh Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 w-[520px] h-[260px] rounded-full bg-[#008FFF]/18 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-1/5 w-[460px] h-[240px] rounded-full bg-[#06B6D4]/15 blur-[120px]"
      />

      {/* Top Live Optical Telemetry Status Bar */}
      <div className="relative z-10 border-b border-white/10 bg-white/[0.03] backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 lg:px-[50px] py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
            <span className="text-xs sm:text-[13px] font-bold tracking-wide text-white">
              100G Metro Optical Core:{" "}
              <span className="text-emerald-400">Operational</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-mono font-bold">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] border border-cyan-300/25 text-sky-100">
              <Wifi className="w-3.5 h-3.5 text-cyan-300" />
              1,200+ km Armored Fiber
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] border border-cyan-300/25 text-sky-100">
              <Activity className="w-3.5 h-3.5 text-cyan-300" />
              &lt;50ms Ring Failover
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] border border-cyan-300/25 text-sky-100">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-300" />
              99.99% Enterprise SLA
            </span>
          </div>
        </div>
      </div>

      {/* Main 4-Column Architectural Footer Body */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-[50px] pt-14 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-9">
          {/* Col 1: Brand Identity, Bio & Glowing Social Icons */}
          <div className="md:col-span-12 lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-dark.png"
                className="h-16 sm:h-20 lg:h-[82px] w-auto object-contain drop-shadow-[0_4px_18px_rgba(0,143,255,0.3)] transition-transform duration-300 group-hover:scale-[1.02]"
                alt="EARTHLINK Broadband (Pvt.) Ltd. Logo"
              />
            </Link>

            <p className="text-xs sm:text-sm text-sky-100/75 leading-relaxed max-w-sm font-medium">
              <strong className="text-white">{BRAND_INFO.companyName}</strong>{" "}
              delivers 1:1 symmetrical DIA, MPLS VPNs, and 24/7 NOC-managed
              connectivity across 1,200+ km of subterranean armored optical
              fiber.
            </p>

            {/* Social Media Icons */}
            <div className="pt-1">
              <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-cyan-300/80 mb-3">
                Connect With Us
              </span>
              <div className="flex items-center gap-3">
                {/* Facebook */}
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="EARTHLINK Broadband on Facebook"
                  className="w-10 h-10 rounded-xl bg-white/[0.07] border border-white/15 hover:bg-[#1877F2] hover:border-[#1877F2] text-sky-100 hover:text-white flex items-center justify-center shadow-sm hover:shadow-[0_8px_22px_rgba(24,119,242,0.4)] hover:-translate-y-1 transition-all duration-300"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.326 24h11.495v-9.294H9.691v-3.622h3.13V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.597 1.323-1.326V1.326C24 .597 23.403 0 22.675 0z" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="EARTHLINK Broadband on LinkedIn"
                  className="w-10 h-10 rounded-xl bg-white/[0.07] border border-white/15 hover:bg-[#0A66C2] hover:border-[#0A66C2] text-sky-100 hover:text-white flex items-center justify-center shadow-sm hover:shadow-[0_8px_22px_rgba(10,102,194,0.4)] hover:-translate-y-1 transition-all duration-300"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="EARTHLINK Broadband on Instagram"
                  className="w-10 h-10 rounded-xl bg-white/[0.07] border border-white/15 hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:border-transparent text-sky-100 hover:text-white flex items-center justify-center shadow-sm hover:shadow-[0_8px_22px_rgba(221,42,123,0.4)] hover:-translate-y-1 transition-all duration-300"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </a>

                {/* X (Twitter) */}
                <a
                  href="https://x.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="EARTHLINK Broadband on X"
                  className="w-10 h-10 rounded-xl bg-white/[0.07] border border-white/15 hover:bg-white hover:border-white text-sky-100 hover:text-slate-900 flex items-center justify-center shadow-sm hover:-translate-y-1 transition-all duration-300"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Company Links */}
          <div className="md:col-span-4 lg:col-span-2 space-y-5">
            <h3 className="text-xs font-mono font-extrabold uppercase tracking-[0.18em] text-white relative pb-2.5 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-9 after:h-[2px] after:bg-gradient-to-r after:from-[#008FFF] after:to-[#38BDF8] after:rounded-full">
              Company
            </h3>
            <ul className="space-y-3 text-sm">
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
                    className="text-sky-100/75 hover:text-cyan-300 font-medium inline-flex items-center gap-1.5 group transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#008FFF] group-hover:translate-x-1 transition-transform shrink-0" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: All 9 Exact Core Services */}
          <div className="md:col-span-8 lg:col-span-3 space-y-5">
            <h3 className="text-xs font-mono font-extrabold uppercase tracking-[0.18em] text-white relative pb-2.5 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-9 after:h-[2px] after:bg-gradient-to-r after:from-[#008FFF] after:to-[#38BDF8] after:rounded-full">
              Core Services
            </h3>
            <ul className="space-y-2.5 text-[13px]">
              {SERVICES_DATA.map((srv) => (
                <li key={srv.id}>
                  <Link
                    href={`/services#${srv.id}`}
                    className="text-sky-100/75 hover:text-cyan-300 font-medium inline-flex items-center gap-1.5 group transition-colors leading-snug"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#008FFF] group-hover:translate-x-1 transition-transform shrink-0" />
                    <span>{srv.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Frosted Glass Enterprise Updates & NOC Card */}
          <div className="md:col-span-12 lg:col-span-3">
            <div className="rounded-2xl bg-white/[0.06] border border-cyan-300/20 backdrop-blur-md p-5 sm:p-6 space-y-5 shadow-[0_14px_40px_rgba(0,0,0,0.3)]">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-cyan-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
                  24/7 NOC &amp; Updates
                </span>
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
                  Enterprise Desk
                </h3>
              </div>

              <form
                onSubmit={handleNewsletterSubmit}
                className="flex items-center gap-1.5 bg-[#020812]/80 border border-white/15 focus-within:border-[#38BDF8] rounded-xl p-1 transition-colors"
              >
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Corporate Email"
                  aria-label="Corporate Email for Enterprise Updates"
                  className="bg-transparent text-xs text-white placeholder:text-sky-200/45 px-2.5 py-2 flex-1 min-w-0 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-gradient-to-r from-[#008FFF] to-[#06B6D4] hover:from-[#38BDF8] hover:to-[#008FFF] text-white text-[11px] font-bold shadow-sm transition-all shrink-0"
                >
                  <Send className="w-3 h-3" />
                  <span>Join</span>
                </button>
              </form>

              <div className="space-y-3 pt-1 text-xs border-t border-white/10">
                <div className="flex items-start gap-2.5 pt-2">
                  <MapPin className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                  <span className="text-sky-100/80 leading-snug">
                    {BRAND_INFO.contactDetails.headOfficeAddress}
                  </span>
                </div>

                <a
                  href={`tel:${BRAND_INFO.contactDetails.helplinePhone.replace(
                    /\s+/g,
                    ""
                  )}`}
                  className="flex items-center gap-2.5 text-white font-mono font-bold hover:text-cyan-300 transition-colors"
                >
                  <Phone className="w-4 h-4 text-cyan-300 shrink-0" />
                  <span>{BRAND_INFO.contactDetails.helplinePhone}</span>
                </a>

                <a
                  href={`mailto:${OFFICIAL_EMAIL}`}
                  className="flex items-center gap-2.5 text-cyan-300 font-mono font-semibold hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-cyan-300 shrink-0" />
                  <span>{OFFICIAL_EMAIL}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back-to-Top Strip */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sky-200/60">
          <p className="text-center sm:text-left">
            &copy; {new Date().getFullYear()}{" "}
            <strong className="text-white">{BRAND_INFO.companyName}</strong> All
            rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <span className="font-mono text-[11px] text-sky-200/55">
              100G Metro Core &bull; 1,200+ km Armored Fiber &bull; 99.99% SLA
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.08] hover:bg-gradient-to-r hover:from-[#008FFF] hover:to-[#06B6D4] border border-cyan-300/30 hover:border-transparent text-white font-bold text-xs transition-all duration-300"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
