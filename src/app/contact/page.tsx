import React, { Suspense } from "react";
import type { Metadata } from "next";
import {
  MapPin,
  PhoneCall,
  Mail,
  Clock,
  ShieldAlert,
} from "lucide-react";
import { BRAND_INFO } from "@/data/siteData";
import ContactInteractive from "@/components/ContactInteractive";

export const metadata: Metadata = {
  title: "Contact Us — Enterprise Inquiries, 24/7 NOC & Optical Site Survey",
  description:
    "Contact EARTHLINK Broadband (Pvt.) Ltd. for Dedicated Internet Access (DIA), Point-to-Point optical links, MPLS VPNs, and on-site optical feasibility surveys.",
};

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

      {/* Main Contact Grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-[20px] lg:px-[50px] space-y-10">
          {/* Compact 4 Contact Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-5 rounded-2xl bg-[#000000] border border-[#272727]">
              <MapPin className="w-5 h-5 text-brand_cyan mb-3" />
              <h2 className="text-sm font-semibold text-white mb-1">
                Headquarters
              </h2>
              <p className="text-xs text-[#9C9C9C]">
                {BRAND_INFO.contactDetails.headOfficeAddress}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#000000] border border-[#272727]">
              <PhoneCall className="w-5 h-5 text-brand_cyan mb-3" />
              <h2 className="text-sm font-semibold text-white mb-1">
                24/7 NOC Helpline
              </h2>
              <a
                href={`tel:${BRAND_INFO.contactDetails.helplinePhone.replace(
                  /\s+/g,
                  ""
                )}`}
                className="text-sm font-mono font-bold text-brand_cyan hover:underline block"
              >
                {BRAND_INFO.contactDetails.helplinePhone}
              </a>
            </div>

            <div className="p-5 rounded-2xl bg-[#000000] border border-[#272727]">
              <Mail className="w-5 h-5 text-brand_cyan mb-3" />
              <h2 className="text-sm font-semibold text-white mb-1">
                Email Desks
              </h2>
              <a
                href={`mailto:${BRAND_INFO.contactDetails.sourceGeneralEmail}`}
                className="text-xs font-mono text-brand_cyan hover:underline block break-all"
              >
                {BRAND_INFO.contactDetails.sourceGeneralEmail}
              </a>
            </div>

            <div className="p-5 rounded-2xl bg-[#000000] border border-[#272727]">
              <Clock className="w-5 h-5 text-brand_cyan mb-3" />
              <h2 className="text-sm font-semibold text-white mb-1">
                Support Hours
              </h2>
              <p className="text-xs text-[#9C9C9C]">
                {BRAND_INFO.contactDetails.operatingHours}
              </p>
            </div>
          </div>

          <Suspense
            fallback={
              <div className="p-8 rounded-2xl bg-[#000000] border border-[#272727] text-center text-sm text-[#9C9C9C]">
                Loading inquiry portal...
              </div>
            }
          >
            <ContactInteractive />
          </Suspense>

          {/* Compact Verification & Google Maps Card */}
          <div className="bg-[#000000] rounded-2xl border border-[#272727] overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-[#1a1a1a] flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="font-semibold text-white">
                {BRAND_INFO.contactDetails.headOfficeAddress}
              </span>
              <span className="inline-flex items-center gap-1.5 text-amber-300 font-mono">
                <ShieldAlert className="w-4 h-4" />
                Source contact details flagged for {BRAND_INFO.shortName} confirmation
              </span>
            </div>
            <div className="w-full h-[300px] bg-[#0D0D0D]">
              <iframe
                title="Corporate Headquarters Map - Main Boulevard Gulberg-III Lahore"
                src="https://www.google.com/maps?q=Main+Boulevard+Gulberg+III+Lahore+Pakistan&output=embed"
                className="w-full h-full border-0 opacity-90"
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
