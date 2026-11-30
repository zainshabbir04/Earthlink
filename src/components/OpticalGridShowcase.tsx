"use client";

import React from "react";

const CITY_NODES = [
  { name: "Islamabad", x: 658, y: 165 },
  { name: "Rawalpindi", x: 644, y: 178 },
  { name: "Peshawar", x: 582, y: 160 },
  { name: "Sialkot", x: 708, y: 200 },
  { name: "Lahore", x: 710, y: 236 },
  { name: "Faisalabad", x: 663, y: 240 },
  { name: "Multan", x: 582, y: 285 },
  { name: "Quetta", x: 394, y: 272 },
  { name: "Hyderabad", x: 460, y: 428 },
  { name: "Karachi", x: 398, y: 446 },
  { name: "Gwadar", x: 226, y: 420 },
] as const;

const OPTICAL_ARCS = [
  { d: "M658 165 Q692 182 710 236", dur: "2.4s", delay: "0s" }, // Islamabad -> Lahore
  { d: "M710 236 Q685 215 663 240", dur: "2.1s", delay: "0.4s" }, // Lahore -> Faisalabad
  { d: "M658 165 Q620 120 582 160", dur: "2.6s", delay: "0.2s" }, // Islamabad -> Peshawar
  { d: "M658 165 Q685 168 708 200", dur: "2.0s", delay: "0.7s" }, // Islamabad -> Sialkot
  { d: "M708 200 Q720 218 710 236", dur: "1.9s", delay: "0.9s" }, // Sialkot -> Lahore
  { d: "M663 240 Q620 250 582 285", dur: "2.5s", delay: "0.3s" }, // Faisalabad -> Multan
  { d: "M710 236 Q650 280 582 285", dur: "2.8s", delay: "1.1s" }, // Lahore -> Multan
  { d: "M582 160 Q480 155 394 272", dur: "3.3s", delay: "0.5s" }, // Peshawar -> Quetta
  { d: "M658 165 Q515 110 394 272", dur: "3.6s", delay: "1.2s" }, // Islamabad -> Quetta
  { d: "M582 285 Q515 355 460 428", dur: "3.0s", delay: "0.6s" }, // Multan -> Hyderabad
  { d: "M582 285 Q485 375 398 446", dur: "3.4s", delay: "1.5s" }, // Multan -> Karachi
  { d: "M394 272 Q425 355 460 428", dur: "3.1s", delay: "0.8s" }, // Quetta -> Hyderabad
  { d: "M394 272 Q375 360 398 446", dur: "3.2s", delay: "0.1s" }, // Quetta -> Karachi
  { d: "M394 272 Q290 315 226 420", dur: "3.5s", delay: "1.0s" }, // Quetta -> Gwadar
  { d: "M460 428 Q430 450 398 446", dur: "2.0s", delay: "0.4s" }, // Hyderabad -> Karachi
  { d: "M398 446 Q310 410 226 420", dur: "3.0s", delay: "1.3s" }, // Karachi -> Gwadar
];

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

        {/* High-Resolution 3D Pakistan Optical Grid Map + Live Animated Fiber Pulses */}
        <div className="relative w-full aspect-[16/9] bg-[#050D1A] overflow-hidden">
          {/* Base Accurately-Labeled 3D Pakistan Optical Relief Map */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/pakistan-optical-grid.jpg"
            alt="EARTHLINK Broadband Nationwide Optical Fiber Transmission Grid Across Pakistan Cities"
            className="w-full h-full object-cover block select-none"
          />

          {/* Live 60fps Animated SVG Optical Fiber Light Beams & Pulsing City Beacons */}
          <svg
            viewBox="0 0 1000 562"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full z-20"
          >
            <defs>
              <linearGradient id="pkFiberPulse" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.15" />
                <stop offset="50%" stopColor="#67E8F9" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#008FFF" stopOpacity="0.2" />
              </linearGradient>
              <filter id="pkGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Animated Optical Transmission Arcs + Traveling Photon Orbs */}
            {OPTICAL_ARCS.map((arc, i) => (
              <g key={i}>
                <path
                  d={arc.d}
                  fill="none"
                  stroke="url(#pkFiberPulse)"
                  strokeWidth="1.6"
                  strokeOpacity="0.55"
                  className="service-fiber-pulse"
                />
                <circle r="3.2" fill="#E0F2FE" filter="url(#pkGlow)">
                  <animateMotion
                    dur={arc.dur}
                    begin={arc.delay}
                    repeatCount="indefinite"
                    path={arc.d}
                  />
                </circle>
              </g>
            ))}

            {/* Pulsing Cyan Beacon Rings on Every City Hub */}
            {CITY_NODES.map((city, idx) => (
              <g key={city.name}>
                <circle
                  cx={city.x}
                  cy={city.y}
                  r="4"
                  fill="none"
                  stroke="#67E8F9"
                  strokeWidth="1.4"
                  opacity="0.85"
                >
                  <animate
                    attributeName="r"
                    from="4"
                    to="16"
                    dur="2.4s"
                    begin={`${(idx % 5) * 0.45}s`}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    from="0.85"
                    to="0"
                    dur="2.4s"
                    begin={`${(idx % 5) * 0.45}s`}
                    repeatCount="indefinite"
                  />
                </circle>
                <circle
                  cx={city.x}
                  cy={city.y}
                  r="2.8"
                  fill="#E0F2FE"
                  filter="url(#pkGlow)"
                />
              </g>
            ))}
          </svg>
        </div>

        {/* Crisp Verified Cities Strip at Bottom of Map Frame */}
        <div className="bg-[#061122] border-t border-cyan-400/20 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-center gap-2">
          {CITY_NODES.map((city) => (
            <span
              key={city.name}
              style={{ color: "#E0F2FE" }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-cyan-300/25 text-[11px] font-semibold tracking-wide"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-300" />
              {city.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
