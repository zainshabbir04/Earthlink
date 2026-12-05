"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Calendar, Cpu } from "lucide-react";
import { SERVICES_DATA } from "@/data/siteData";
import ServiceIcon from "./ServiceIcon";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Why Choose Us", href: "/why-choose-us" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [quoteDrawerOpen, setQuoteDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const hasDarkHero =
    pathname === "/" ||
    pathname === "/about" ||
    pathname === "/services" ||
    pathname === "/why-choose-us" ||
    pathname === "/careers" ||
    pathname === "/contact";

  useEffect(() => {
    const onScroll = () => {
      const heroThreshold = window.innerWidth >= 1024 ? 540 : 440;
      setScrolled(window.scrollY > heroThreshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isTransparent = hasDarkHero && !scrolled;

  const linkColorClass = isTransparent
    ? "text-white/90 hover:text-white"
    : "text-[#0B1F3A] hover:text-[#008FFF]";

  return (
    <>
      {/* Top Header — Naturally Anchored Transparent Over Hero Banner, Smooth Borderless Floating Card Dock Once Scrolled Past Banner */}
      <header
        className={`top-0 inset-x-0 z-50 w-full transition-all duration-300 ${
          isTransparent
            ? "absolute pt-0 px-0"
            : "fixed pt-3 px-4 sm:px-6"
        }`}
      >
        <div
          className={`relative mx-auto flex items-center justify-between transition-all duration-300 ${
            isTransparent
              ? "w-full max-w-[1920px] px-[20px] lg:px-[50px] xl:px-[72px] 2xl:px-[88px] h-[86px] bg-transparent"
              : "max-w-6xl px-5 lg:px-7 h-[70px] rounded-2xl bg-gradient-to-r from-[#F4F9FF]/95 via-[#EAF5FF]/95 to-[#E0F2FE]/95 backdrop-blur-xl shadow-[0_14px_38px_rgba(2,132,199,0.15)]"
          }`}
        >
          {/* Left: Official EARTHLINK Logo (White Over Dark Hero, Color Logo on Light Sky Scrolled Dock) */}
          <Link
            href="/"
            className="inline-flex items-center hover:opacity-95 transition-opacity shrink-0"
            aria-label="EARTHLINK BROADBAND (PVT.) LTD. Home"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={isTransparent ? "/logo-dark.png" : "/logo-color.png"}
              alt="EARTHLINK BROADBAND (PVT.) LTD."
              className={`w-auto object-contain transition-all duration-300 ${
                isTransparent
                  ? "h-[64px] sm:h-[74px] lg:h-[88px] translate-y-3 sm:translate-y-4 lg:translate-y-[20px]"
                  : "h-11 sm:h-12 lg:h-[54px]"
              }`}
            />
          </Link>

          {/* Center: Clean Horizontal Navigation Links */}
          <nav
            className={`hidden lg:flex items-center transition-all duration-300 ${
              isTransparent ? "gap-8" : "gap-1.5"
            }`}
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.hasDropdown) {
                return (
                  <div key={item.href} className="relative group">
                    <Link
                      href={item.href}
                      className={`text-sm flex items-center gap-1 transition-all duration-200 ${
                        isTransparent
                          ? `py-2 font-medium ${
                              isActive
                                ? "text-[#38BDF8] font-semibold"
                                : "text-white/90 hover:text-white"
                            }`
                          : `px-3.5 py-2 rounded-lg font-semibold ${
                              isActive
                                ? "bg-white text-[#008FFF] shadow-xs"
                                : "text-[#0B1F3A] hover:text-[#008FFF] hover:bg-white/75"
                            }`
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
                    </Link>

                    {/* Clean White Floating Services Dropdown Card (All 9 Exact Service Headings) */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <div className="bg-white rounded-xl shadow-[0_12px_40px_rgba(11,31,58,0.14)] border border-[#E4E9F0] p-2.5 w-80 grid grid-cols-1 gap-0.5">
                        {SERVICES_DATA.map((srv) => (
                          <Link
                            key={srv.id}
                            href={`/services#${srv.id}`}
                            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#F0F9FF] text-[#0B1F3A] transition-colors group/item"
                          >
                            <span className="w-8 h-8 rounded-lg bg-[#008FFF]/10 text-[#0284C7] group-hover/item:bg-[#008FFF] group-hover/item:text-white flex items-center justify-center shrink-0 transition-colors">
                              <ServiceIcon
                                name={srv.iconName}
                                className="w-4 h-4"
                              />
                            </span>
                            <span className="text-[13px] font-medium group-hover/item:text-[#008FFF] transition-colors leading-snug">
                              {srv.title}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm transition-all duration-200 ${
                    isTransparent
                      ? `font-medium ${
                          isActive
                            ? "text-[#38BDF8] font-semibold"
                            : "text-white/90 hover:text-white"
                        }`
                      : `px-3.5 py-2 rounded-lg font-semibold ${
                          isActive
                            ? "bg-white text-[#008FFF] shadow-xs"
                            : "text-[#0B1F3A] hover:text-[#008FFF] hover:bg-white/75"
                        }`
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Clean Rounded-Rectangle CTA Button */}
          <div className="hidden lg:block">
            <Link
              href="/contact"
              style={{ color: "#FFFFFF" }}
              className={`inline-flex items-center text-sm font-semibold transition-all ${
                isTransparent
                  ? "px-5 py-2.5 rounded-lg bg-[#008FFF] hover:bg-[#0284C7] shadow-[0_6px_18px_rgba(0,143,255,0.3)] hover:shadow-[0_10px_24px_rgba(0,143,255,0.4)]"
                  : "px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#008FFF] to-[#0284C7] hover:from-[#0284C7] hover:to-[#0A192F] shadow-[0_8px_20px_rgba(0,143,255,0.28)]"
              }`}
            >
              Get in Touch
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isTransparent
                ? "text-white hover:bg-white/10"
                : "text-[#0B1F3A] hover:bg-white/70"
            }`}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Full-Height Navy Slide-Over Drawer */}
      <div
        className={`lg:hidden fixed inset-0 z-[60] transition-all duration-300 ${
          mobileOpen ? "visible" : "invisible pointer-events-none"
        }`}
      >
        <div
          className={`absolute inset-0 bg-[#0B1F3A]/80 backdrop-blur-sm transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 h-full w-full max-w-sm bg-[#0B1F3A] p-6 sm:p-7 shadow-2xl transition-transform duration-300 flex flex-col justify-between overflow-y-auto ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-dark.png"
                alt="EARTHLINK BROADBAND"
                className="h-12 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col space-y-1.5">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                if (item.hasDropdown) {
                  return (
                    <div key={item.href} className="space-y-1">
                      <div className="flex items-center justify-between gap-1">
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={`flex-1 px-4 py-3 rounded-lg text-base font-semibold transition-colors ${
                            isActive
                              ? "bg-[#008FFF]/20 text-[#38BDF8]"
                              : "text-white/90 hover:bg-white/10 hover:text-white"
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            setMobileServicesOpen((prev) => !prev)
                          }
                          aria-label="Toggle services submenu"
                          aria-expanded={mobileServicesOpen}
                          className="p-3 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              mobileServicesOpen ? "rotate-180 text-[#38BDF8]" : ""
                            }`}
                          />
                        </button>
                      </div>

                      {mobileServicesOpen && (
                        <div className="pl-3 pr-1 py-1 space-y-1 border-l border-cyan-300/25 ml-4">
                          {SERVICES_DATA.map((srv) => (
                            <Link
                              key={srv.id}
                              href={`/services#${srv.id}`}
                              onClick={() => setMobileOpen(false)}
                              className="block px-3 py-2 rounded-lg text-xs font-medium text-sky-100/85 hover:text-[#38BDF8] hover:bg-white/10 transition-colors"
                            >
                              {srv.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-3 rounded-lg text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-[#008FFF]/20 text-[#38BDF8]"
                        : "text-white/90 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="pt-6 mt-6 border-t border-white/10">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center px-5 py-3 rounded-xl bg-gradient-to-r from-[#008FFF] to-[#0284C7] hover:from-[#0284C7] hover:to-[#008FFF] text-white text-sm font-semibold shadow-lg transition-all"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>

      {/* Right-Side "Get a free quote" Rotated Quick-Action Drawer (Desktop/Tablet Only so Mobile Content Stays Unobstructed) */}
      <div className="hidden md:flex fixed top-[45%] right-0 z-40 items-center">
        <button
          type="button"
          onClick={() => setQuoteDrawerOpen(!quoteDrawerOpen)}
          className="py-2 px-4 cursor-pointer rounded-b-md rotate-90 origin-bottom-right -translate-y-12 text-white bg-[#008FFF] hover:bg-brand_cyan shadow-lg font-bold text-sm tracking-wide transition-colors"
        >
          Get a free quote
        </button>

        {quoteDrawerOpen && (
          <div className="fixed right-0 top-1/2 -translate-y-1/2 w-64 rounded-l-xl bg-white border border-slate-200 shadow-2xl p-5 z-[999]">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <span className="text-lg font-semibold text-slate-900">
                Get a Free Quote
              </span>
              <button
                type="button"
                onClick={() => setQuoteDrawerOpen(false)}
                className="bg-[#008FFF] hover:bg-[#0284C7] text-white rounded p-1"
                aria-label="Close quote drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col items-center justify-center my-6 gap-6">
              <Link
                href="/contact#inquiry-form"
                onClick={() => setQuoteDrawerOpen(false)}
                className="flex flex-col items-center group"
              >
                <div className="bg-slate-50 shadow-sm border border-slate-200 p-4 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:bg-[#008FFF] text-[#008FFF] group-hover:text-white">
                  <Calendar className="w-6 h-6" />
                </div>
                <span className="my-2 text-sm font-semibold text-slate-800 group-hover:text-[#008FFF]">
                  Business &amp; Sales Inquiry
                </span>
              </Link>

              <Link
                href="/services"
                onClick={() => setQuoteDrawerOpen(false)}
                className="flex flex-col items-center group"
              >
                <div className="bg-slate-50 shadow-sm border border-slate-200 p-4 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:bg-[#008FFF] text-[#008FFF] group-hover:text-white">
                  <Cpu className="w-6 h-6" />
                </div>
                <span className="my-2 text-sm font-semibold text-slate-800 group-hover:text-[#008FFF]">
                  Explore Services
                </span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
