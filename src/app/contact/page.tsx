import React, { Suspense } from "react";
import type { Metadata } from "next";
import {
  MapPin,
  PhoneCall,
  Mail,
  Clock,
  Calendar,
  ArrowUpRight,
  Navigation,
} from "lucide-react";
import { BRAND_INFO } from "@/data/siteData";
import ContactInteractive from "@/components/ContactInteractive";

export const metadata: Metadata = {
  title: "Contact Us — Enterprise Inquiries, 24/7 NOC & Optical Site Survey",
  description:
    "Contact EARTHLINK BROADBAND (PVT.) LTD. for Dedicated Internet Access (DIA), Point-to-Point optical links, MPLS VPNs, and on-site optical feasibility surveys.",
};

const OFFICIAL_EMAIL = "info@earthlinkbroadband.com.pk";

export default function ContactPage() {
  return (
    <div className="bg-black-gradient text-white overflow-hidden">
      {/* Full-Width Contact Us Hero Image Banner (Hero Badge + Main Heading Only — Subheading Removed) */}
      <section className="relative w-full overflow-hidden min-h-[560px] sm:min-h-[600px] lg:min-h-[660px] flex items-center">
        {/* Background Contact Us Banner Image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/contact-hero-banner.jpg"
          alt="Contact EARTHLINK BROADBAND — 24/7 Enterprise Support & Connectivity Desk"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Deep Dark-Navy Top & Left Scrims for Crystal-Clear Navbar & Hero Heading Visibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#020812]/90 via-[#020812]/55 to-[#020812]/20" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#020812]/90 via-[#020812]/55 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#020812]/45 to-transparent" />

        <div className="relative z-10 w-full max-w-[1920px] mx-auto px-[20px] lg:px-[50px] xl:px-[72px] 2xl:px-[88px] pt-28 pb-16 lg:pt-32 lg:pb-20">
          <div className="max-w-2xl space-y-5">
            <div className="inline-flex items-center gap-2.5 bg-[#031226]/80 border border-cyan-300/50 backdrop-blur-md shadow-[0_6px_24px_rgba(0,143,255,0.28)] rounded-lg px-4 py-1.5">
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
              style={{ color: "#FFFFFF", lineHeight: 1.06 }}
              className="text-3xl sm:text-5xl lg:text-[3.5rem] font-black tracking-normal leading-[1.06] drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)]"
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
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-[#008FFF]/10 border border-[#008FFF]/30">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#008FFF] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#008FFF]" />
                </span>
                <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.18em] text-[#0284C7]">
                  Direct Contact Channels
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-normal text-slate-900 leading-[1.24] max-w-4xl">
                Reach Our{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#008FFF] via-[#0FA4E8] to-[#06B6D4]">
                  Enterprise &amp; NOC Teams
                </span>
              </h2>

              <div className="w-24 h-1 rounded-full bg-gradient-to-r from-[#008FFF] via-[#0FA4E8] to-[#06B6D4]" />
            </div>

            {/* Unified Horizontal Split Card: Left Deep-Navy Contact Hub + Right Optical Project Form */}
            <div className="rounded-[30px] bg-white border border-sky-100 shadow-[0_24px_70px_rgba(15,23,42,0.09)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* LEFT SIDE: Deep-Navy Optical Direct Contact Hub */}
              <div className="relative lg:col-span-5 bg-hubex-banner p-7 sm:p-9 lg:p-10 flex flex-col justify-between gap-8 overflow-hidden">
                {/* Ambient Cyan Glows */}
                <div className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full bg-cyan-400/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-[#008FFF]/25 blur-3xl" />

                <div className="relative z-10 space-y-6">
                  <div className="space-y-2.5">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-lg bg-white/12 border border-cyan-300/40 backdrop-blur-sm">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-300" />
                      </span>
                      <span
                        style={{ color: "#E0F2FE" }}
                        className="text-[10px] font-mono font-extrabold uppercase tracking-[0.16em]"
                      >
                        24/7 Live Enterprise Desk
                      </span>
                    </div>

                    <h3
                      style={{ color: "#FFFFFF" }}
                      className="text-2xl sm:text-[26px] font-extrabold leading-snug"
                    >
                      Direct Contact Details
                    </h3>
                    <p
                      style={{ color: "#BAE6FD" }}
                      className="text-xs sm:text-[13.5px] leading-relaxed font-medium"
                    >
                      Connect directly with our Lahore headquarters, NOC
                      engineers, or enterprise connectivity team.
                    </p>
                  </div>

                  {/* 4 Frosted Glass Contact Rows */}
                  <div className="space-y-3.5">
                    {/* Headquarters */}
                    <div className="group flex items-start gap-4 p-4 rounded-2xl bg-white/[0.08] hover:bg-white/[0.13] border border-white/15 hover:border-cyan-300/45 backdrop-blur-md transition-all">
                      <span
                        style={{ color: "#FFFFFF" }}
                        className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#008FFF] to-[#06B6D4] shadow-[0_8px_18px_rgba(0,143,255,0.35)] flex items-center justify-center shrink-0"
                      >
                        <MapPin className="w-5 h-5" />
                      </span>
                      <div className="min-w-0">
                        <span
                          style={{ color: "#38BDF8" }}
                          className="block text-[10px] font-mono font-bold uppercase tracking-[0.16em]"
                        >
                          Head Office
                        </span>
                        <span
                          style={{ color: "#FFFFFF" }}
                          className="block text-sm font-extrabold mt-0.5"
                        >
                          Headquarters
                        </span>
                        <p
                          style={{ color: "#E0F2FE" }}
                          className="text-xs leading-relaxed mt-0.5 opacity-90"
                        >
                          {BRAND_INFO.contactDetails.headOfficeAddress}
                        </p>
                      </div>
                    </div>

                    {/* 24/7 NOC Helpline */}
                    <a
                      href={`tel:${BRAND_INFO.contactDetails.helplinePhone.replace(
                        /\s+/g,
                        ""
                      )}`}
                      className="group flex items-start gap-4 p-4 rounded-2xl bg-white/[0.08] hover:bg-white/[0.13] border border-white/15 hover:border-cyan-300/45 backdrop-blur-md transition-all"
                    >
                      <span
                        style={{ color: "#FFFFFF" }}
                        className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#008FFF] to-[#06B6D4] shadow-[0_8px_18px_rgba(0,143,255,0.35)] flex items-center justify-center shrink-0"
                      >
                        <PhoneCall className="w-5 h-5" />
                      </span>
                      <div className="min-w-0">
                        <span
                          style={{ color: "#38BDF8" }}
                          className="block text-[10px] font-mono font-bold uppercase tracking-[0.16em]"
                        >
                          Live Helpline
                        </span>
                        <span
                          style={{ color: "#FFFFFF" }}
                          className="block text-sm font-extrabold mt-0.5"
                        >
                          24/7 NOC Helpline
                        </span>
                        <span
                          style={{ color: "#67E8F9" }}
                          className="block text-sm font-mono font-extrabold mt-0.5"
                        >
                          {BRAND_INFO.contactDetails.helplinePhone}
                        </span>
                      </div>
                    </a>

                    {/* Official Email Desk */}
                    <a
                      href={`mailto:${OFFICIAL_EMAIL}`}
                      className="group flex items-start gap-4 p-4 rounded-2xl bg-white/[0.08] hover:bg-white/[0.13] border border-white/15 hover:border-cyan-300/45 backdrop-blur-md transition-all"
                    >
                      <span
                        style={{ color: "#FFFFFF" }}
                        className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#008FFF] to-[#06B6D4] shadow-[0_8px_18px_rgba(0,143,255,0.35)] flex items-center justify-center shrink-0"
                      >
                        <Mail className="w-5 h-5" />
                      </span>
                      <div className="min-w-0">
                        <span
                          style={{ color: "#38BDF8" }}
                          className="block text-[10px] font-mono font-bold uppercase tracking-[0.16em]"
                        >
                          Official Desk
                        </span>
                        <span
                          style={{ color: "#FFFFFF" }}
                          className="block text-sm font-extrabold mt-0.5"
                        >
                          Email Desks
                        </span>
                        <span
                          style={{ color: "#67E8F9" }}
                          className="block text-xs font-mono font-bold mt-0.5 break-all"
                        >
                          {OFFICIAL_EMAIL}
                        </span>
                      </div>
                    </a>

                    {/* Support Hours */}
                    <div className="group flex items-start gap-4 p-4 rounded-2xl bg-white/[0.08] hover:bg-white/[0.13] border border-white/15 hover:border-cyan-300/45 backdrop-blur-md transition-all">
                      <span
                        style={{ color: "#FFFFFF" }}
                        className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#008FFF] to-[#06B6D4] shadow-[0_8px_18px_rgba(0,143,255,0.35)] flex items-center justify-center shrink-0"
                      >
                        <Clock className="w-5 h-5" />
                      </span>
                      <div className="min-w-0">
                        <span
                          style={{ color: "#38BDF8" }}
                          className="block text-[10px] font-mono font-bold uppercase tracking-[0.16em]"
                        >
                          Always Online
                        </span>
                        <span
                          style={{ color: "#FFFFFF" }}
                          className="block text-sm font-extrabold mt-0.5"
                        >
                          Support Hours
                        </span>
                        <p
                          style={{ color: "#E0F2FE" }}
                          className="text-xs leading-relaxed mt-0.5 opacity-90"
                        >
                          {BRAND_INFO.contactDetails.operatingHours}
                        </p>
                      </div>
                    </div>

                    {/* Office Working Days & Hours */}
                    <div className="group flex items-start gap-4 p-4 rounded-2xl bg-white/[0.08] hover:bg-white/[0.13] border border-white/15 hover:border-cyan-300/45 backdrop-blur-md transition-all">
                      <span
                        style={{ color: "#FFFFFF" }}
                        className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#008FFF] to-[#06B6D4] shadow-[0_8px_18px_rgba(0,143,255,0.35)] flex items-center justify-center shrink-0"
                      >
                        <Calendar className="w-5 h-5" />
                      </span>
                      <div className="min-w-0">
                        <span
                          style={{ color: "#38BDF8" }}
                          className="block text-[10px] font-mono font-bold uppercase tracking-[0.16em]"
                        >
                          Corporate Office
                        </span>
                        <span
                          style={{ color: "#FFFFFF" }}
                          className="block text-sm font-extrabold mt-0.5"
                        >
                          Office Hours
                        </span>
                        <p
                          style={{ color: "#E0F2FE" }}
                          className="text-xs leading-relaxed mt-0.5 opacity-90"
                        >
                          Monday – Saturday &bull; 9:00 AM – 6:00 PM
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Verified SLA Strip */}
                <div className="relative z-10 pt-5 border-t border-white/15 flex items-center justify-between gap-3">
                  <span
                    style={{ color: "#BAE6FD" }}
                    className="text-[11px] font-mono font-bold uppercase tracking-wider"
                  >
                    &lt;15m NOC Response
                  </span>
                  <span
                    style={{ color: "#FFFFFF" }}
                    className="px-3 py-1 rounded-lg bg-white/15 border border-cyan-300/40 text-[11px] font-mono font-extrabold"
                  >
                    99.99% SLA
                  </span>
                </div>
              </div>

              {/* RIGHT SIDE: Interactive Optical Project Inquiry Form */}
              <div className="lg:col-span-7 flex flex-col">
                <Suspense
                  fallback={
                    <div className="p-10 text-center text-sm text-slate-500">
                      Loading inquiry portal...
                    </div>
                  }
                >
                  <ContactInteractive />
                </Suspense>
              </div>
            </div>
          </div>

          {/* Redesigned Corporate Headquarters Map Showcase (Accurate Gulberg-III Pin) */}
          <div className="pt-4">
            <div className="flex flex-col items-center text-center mb-10 space-y-3.5">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-[#008FFF]/10 border border-[#008FFF]/30">
                <MapPin className="w-3.5 h-3.5 text-[#008FFF]" />
                <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.18em] text-[#0284C7]">
                  Corporate Headquarters · Lahore
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-normal text-slate-900 leading-[1.24]">
                Visit Our{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#008FFF] via-[#0FA4E8] to-[#06B6D4]">
                  Gulberg-III Office
                </span>
              </h2>

              <div className="w-24 h-1 rounded-full bg-gradient-to-r from-[#008FFF] via-[#0FA4E8] to-[#06B6D4]" />
            </div>

            <div className="relative">
              {/* Subtle Dashed Offset Optical Frame */}
              <div className="pointer-events-none absolute -inset-2.5 rounded-[34px] border-2 border-dashed border-[#008FFF]/25" />

              <div className="relative rounded-[28px] bg-white border border-sky-100 shadow-[0_24px_70px_rgba(15,23,42,0.09)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Left: Office Location Details & Navigation Controls */}
                <div className="lg:col-span-4 bg-white p-7 sm:p-8 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-sky-100">
                  <div className="space-y-5">
                    <div className="flex items-center gap-3.5">
                      <span
                        style={{ color: "#FFFFFF" }}
                        className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#008FFF] to-[#0284C7] shadow-[0_10px_24px_rgba(0,143,255,0.32)] flex items-center justify-center shrink-0"
                      >
                        <MapPin className="w-5 h-5" />
                      </span>
                      <div>
                        <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#0284C7]">
                          Head Office Location
                        </span>
                        <h3 className="text-[15px] sm:text-base font-extrabold text-slate-900 leading-snug">
                          {BRAND_INFO.companyName}
                        </h3>
                      </div>
                    </div>

                    <p className="text-sm font-bold text-slate-800 leading-relaxed bg-[#F4F9FF] border border-sky-100 rounded-2xl p-4">
                      {BRAND_INFO.contactDetails.headOfficeAddress}
                    </p>

                    <div className="space-y-2.5 text-xs">
                      <div className="flex items-center justify-between py-2 border-b border-slate-100">
                        <span className="font-mono uppercase tracking-wider text-slate-400 font-bold text-[10px]">
                          Business Hub
                        </span>
                        <span className="font-bold text-slate-800">
                          Main Blvd, Gulberg-III
                        </span>
                      </div>
                      <div className="flex items-center justify-between py-2 border-b border-slate-100">
                        <span className="font-mono uppercase tracking-wider text-slate-400 font-bold text-[10px]">
                          Postal Code
                        </span>
                        <span className="font-mono font-bold text-[#0284C7]">
                          54660 · Lahore
                        </span>
                      </div>
                      <div className="flex items-center justify-between py-2">
                        <span className="font-mono uppercase tracking-wider text-slate-400 font-bold text-[10px]">
                          Operations
                        </span>
                        <span className="font-bold text-slate-800">
                          24/7/365 NOC Desk
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <a
                      href="https://www.google.com/maps/dir/?api=1&destination=Earthlink+Broadband+Pvt+Ltd,+7%2F4,+E-3+Main+Boulevard,+Gulberg+III,+Lahore,+Pakistan"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#FFFFFF" }}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#008FFF] via-[#0FA4E8] to-[#0284C7] hover:from-[#0284C7] hover:to-[#0A192F] font-extrabold text-xs sm:text-sm shadow-[0_10px_26px_rgba(0,143,255,0.32)] transition-all"
                    >
                      <Navigation className="w-4 h-4" />
                      <span>Get Directions</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Earthlink+Broadband+Pvt+Ltd,+7%2F4,+E-3+Main+Boulevard,+Gulberg+III,+Lahore,+Pakistan"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#F4F9FF] hover:bg-sky-100/70 border border-sky-200/80 text-xs font-bold text-[#0284C7] transition-colors"
                    >
                      <span>Open in Google Maps</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Right: Interactive Google Map Pinned Directly to EARTHLINK BROADBAND, Gulberg-III, Lahore */}
                <div className="relative lg:col-span-8 min-h-[340px] sm:min-h-[380px] lg:min-h-[430px] bg-slate-100">
                  <div className="pointer-events-none absolute top-4 right-4 z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#031226]/85 border border-cyan-300/45 backdrop-blur-md shadow-md">
                    <span className="w-2 h-2 rounded-full bg-cyan-300 animate-pulse" />
                    <span
                      style={{ color: "#FFFFFF" }}
                      className="text-[10px] font-mono font-bold uppercase tracking-[0.16em]"
                    >
                      EARTHLINK BROADBAND (PVT.) LTD. · Gulberg-III
                    </span>
                  </div>

                  <iframe
                    title="EARTHLINK BROADBAND (PVT.) LTD. — 7/4, E-3 Main Boulevard, Gulberg-III, Lahore"
                    src="https://maps.google.com/maps?q=Earthlink+Broadband+Pvt+Ltd,+Gulberg+III,+Lahore,+Pakistan&t=&z=16&ie=UTF8&iwloc=B&output=embed"
                    className="w-full h-full min-h-[340px] sm:min-h-[380px] lg:min-h-[430px] border-0 block"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
