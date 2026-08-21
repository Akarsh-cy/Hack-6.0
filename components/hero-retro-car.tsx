"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function HeroRetroCar() {
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 600], [0, 80]);
  const opacityFade = useTransform(scrollY, [0, 400], [0.88, 0]);

  return (
    <motion.div
      style={{ y: yParallax, opacity: opacityFade }}
      className="pointer-events-none absolute right-0 sm:right-2 lg:right-4 xl:right-8 bottom-2 sm:bottom-4 lg:bottom-6 z-10 w-44 sm:w-56 md:w-64 lg:w-72 xl:w-80 select-none hidden sm:block"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 0.85, x: 0 }}
      transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 500 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
      >
        <defs>
          {/* Car Body Gradient */}
          <linearGradient id="carBodyGrad" x1="0%" y1="0%" x2="100%" y2="80%">
            <stop offset="0%" stopColor="#2A1E5C" />
            <stop offset="35%" stopColor="#1C184A" />
            <stop offset="70%" stopColor="#100B2E" />
            <stop offset="100%" stopColor="#0A061F" />
          </linearGradient>

          {/* Roof & Hood Specular Reflection (Sunset Pink / Lavender) */}
          <linearGradient id="carHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.8" />
            <stop offset="45%" stopColor="#E06B9A" stopOpacity="0.9" />
            <stop offset="85%" stopColor="#A85A9B" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#00D9FF" stopOpacity="0.4" />
          </linearGradient>

          {/* Windshield Tint */}
          <linearGradient id="windshieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#1A1748" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#100B2E" stopOpacity="0.95" />
          </linearGradient>

          {/* Ground Neon Shadow Underglow */}
          <radialGradient id="groundUnderglow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF3B8D" stopOpacity="0.35" />
            <stop offset="45%" stopColor="#76509A" stopOpacity="0.18" />
            <stop offset="80%" stopColor="#00D9FF" stopOpacity="0.08" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>

          {/* Headlight Beam Glow */}
          <linearGradient id="headlightGlow" x1="100%" y1="50%" x2="0%" y2="50%">
            <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#00D9FF" stopOpacity="0" />
          </linearGradient>

          {/* Wheel Alloy Gradient */}
          <radialGradient id="wheelGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="40%" stopColor="#76509A" />
            <stop offset="85%" stopColor="#100B2E" />
            <stop offset="100%" stopColor="#050310" />
          </radialGradient>
        </defs>

        {/* 1. Ground Neon Reflection & Shadow */}
        <ellipse cx="250" cy="172" rx="220" ry="18" fill="url(#groundUnderglow)" />
        <ellipse cx="250" cy="174" rx="190" ry="8" fill="#050310" opacity="0.75" />

        {/* 2. Headlight Soft Light Beam (Projecting to the left) */}
        <polygon points="52,142 0,165 0,130" fill="url(#headlightGlow)" opacity="0.4" />

        {/* 3. Main Car Chassis / Lower Body */}
        <path
          d="M48,145 L85,152 L145,152 L170,140 L330,140 L355,152 L430,148 L465,135 L475,115 L450,95 L375,85 L310,48 L185,50 L120,95 L65,108 L45,122 Z"
          fill="url(#carBodyGrad)"
          stroke="rgba(168, 90, 155, 0.4)"
          strokeWidth="1.2"
        />

        {/* 4. Roof & Greenhouse Cabin */}
        <path
          d="M135,92 L192,52 L305,50 L365,85 L135,92 Z"
          fill="url(#windshieldGrad)"
          stroke="rgba(0, 217, 255, 0.3)"
          strokeWidth="1"
        />

        {/* Windshield Pillar / B-Pillar */}
        <line x1="245" y1="51" x2="240" y2="88" stroke="#100B2E" strokeWidth="3.5" />

        {/* 5. Aerodynamic Body Contour Highlights (Sunset Reflection Strip) */}
        {/* Hood & Beltline Specular Highlight */}
        <path
          d="M48,122 Q120,105 180,95 L370,86 L450,95 L472,115"
          fill="none"
          stroke="url(#carHighlight)"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.9"
        />

        {/* Roofline Specular Highlight */}
        <path
          d="M188,52 L308,50 L368,85"
          fill="none"
          stroke="#00D9FF"
          strokeWidth="1.2"
          opacity="0.75"
        />

        {/* Side Skirt Accent Line */}
        <line x1="165" y1="142" x2="335" y2="142" stroke="#E06B9A" strokeWidth="1.2" opacity="0.6" />

        {/* 6. Aerodynamic Headlights (90s Pop-up / Slim Housing) */}
        <polygon points="52,118 72,112 78,118 56,124" fill="#00D9FF" opacity="0.9" />
        <line x1="52" y1="120" x2="75" y2="114" stroke="#FFFFFF" strokeWidth="1.2" />

        {/* Indicator Lamp */}
        <polygon points="46,126 56,124 58,130 48,132" fill="#E06B9A" opacity="0.8" />

        {/* Rear Tail Light Glow */}
        <polygon points="460,118 474,115 470,128 456,130" fill="#FF3B8D" opacity="0.85" />

        {/* 7. Front Wheel & Tire */}
        <g id="front-wheel">
          <circle cx="118" cy="148" r="32" fill="#050310" />
          <circle cx="118" cy="148" r="24" fill="url(#wheelGrad)" stroke="#E06B9A" strokeWidth="0.8" />
          <circle cx="118" cy="148" r="18" fill="#100B2E" />
          <circle cx="118" cy="148" r="6" fill="#00D9FF" />
          {/* 5-Spoke Retro Alloy Lines */}
          <line x1="118" y1="130" x2="118" y2="166" stroke="#E2E8F0" strokeWidth="2.5" opacity="0.85" />
          <line x1="102" y1="138" x2="134" y2="158" stroke="#E2E8F0" strokeWidth="2.5" opacity="0.85" />
          <line x1="102" y1="158" x2="134" y2="138" stroke="#E2E8F0" strokeWidth="2.5" opacity="0.85" />
        </g>

        {/* 8. Rear Wheel & Tire */}
        <g id="rear-wheel">
          <circle cx="395" cy="148" r="32" fill="#050310" />
          <circle cx="395" cy="148" r="24" fill="url(#wheelGrad)" stroke="#00D9FF" strokeWidth="0.8" />
          <circle cx="395" cy="148" r="18" fill="#100B2E" />
          <circle cx="395" cy="148" r="6" fill="#E06B9A" />
          {/* 5-Spoke Retro Alloy Lines */}
          <line x1="395" y1="130" x2="395" y2="166" stroke="#E2E8F0" strokeWidth="2.5" opacity="0.85" />
          <line x1="379" y1="138" x2="411" y2="158" stroke="#E2E8F0" strokeWidth="2.5" opacity="0.85" />
          <line x1="379" y1="158" x2="411" y2="138" stroke="#E2E8F0" strokeWidth="2.5" opacity="0.85" />
        </g>

        {/* 9. Side Mirror & Door Cutline */}
        <polygon points="175,85 186,80 188,88 178,90" fill="#2A1E5C" stroke="#E06B9A" strokeWidth="0.8" />
        <path d="M210,95 L205,142" stroke="rgba(16, 11, 46, 0.7)" strokeWidth="1.5" />
        <path d="M330,88 L345,140" stroke="rgba(16, 11, 46, 0.7)" strokeWidth="1.5" />
      </svg>
    </motion.div>
  );
}
