"use client";

import React, { useEffect, useState } from "react";

export default function HackBackground() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const totalScroll =
            document.documentElement.scrollHeight - window.innerHeight;
          const currentScroll = window.scrollY;
          const progress =
            totalScroll > 0
              ? Math.min(1, Math.max(0, currentScroll / totalScroll))
              : 0;
          setScrollProgress(progress);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Smooth tier illumination calculation based on scroll
  const tier0Opacity = 0.28 + scrollProgress * 0.42;
  const tier1Opacity = Math.max(0, Math.min(0.72, (scrollProgress - 0.05) * 2.3));
  const tier2Opacity = Math.max(0, Math.min(0.78, (scrollProgress - 0.25) * 2.1));
  const tier3Opacity = Math.max(0, Math.min(0.82, (scrollProgress - 0.45) * 2.2));
  const tier4Opacity = Math.max(0, Math.min(0.88, (scrollProgress - 0.65) * 2.4));

  // Environmental layers opacities
  const distantMountainsOpacity = 0.4 + scrollProgress * 0.35;
  const cloudsOpacity = 0.35 + scrollProgress * 0.3;
  const sunsetAmbientGlow = 0.25 + scrollProgress * 0.45;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden hack-bg-container"
      aria-hidden="true"
    >
      {/* 1. Base Dreamscape Atmospheric Sunset/Night Gradient */}
      <div className="hack-bg-atmosphere absolute inset-0" />

      {/* 2. Layered Illustrated Scenery (Clouds, Mountains, Retro-Futuristic Silhouettes & Stars) */}
      <div className="hack-city-container">
        <svg
          className="hack-city-svg"
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMidYMin slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Mountain & Silhouette Gradients */}
            <linearGradient id="mountainGradFar" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4A3B86" stopOpacity="0.75" />
              <stop offset="60%" stopColor="#29256B" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#100B2E" stopOpacity="0.95" />
            </linearGradient>

            <linearGradient id="mountainGradMid" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#29256B" stopOpacity="0.9" />
              <stop offset="65%" stopColor="#1A1748" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#100B2E" stopOpacity="1" />
            </linearGradient>

            <linearGradient id="towerGradFore" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#100B2E" stopOpacity="1" />
              <stop offset="60%" stopColor="#1A1748" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#29256B" stopOpacity="0" />
            </linearGradient>

            {/* Cloud Gradients */}
            <linearGradient id="cloudGradTop" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E06B9A" stopOpacity="0.18" />
              <stop offset="50%" stopColor="#A85A9B" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#4A3B86" stopOpacity="0.05" />
            </linearGradient>

            <linearGradient id="cloudGradMid" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#76509A" stopOpacity="0.15" />
              <stop offset="60%" stopColor="#4A3B86" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#1A1748" stopOpacity="0" />
            </linearGradient>

            {/* Window Soft Glow */}
            <filter id="retroGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* ================================================================
              CELESTIAL STARS & COSMIC RETRO DUST (Subtle Twinkling Upper Sky)
              ================================================================ */}
          <g id="dreamscape-stars" opacity="0.65">
            <circle cx="150" cy="80" r="1.2" fill="#FFFFFF" opacity="0.8" />
            <circle cx="280" cy="140" r="1.5" fill="#E06B9A" opacity="0.9" />
            <circle cx="420" cy="65" r="1" fill="#00D9FF" opacity="0.7" />
            <circle cx="560" cy="120" r="1.4" fill="#FFFFFF" opacity="0.85" />
            <circle cx="720" cy="75" r="1" fill="#A85A9B" opacity="0.6" />
            <circle cx="890" cy="110" r="1.6" fill="#00D9FF" opacity="0.8" />
            <circle cx="1040" cy="55" r="1.2" fill="#FFFFFF" opacity="0.75" />
            <circle cx="1180" cy="135" r="1.5" fill="#E06B9A" opacity="0.85" />
            <circle cx="1320" cy="85" r="1.2" fill="#00D9FF" opacity="0.7" />
            <circle cx="1470" cy="150" r="1.4" fill="#FFFFFF" opacity="0.9" />
            <circle cx="1620" cy="70" r="1.6" fill="#E06B9A" opacity="0.8" />
            <circle cx="1780" cy="115" r="1.3" fill="#00D9FF" opacity="0.85" />
          </g>

          {/* ================================================================
              LAYER 1: SOFT ILLUSTRATED DREAMSCAPE CLOUDS
              ================================================================ */}
          <g
            id="dreamscape-clouds"
            style={{
              opacity: cloudsOpacity,
              transition: "opacity 0.4s ease-out",
            }}
          >
            {/* Upper Left Dream Cloud */}
            <path
              d="M-50,160 Q60,110 180,140 Q280,100 400,150 Q480,120 580,170 Q450,220 280,210 Q100,230 -50,160 Z"
              fill="url(#cloudGradTop)"
            />
            {/* Upper Right Dream Cloud */}
            <path
              d="M1340,140 Q1460,90 1590,130 Q1700,95 1820,135 Q1920,110 2000,160 Q1880,210 1720,200 Q1540,225 1340,140 Z"
              fill="url(#cloudGradTop)"
            />
            {/* Lower Flanking Atmospheric Cloud Ribbons */}
            <path
              d="M-80,480 Q120,420 320,460 Q480,430 650,490 Q480,540 280,520 Q80,550 -80,480 Z"
              fill="url(#cloudGradMid)"
            />
            <path
              d="M1280,460 Q1450,410 1620,450 Q1780,420 2000,480 Q1820,535 1600,515 Q1420,545 1280,460 Z"
              fill="url(#cloudGradMid)"
            />
          </g>

          {/* ================================================================
              LAYER 2: DISTANT LAYERED MOUNTAIN RIDGES & SILHOUETTES
              ================================================================ */}
          <g
            id="dreamscape-mountains"
            style={{
              opacity: distantMountainsOpacity,
              transition: "opacity 0.4s ease-out",
            }}
          >
            {/* Far Mountain Ridge */}
            <polygon
              points="-50,0 -50,320 180,240 380,300 620,220 880,290 1120,230 1380,310 1640,240 1860,300 2000,250 2000,0"
              fill="url(#mountainGradFar)"
            />

            {/* Mid Mountain Ridge (Slightly sharper & deeper) */}
            <polygon
              points="-50,0 -50,410 120,340 310,420 540,330 780,400 1020,340 1280,410 1520,330 1750,420 2000,350 2000,0"
              fill="url(#mountainGradMid)"
            />
          </g>

          {/* ================================================================
              LAYER 3: RETRO-FUTURISTIC SPIRES & COASTAL/EDGE STRUCTURES
              Hanging down from the top/sides to frame the central UI cleanly
              ================================================================ */}
          <g id="dreamscape-spires">
            {/* Left Edge Retro Towers */}
            <polygon points="0,0 0,680 45,720 90,680 90,0" fill="url(#towerGradFore)" />
            <polygon points="70,0 70,590 110,625 150,590 150,0" fill="url(#towerGradFore)" opacity="0.9" />
            <polygon points="140,0 140,490 175,520 210,490 210,0" fill="url(#towerGradFore)" opacity="0.8" />
            <polygon points="200,0 200,390 230,415 260,390 260,0" fill="url(#towerGradFore)" opacity="0.7" />

            {/* Left Beacon Antennas */}
            <line x1="45" y1="720" x2="45" y2="790" stroke="#76509A" strokeWidth="2" />
            <circle cx="45" cy="790" r="3" fill="#00D9FF" className="city-beacon" opacity="0.85" />

            {/* Right Edge Retro Towers */}
            <polygon points="1830,0 1830,700 1875,740 1920,700 1920,0" fill="url(#towerGradFore)" />
            <polygon points="1770,0 1770,610 1810,645 1850,610 1850,0" fill="url(#towerGradFore)" opacity="0.9" />
            <polygon points="1710,0 1710,500 1745,530 1780,500 1780,0" fill="url(#towerGradFore)" opacity="0.8" />
            <polygon points="1660,0 1660,400 1690,425 1720,400 1720,0" fill="url(#towerGradFore)" opacity="0.7" />

            {/* Right Beacon Antennas */}
            <line x1="1875" y1="740" x2="1875" y2="810" stroke="#76509A" strokeWidth="2" />
            <circle cx="1875" cy="810" r="3" fill="#E06B9A" className="city-beacon" opacity="0.85" />

            {/* Subtle Tropical Coastal Silhouette (Far left edge accent) */}
            <g id="dreamscape-palm" opacity="0.55">
              <path
                d="M-20,780 Q40,700 85,580 Q105,520 115,460 Q100,520 80,600 Q30,700 -20,780 Z"
                fill="#100B2E"
              />
              <path
                d="M115,460 Q70,410 10,430 Q70,440 115,460 Z"
                fill="#1A1748"
              />
              <path
                d="M115,460 Q90,390 40,375 Q85,415 115,460 Z"
                fill="#1A1748"
              />
              <path
                d="M115,460 Q140,370 195,385 Q145,415 115,460 Z"
                fill="#1A1748"
              />
              <path
                d="M115,460 Q160,420 220,445 Q165,455 115,460 Z"
                fill="#1A1748"
              />
            </g>
          </g>

          {/* ================================================================
              WINDOW LIGHTS & ATMOSPHERIC SIGNALS (Scroll-Reactive Illumination)
              ================================================================ */}
          <g id="dreamscape-windows" filter="url(#retroGlow)">
            {/* TIER 0: BASELINE QUIET LIGHTS */}
            <g id="tier-0" className="city-window" style={{ opacity: tier0Opacity }}>
              <rect x="22" y="150" width="4" height="5" rx="1" fill="#00D9FF" />
              <rect x="30" y="150" width="4" height="5" rx="1" fill="#00D9FF" />
              <rect x="22" y="240" width="4" height="5" rx="1" fill="#E06B9A" />
              <rect x="30" y="240" width="4" height="5" rx="1" fill="#E06B9A" />
              <rect x="100" y="190" width="4" height="5" rx="1" fill="#A85A9B" />
              <rect x="1880" y="160" width="4" height="5" rx="1" fill="#E06B9A" />
              <rect x="1888" y="160" width="4" height="5" rx="1" fill="#E06B9A" />
              <rect x="1880" y="250" width="4" height="5" rx="1" fill="#00D9FF" />
              <rect x="1888" y="250" width="4" height="5" rx="1" fill="#00D9FF" />
              <rect x="1820" y="200" width="4" height="5" rx="1" fill="#76509A" />
            </g>

            {/* TIER 1: 5% -> 35% SCROLL */}
            <g id="tier-1" className="city-window" style={{ opacity: tier1Opacity }}>
              <rect x="22" y="190" width="4" height="5" rx="1" fill="#00D9FF" />
              <rect x="30" y="190" width="4" height="5" rx="1" fill="#00D9FF" />
              <rect x="22" y="300" width="4" height="5" rx="1" fill="#76509A" />
              <rect x="30" y="300" width="4" height="5" rx="1" fill="#76509A" />
              <rect x="85" y="250" width="4" height="5" rx="1" fill="#E06B9A" />
              <rect x="93" y="250" width="4" height="5" rx="1" fill="#E06B9A" />
              <rect x="155" y="210" width="4" height="5" rx="1" fill="#00D9FF" />

              <rect x="1845" y="190" width="4" height="5" rx="1" fill="#00D9FF" />
              <rect x="1853" y="190" width="4" height="5" rx="1" fill="#00D9FF" />
              <rect x="1880" y="330" width="4" height="5" rx="1" fill="#E06B9A" />
              <rect x="1888" y="330" width="4" height="5" rx="1" fill="#E06B9A" />
              <rect x="1790" y="240" width="4" height="5" rx="1" fill="#A85A9B" />
            </g>

            {/* TIER 2: 25% -> 60% SCROLL */}
            <g id="tier-2" className="city-window" style={{ opacity: tier2Opacity }}>
              <rect x="22" y="390" width="4" height="5" rx="1" fill="#00D9FF" />
              <rect x="30" y="390" width="4" height="5" rx="1" fill="#00D9FF" />
              <rect x="22" y="460" width="4" height="5" rx="1" fill="#E06B9A" />
              <rect x="30" y="460" width="4" height="5" rx="1" fill="#E06B9A" />
              <rect x="85" y="330" width="4" height="5" rx="1" fill="#00D9FF" />
              <rect x="93" y="330" width="4" height="5" rx="1" fill="#00D9FF" />
              <rect x="155" y="270" width="4" height="5" rx="1" fill="#E06B9A" />
              <rect x="163" y="270" width="4" height="5" rx="1" fill="#E06B9A" />

              <rect x="1845" y="270" width="4" height="5" rx="1" fill="#76509A" />
              <rect x="1853" y="270" width="4" height="5" rx="1" fill="#76509A" />
              <rect x="1845" y="390" width="4" height="5" rx="1" fill="#00D9FF" />
              <rect x="1853" y="390" width="4" height="5" rx="1" fill="#00D9FF" />
              <rect x="1790" y="320" width="4" height="5" rx="1" fill="#00D9FF" />
              <rect x="1798" y="320" width="4" height="5" rx="1" fill="#00D9FF" />
            </g>

            {/* TIER 3: 45% -> 80% SCROLL */}
            <g id="tier-3" className="city-window" style={{ opacity: tier3Opacity }}>
              <rect x="22" y="520" width="4" height="5" rx="1" fill="#00D9FF" />
              <rect x="30" y="520" width="4" height="5" rx="1" fill="#00D9FF" />
              <rect x="22" y="580" width="4" height="5" rx="1" fill="#E06B9A" />
              <rect x="30" y="580" width="4" height="5" rx="1" fill="#E06B9A" />
              <rect x="85" y="430" width="4" height="5" rx="1" fill="#A85A9B" />
              <rect x="93" y="430" width="4" height="5" rx="1" fill="#A85A9B" />
              <rect x="155" y="340" width="4" height="5" rx="1" fill="#00D9FF" />

              <rect x="1845" y="470" width="4" height="5" rx="1" fill="#E06B9A" />
              <rect x="1853" y="470" width="4" height="5" rx="1" fill="#E06B9A" />
              <rect x="1845" y="550" width="4" height="5" rx="1" fill="#00D9FF" />
              <rect x="1853" y="550" width="4" height="5" rx="1" fill="#00D9FF" />
              <rect x="1790" y="450" width="4" height="5" rx="1" fill="#76509A" />
            </g>

            {/* TIER 4: 65% -> 100% SCROLL */}
            <g id="tier-4" className="city-window" style={{ opacity: tier4Opacity }}>
              <rect x="22" y="630" width="4" height="5" rx="1" fill="#00D9FF" />
              <rect x="30" y="630" width="4" height="5" rx="1" fill="#00D9FF" />
              <rect x="85" y="540" width="4" height="5" rx="1" fill="#76509A" />
              <rect x="93" y="540" width="4" height="5" rx="1" fill="#76509A" />

              <rect x="1845" y="610" width="4" height="5" rx="1" fill="#E06B9A" />
              <rect x="1853" y="610" width="4" height="5" rx="1" fill="#E06B9A" />
              <rect x="1790" y="570" width="4" height="5" rx="1" fill="#00D9FF" />

              {/* Vertical Retro Accent Lines */}
              <line x1="42" y1="130" x2="42" y2="490" stroke="#00D9FF" strokeWidth="1" strokeDasharray="5,10" opacity="0.5" />
              <line x1="1865" y1="140" x2="1865" y2="530" stroke="#E06B9A" strokeWidth="1" strokeDasharray="5,10" opacity="0.5" />
            </g>
          </g>
        </svg>
      </div>

      {/* 3. Nostalgic Sunset Glow & Twilight Ambient Diffusions */}
      <div
        className="hack-bg-ambient absolute inset-0"
        style={{
          opacity: sunsetAmbientGlow,
          transition: "opacity 0.5s ease-out",
        }}
      />

      {/* 4. Faint CRT Monitor Scanline Texture */}
      <div className="hack-bg-crt-scanlines absolute inset-0 pointer-events-none" />

      {/* 5. CRT Screen Edge Vignette for High UI Readability & Contrast */}
      <div className="hack-bg-vignette absolute inset-0 pointer-events-none" />
    </div>
  );
}