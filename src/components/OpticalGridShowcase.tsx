"use client";

import React from "react";

const CITIES = [
  "Islamabad",
  "Rawalpindi",
  "Peshawar",
  "Sialkot",
  "Lahore",
  "Faisalabad",
  "Multan",
  "Quetta",
  "Hyderabad",
  "Karachi",
  "Gwadar",
] as const;

export default function OpticalGridShowcase() {
  return (
    <div className="max-w-6xl mx-auto relative">
      {/* Subtle Dashed Offset Optical Frame */}
      <div className="pointer-events-none absolute -inset-2.5 rounded-[34px] border-2 border-dashed border-[#008FFF]/25" />

      <div className="relative rounded-[28px] overflow-hidden border-2 border-white bg-[#050D1A] shadow-[0_24px_70px_rgba(2,132,199,0.22)]">
        {/* Top-Left Transparent High-Contrast EARTHLINK Logo */}
        <div className="pointer-events-none absolute top-4 left-4 sm:top-6 sm:left-6 z-30">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-dark.png"
            alt="EARTHLINK Broadband (Pvt.) Ltd."
            className="h-12 sm:h-16 lg:h-[74px] w-auto object-contain drop-shadow-[0_4px_16px_rgba(0,143,255,0.45)]"
          />
        </div>

        {/* New 1080p Holographic Pakistan Optical Network Video */}
        <div className="relative w-full aspect-[16/9] bg-[#050D1A] overflow-hidden">
          <video
            src="/pakistan-optical-grid.mp4?v=2"
            poster="/pakistan-optical-grid.jpg"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-label="EARTHLINK Broadband Nationwide Optical Fiber Transmission Grid Across Pakistan Cities"
            className="w-full h-full object-cover block"
          />
        </div>

        {/* Crisp Verified Cities Strip at Bottom of Frame */}
        <div className="bg-[#061122] border-t border-cyan-400/20 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-center gap-2">
          {CITIES.map((city) => (
            <span
              key={city}
              style={{ color: "#E0F2FE" }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-cyan-300/25 text-[11px] font-semibold tracking-wide"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-300" />
              {city}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
