"use client";

import React, { useState } from "react";
import {
  Mail,
  Send,
  ArrowUpRight,
  User,
  Briefcase,
  MapPin,
  MessageSquare,
} from "lucide-react";
import { BRAND_INFO } from "@/data/siteData";

const HR_EMAIL = "hr@earthlinkbroadband.com.pk";

export default function CareersHRCard() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roleInterest, setRoleInterest] = useState(
    "Network Operations (NOC) / Routing"
  );
  const [query, setQuery] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim()) nextErrors.name = "Please enter your name";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      nextErrors.email = "Please enter a valid email";
    if (!query.trim() || query.trim().length < 6)
      nextErrors.query = "Please enter your job query";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setPreparedMailto(null);
      return;
    }

    const subject = encodeURIComponent(
      `[Job Query - ${BRAND_INFO.companyName}] ${roleInterest} — ${name}`
    );
    const body = encodeURIComponent(
      `Dear HR Team,\n\nCandidate Name: ${name}\nCandidate Email: ${email}\nRole / Department of Interest: ${roleInterest}\n\nJob Query / Message:\n${query}\n\nBest regards,\n${name}`
    );

    const mailtoUrl = `mailto:${HR_EMAIL}?subject=${subject}&body=${body}`;
    setPreparedMailto(mailtoUrl);
    if (typeof window !== "undefined") {
      window.location.href = mailtoUrl;
    }
  };

  const inputClass =
    "w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-[#F8FBFF] text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 font-medium focus:outline-none focus:bg-white focus:border-[#008FFF] focus:ring-4 focus:ring-[#008FFF]/12 transition-all";

  return (
    <section className="py-12 lg:py-16">
      <div className="max-w-[74rem] mx-auto px-[20px] lg:px-[50px]">
        <div className="relative bg-hubex-banner rounded-3xl p-7 sm:p-10 lg:p-12 overflow-hidden shadow-[0_24px_65px_rgba(2,12,27,0.3)] border border-sky-400/25">
          {/* Subtle Ambient Glows */}
          <div className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-[#008FFF]/25 blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* LEFT SIDE: Careers HR Query Intro */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/12 border border-cyan-300/40 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-300" />
                </span>
                <span
                  style={{ color: "#E0F2FE" }}
                  className="text-[10px] sm:text-[11px] font-mono font-extrabold uppercase tracking-[0.16em]"
                >
                  Talent Acquisition · HR Desk
                </span>
              </div>

              <h2
                style={{ color: "#FFFFFF", lineHeight: 1.18 }}
                className="text-2xl sm:text-3xl lg:text-[34px] font-black tracking-normal"
              >
                Have a Job Query?{" "}
                <span style={{ color: "#38BDF8" }}>Ask Our HR Team</span>
              </h2>

              <p
                style={{ color: "#BAE6FD" }}
                className="text-xs sm:text-sm leading-relaxed font-medium"
              >
                Looking for a specific role, internship, or career update at{" "}
                {BRAND_INFO.shortName}? Write your job query here and send it
                directly to our Talent Acquisition desk.
              </p>

              {/* Direct HR Info Pills */}
              <div className="space-y-2.5 pt-1">
                <a
                  href={`mailto:${HR_EMAIL}`}
                  className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 hover:border-cyan-300/45 backdrop-blur-md transition-all"
                >
                  <span
                    style={{ color: "#FFFFFF" }}
                    className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#008FFF] to-[#06B6D4] flex items-center justify-center shrink-0"
                  >
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <span
                      style={{ color: "#BAE6FD" }}
                      className="block text-[10px] font-mono font-bold uppercase tracking-wider"
                    >
                      Direct HR Email
                    </span>
                    <span
                      style={{ color: "#FFFFFF" }}
                      className="block text-xs sm:text-[13px] font-mono font-bold break-all"
                    >
                      {HR_EMAIL}
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.08] border border-white/15 backdrop-blur-md">
                  <span
                    style={{ color: "#FFFFFF" }}
                    className="w-9 h-9 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0"
                  >
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <span
                      style={{ color: "#BAE6FD" }}
                      className="block text-[10px] font-mono font-bold uppercase tracking-wider"
                    >
                      Recruitment Office
                    </span>
                    <span
                      style={{ color: "#FFFFFF" }}
                      className="block text-xs font-bold"
                    >
                      Gulberg-III, Lahore, Pakistan
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: Interactive Job Query Form Card */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white p-6 sm:p-7 shadow-[0_20px_55px_rgba(2,12,27,0.28)] border border-sky-100">
                <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
                  <div>
                    <span className="block text-[10px] font-mono font-extrabold uppercase tracking-[0.16em] text-[#0284C7]">
                      Direct Career Inquiry
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                      Submit Your Job Query
                    </h3>
                  </div>
                  <span className="w-9 h-9 rounded-xl bg-[#008FFF]/10 text-[#008FFF] flex items-center justify-center shrink-0">
                    <MessageSquare className="w-4 h-4" />
                  </span>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <div className="relative">
                        <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#008FFF]" />
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your Full Name *"
                          className={inputClass}
                        />
                      </div>
                      {errors.name && (
                        <p className="text-[11px] text-rose-500 mt-1 font-medium">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#008FFF]" />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Your Email Address *"
                          className={inputClass}
                        />
                      </div>
                      {errors.email && (
                        <p className="text-[11px] text-rose-500 mt-1 font-medium">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="relative">
                    <Briefcase className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#008FFF]" />
                    <select
                      aria-label="Role or Department of Interest"
                      value={roleInterest}
                      onChange={(e) => setRoleInterest(e.target.value)}
                      className={inputClass}
                    >
                      <option value="Network Operations (NOC) / Routing">
                        Network Operations (NOC) / Routing
                      </option>
                      <option value="Outside Plant (OSP) Optical Fiber">
                        Outside Plant (OSP) Optical Fiber
                      </option>
                      <option value="Corporate Sales (B2B ISP)">
                        Corporate Sales (B2B ISP)
                      </option>
                      <option value="Cloud, IT & Cybersecurity">
                        Cloud, IT &amp; Cybersecurity
                      </option>
                      <option value="Internship / General Career Query">
                        Internship / General Career Query
                      </option>
                    </select>
                  </div>

                  <div>
                    <textarea
                      rows={3}
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Write your job query, preferred role, or experience details *"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F8FBFF] text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 font-medium focus:outline-none focus:bg-white focus:border-[#008FFF] focus:ring-4 focus:ring-[#008FFF]/12 transition-all"
                    />
                    {errors.query && (
                      <p className="text-[11px] text-rose-500 mt-1 font-medium">
                        {errors.query}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      style={{ color: "#FFFFFF" }}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#008FFF] via-[#0FA4E8] to-[#0284C7] hover:from-[#0284C7] hover:to-[#0A192F] font-extrabold text-xs sm:text-sm shadow-[0_10px_24px_rgba(0,143,255,0.32)] hover:-translate-y-0.5 transition-all"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Query to HR</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    {preparedMailto && (
                      <a
                        href={preparedMailto}
                        style={{ color: "#FFFFFF" }}
                        className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#0B1F3A] hover:bg-[#008FFF] text-xs font-bold transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Open Email Client</span>
                      </a>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
