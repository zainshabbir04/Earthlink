import React, { Suspense } from "react";
import type { Metadata } from "next";
import {
  MapPin,
  PhoneCall,
  Mail,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { BRAND_INFO } from "@/data/siteData";
import ContactInteractive from "@/components/ContactInteractive";

export const metadata: Metadata = {
  title: "Contact Us — Enterprise Inquiries, 24/7 NOC & Optical Site Survey",
  description:
    "Contact EARTHLINK Broadband (Pvt.) Ltd. for Dedicated Internet Access (DIA), Point-to-Point optical links, MPLS VPNs, and on-site optical feasibility surveys.",
};

const OFFICIAL_EMAIL = "info@earthlinkbroadband.com.pk";

export default function ContactPage() {
  return (
    <div className="bg-black-gradient text-white overflow-hidden">
      {/* Full-Width Contact Us Hero Image Banner (Hero Badge + Main Heading Only — Subheading Removed) */}
      <section className="relative w-full overflow-hidden min-h-[440px] sm:min-h-[480px] lg:min-h-[540px] flex items-center">
        {/* Background Contact Us Banner Image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/contact-hero-banner.jpg"
          alt="Contact EARTHLINK Broadband — 24/7 Enterprise Support & Connectivity Desk"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Deep Dark-Navy Top & Left Scrims for Crystal-Clear Navbar & Hero Heading Visibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#020812]/90 via-[#020812]/55 to-[#020812]/20" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#020812]/90 via-[#020812]/55 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#020812]/45 to-transparent" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-[20px] lg:px-[50px] pt-28 pb-16 lg:pt-32 lg:pb-20">
          <div className="max-w-2xl space-y-5">
            <div className="inline-flex items-center gap-2.5 bg-[#031226]/80 border border-cyan-300/50 backdrop-blur-md shadow-[0_6px_24px_rgba(0,143,255,0.28)] rounded-full px-4 py-1.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-300" />
              </span>
              <span
                style={{ color: "#FFFFFF" }}
                className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.14em]"
              >
                Get In Touch · 24/7 Support Desk
              </span>
            </div>

            <h1
              style={{ color: "#FFFFFF" }}
              className="text-3xl sm:text-5xl lg:text-[3.5rem] font-black tracking-normal leading-[1.1] drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)]"
            >
              Let&apos;s Connect{" "}
              <span style={{ color: "#38BDF8" }}>Your Business</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Redesigned Main Contact Channels, Interactive Inquiry Portal & HQ Map */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        {/* Soft Ambient Optical Glows */}
        <div className="pointer-events-none absolute -top-24 left-1/4 w-[420px] h-[420px] rounded-full bg-[#008FFF]/10 blur-[110px]" />
        <div className="pointer-events-none absolute bottom-1/4 right-0 w-[380px] h-[380px] rounded-full bg-[#06B6D4]/10 blur-[110px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-[20px] lg:px-[50px] space-y-14 lg:space-y-16">
          {/* Centered Hero Badge + Eye-Catching Main Heading */}
          <div>
            <div className="flex flex-col items-center text-center mb-12 space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#008FFF]/10 border border-[#008FFF]/30">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#008FFF] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#008FFF]" />
                </span>
                <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.18em] text-[#0284C7]">
                  Direct Contact Channels
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-slate-900 leading-[1.15] max-w-4xl">
                Reach Our{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#008FFF] via-[#0FA4E8] to-[#06B6D4]">
                  Enterprise &amp; NOC Teams
                </span>
              </h2>

              <div className="w-24 h-1 rounded-full bg-gradient-to-r from-[#008FFF] via-[#0FA4E8] to-[#06B6D4]" />
            </div>

            {/* 4 Architectural Contact Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
              {/* Headquarters Card */}
              <div className="group relative rounded-[24px] bg-white border border-sky-100 hover:border-[#008FFF]/60 p-6 shadow-[0_14px_38px_rgba(15,23,42,0.06)] hover:shadow-[0_22px_55px_rgba(0,143,255,0.18)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#008FFF] via-[#0FA4E8] to-[#06B6D4] opacity-75 group-hover:opacity-100" />
                <div
                  style={{ color: "#FFFFFF" }}
                  className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#008FFF] to-[#0284C7] shadow-[0_8px_20px_rgba(0,143,255,0.3)] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"
                >
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#0284C7] mb-1">
                  Head Office
                </span>
                <h3 className="text-base font-extrabold text-slate-900 mb-1.5">
                  Headquarters
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-medium">
                  {BRAND_INFO.contactDetails.headOfficeAddress}
                </p>
              </div>

              {/* 24/7 NOC Helpline Card */}
              <div className="group relative rounded-[24px] bg-white border border-sky-100 hover:border-[#008FFF]/60 p-6 shadow-[0_14px_38px_rgba(15,23,42,0.06)] hover:shadow-[0_22px_55px_rgba(0,143,255,0.18)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#008FFF] via-[#0FA4E8] to-[#06B6D4] opacity-75 group-hover:opacity-100" />
                <div
                  style={{ color: "#FFFFFF" }}
                  className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#008FFF] to-[#0284C7] shadow-[0_8px_20px_rgba(0,143,255,0.3)] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"
                >
                  <PhoneCall className="w-5 h-5" />
                </div>
                <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#0284C7] mb-1">
                  Live Helpline
                </span>
                <h3 className="text-base font-extrabold text-slate-900 mb-1.5">
                  24/7 NOC Helpline
                </h3>
                <a
                  href={`tel:${BRAND_INFO.contactDetails.helplinePhone.replace(
                    /\s+/g,
                    ""
                  )}`}
                  className="text-sm font-mono font-extrabold text-[#008FFF] hover:text-[#0284C7] transition-colors inline-block"
                >
                  {BRAND_INFO.contactDetails.helplinePhone}
                </a>
              </div>

              {/* Official Email Card */}
              <div className="group relative rounded-[24px] bg-white border border-sky-100 hover:border-[#008FFF]/60 p-6 shadow-[0_14px_38px_rgba(15,23,42,0.06)] hover:shadow-[0_22px_55px_rgba(0,143,255,0.18)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#008FFF] via-[#0FA4E8] to-[#06B6D4] opacity-75 group-hover:opacity-100" />
                <div
                  style={{ color: "#FFFFFF" }}
                  className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#008FFF] to-[#0284C7] shadow-[0_8px_20px_rgba(0,143,255,0.3)] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"
                >
                  <Mail className="w-5 h-5" />
                </div>
                <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#0284C7] mb-1">
                  Official Desk
                </span>
                <h3 className="text-base font-extrabold text-slate-900 mb-1.5">
                  Email Desks
                </h3>
                <a
                  href={`mailto:${OFFICIAL_EMAIL}`}
                  className="text-xs font-mono font-bold text-[#008FFF] hover:text-[#0284C7] transition-colors block break-all"
                >
                  {OFFICIAL_EMAIL}
                </a>
              </div>

              {/* Support Hours Card */}
              <div className="group relative rounded-[24px] bg-white border border-sky-100 hover:border-[#008FFF]/60 p-6 shadow-[0_14px_38px_rgba(15,23,42,0.06)] hover:shadow-[0_22px_55px_rgba(0,143,255,0.18)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#008FFF] via-[#0FA4E8] to-[#06B6D4] opacity-75 group-hover:opacity-100" />
                <div
                  style={{ color: "#FFFFFF" }}
                  className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#008FFF] to-[#0284C7] shadow-[0_8px_20px_rgba(0,143,255,0.3)] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"
                >
                  <Clock className="w-5 h-5" />
                </div>
                <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#0284C7] mb-1">
                  Always Online
                </span>
                <h3 className="text-base font-extrabold text-slate-900 mb-1.5">
                  Support Hours
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-medium">
                  {BRAND_INFO.contactDetails.operatingHours}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Optical Project Inquiry Portal */}
          <Suspense
            fallback={
              <div className="p-8 rounded-[28px] bg-white border border-sky-100 text-center text-sm text-slate-500 shadow-sm">
                Loading inquiry portal...
              </div>
            }
          >
            <ContactInteractive />
          </Suspense>

          {/* Redesigned Corporate Headquarters Map Showcase */}
          <div className="rounded-[28px] bg-white border border-sky-100 shadow-[0_18px_50px_rgba(15,23,42,0.07)] overflow-hidden">
            <div className="bg-hubex-banner px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span
                  style={{ color: "#FFFFFF" }}
                  className="w-9 h-9 rounded-xl bg-white/15 border border-cyan-300/40 flex items-center justify-center shrink-0"
                >
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <span
                    style={{ color: "#BAE6FD" }}
                    className="block text-[10px] font-mono font-bold uppercase tracking-[0.16em]"
                  >
                    Corporate Headquarters · Lahore
                  </span>
                  <span
                    style={{ color: "#FFFFFF" }}
                    className="text-xs sm:text-sm font-bold"
                  >
                    {BRAND_INFO.contactDetails.headOfficeAddress}
                  </span>
                </div>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Main+Boulevard+Gulberg+III+Lahore+Pakistan"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#FFFFFF" }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 hover:bg-[#008FFF] border border-cyan-300/40 text-xs font-bold transition-colors"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="w-full h-[320px] bg-slate-100">
              <iframe
                title="Corporate Headquarters Map - Main Boulevard Gulberg-III Lahore"
                src="https://www.google.com/maps?q=Main+Boulevard+Gulberg+III+Lahore+Pakistan&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
