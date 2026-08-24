"use client";

import React, { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";

export default function HackBackground() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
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

  // Floating ambient neon dust particles spanning the full viewport
  const particles = useMemo(() => {
    return Array.from({ length: 24 }).map((_, i) => ({
      id: i,
      left: (i * 4.3 + 2) % 96,
      top: (i * 7.7 + 5) % 94,
      size: (i % 3) + 2,
      duration: 6 + (i % 5) * 2,
      delay: (i % 6) * 0.8,
      color:
        i % 3 === 0
          ? "#ff2d8d"
          : i % 3 === 1
          ? "#22d3ee"
          : "#7C3AED",
    }));
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050718]"
      aria-hidden="true"
    >
      {/* 1. Continuous Deep Midnight Navy & Twilight Base */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050718] via-[#080B24] to-[#050718] opacity-95" />

      {/* 2. Seamless Ambient Neon Glow Sources (Floating City Light Pools) */}
      <div
        className="absolute -top-[10%] -left-[10%] w-[65vw] h-[65vw] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.18)_0%,transparent_70%)] blur-3xl pointer-events-none transition-transform duration-700 ease-out"
        style={{
          transform: `translateY(${scrollY * 0.12}px)`,
        }}
      />
      <div
        className="absolute top-[25%] -right-[15%] w-[60vw] h-[60vw] rounded-full bg-[radial-gradient(circle,rgba(255,45,141,0.14)_0%,transparent_70%)] blur-3xl pointer-events-none transition-transform duration-700 ease-out"
        style={{
          transform: `translateY(${scrollY * -0.08}px)`,
        }}
      />
      <div
        className="absolute top-[55%] -left-[10%] w-[55vw] h-[55vw] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.12)_0%,transparent_70%)] blur-3xl pointer-events-none transition-transform duration-700 ease-out"
        style={{
          transform: `translateY(${scrollY * 0.09}px)`,
        }}
      />
      <div
        className="absolute top-[80%] -right-[10%] w-[50vw] h-[50vw] rounded-full bg-[radial-gradient(circle,rgba(244,114,182,0.12)_0%,transparent_70%)] blur-3xl pointer-events-none"
      />

      {/* 3. Subtle Cybernetic Perspective Grid (Very faint dark navy/cyan) */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.4) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.4) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          transform: `translateY(${scrollY * 0.05}px)`,
        }}
      />

      {/* 4. Drifting Neon Dust Specks */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0.2, y: 0 }}
          animate={{
            opacity: [0.2, 0.8, 0.2],
            y: [-15, 15, -15],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            boxShadow: `0 0 10px ${p.color}, 0 0 18px ${p.color}`,
          }}
          className="absolute rounded-full pointer-events-none"
        />
      ))}

      {/* 5. Smooth Vignette for Cinematic Depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(5,7,24,0.7)_100%)] pointer-events-none" />
    </div>
  );
}