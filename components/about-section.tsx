"use client";

import { Users, Trophy, Clock, Layers, Sparkles } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";
import localFont from "next/font/local";
import CyberWindow from "@/components/cyber-window";

const Hacked_KerX = localFont({
  src: "../public/fonts/Hacked-KerX.ttf",
  variable: "--custom-font",
  fallback: ["monospace", "sans-serif"],
});

export default function AboutSection() {
  const stats = [
    {
      exeName: "USERS_METRIC.EXE",
      icon: Users,
      title: "500+",
      text: "Participants",
      accentColor: "#22d3ee",
    },
    {
      exeName: "BOUNTY_POOL.EXE",
      icon: Trophy,
      title: "₹1.5L",
      text: "Prize Pool",
      accentColor: "#ff2d8d",
    },
    {
      exeName: "TIME_LIMIT.EXE",
      icon: Clock,
      title: "48 HRS",
      text: "Coding Sprint",
      accentColor: "#22d3ee",
    },
    {
      exeName: "TRACKS_CORE.EXE",
      icon: Layers,
      title: "3 TRACKS",
      text: "Core Domains",
      accentColor: "#ff2d8d",
    },
  ];

  return (
      <motion.section
          id="about"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="relative pt-16 pb-24 px-4 sm:px-6 bg-transparent"
      >
        {/* Top Atmospheric Glow Bridging from Hero */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[75vw] h-48 bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.18),rgba(255,45,141,0.08)_50%,transparent_70%)] blur-3xl pointer-events-none" />

        <div className="container relative mx-auto max-w-6xl">
          {/* Section Header */}
          <div className="mb-16 text-center">
            {/* Retro District Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#211044]/80 border border-[#7C3AED]/40 text-[#22d3ee] text-xs font-mono uppercase tracking-widest backdrop-blur-md mb-4 shadow-[0_0_15px_rgba(124,58,237,0.25)]">
              <Sparkles className="w-3.5 h-3.5 text-[#ff2d8d]" />
              <span>District 01 // Overview</span>
            </div>

            <div className="relative">
              <h2
                  className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-[0.15em] uppercase text-white ${Hacked_KerX.className}`}
              >
                ABOUT <span className="text-[#ff2d8d] drop-shadow-[0_0_20px_rgba(255,45,141,0.6)]">HACK 6.0</span>
              </h2>
            </div>

            <div className="mx-auto mt-4 h-1 w-32 bg-gradient-to-r from-[#ff2d8d] via-[#7C3AED] to-[#22d3ee] shadow-[0_0_12px_#ff2d8d]" />

            <p className="mx-auto mt-5 max-w-2xl font-mono text-xs sm:text-sm md:text-base text-gray-300">
              Explore the core specifications, architecture, and deployment details behind the national hackathon.
            </p>
          </div>

          {/* Main Grid — Restoring Retro Computer Window UI */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left — SYSTEM_MANIFEST.EXE Window */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-7 flex flex-col"
            >
              <CyberWindow
                  title="SYSTEM_MANIFEST.EXE"
                  dropShadowColor="#ff2d8d"
                  enableTilt={true}
                  className="h-full"
              >
                <div className="flex flex-col justify-between h-full space-y-6">
                  <div>
                    <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-white/10">
                      <span className="w-2.5 h-2.5 bg-[#ff2d8d] shadow-[0_0_8px_#ff2d8d]" />
                      <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#22d3ee]">
                        MISSION BRIEFING // SPECIFICATION
                      </span>
                    </div>

                    <div className="space-y-4 text-xs sm:text-sm md:text-base leading-relaxed text-gray-200 font-mono">
                      <p>
                        <strong className="text-white font-bold bg-[#7C3AED]/20 px-2 py-0.5 border border-[#7C3AED]/40 text-[#22d3ee]">
                          HACK 6.0
                        </strong>{" "}
                        is the sixth edition of the premier national-level onsite hackathon organized by the{" "}
                        <strong className="text-white">Computer Science Engineers&apos; Community (CSEC)</strong>{" "}
                        of the Department of CSE, NIT Hamirpur.
                      </p>

                      <p>
                        Over <strong className="text-white">48 continuous hours</strong>, builders, developers, and designers gather to ideate, execute, and present solutions to real-world problems, assisted by expert mentors and industry judges.
                      </p>

                      <p>
                        Whether you&apos;re an experienced hacker or writing your first production pipeline, the platform is structured for all builders ready to push the frontiers of software and innovation.
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-gray-400">
                    <span className="text-[#22d3ee] flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#22d3ee] animate-pulse" />
                      STATUS: ACTIVE_NODE
                    </span>
                    <span>LOCATION: NIT HAMIRPUR, HP</span>
                  </div>
                </div>
              </CyberWindow>
            </motion.div>

            {/* Right — 4 Retro Cyber Stat Windows */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {stats.map((item) => {
                const Icon = item.icon;
                const isPink = item.accentColor === "#ff2d8d";

                return (
                    <div key={item.text} className="h-full">
                      <CyberWindow
                          title={item.exeName}
                          dropShadowColor={item.accentColor}
                          enableTilt={true}
                          className="h-full"
                      >
                        <div className="flex flex-col items-center justify-center text-center py-2 h-full">
                          {/* Glowing Icon */}
                          <div
                              className={`w-11 h-11 border-2 flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110 ${
                                  isPink
                                      ? "bg-[#ff2d8d]/15 text-[#ff2d8d] border-[#ff2d8d]/40 shadow-[2px_2px_0_#22d3ee]"
                                      : "bg-[#22d3ee]/15 text-[#22d3ee] border-[#22d3ee]/40 shadow-[2px_2px_0_#ff2d8d]"
                              }`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>

                          <h3
                              className={`font-black text-2xl sm:text-3xl tracking-tight font-mono mb-1 ${
                                  isPink
                                      ? "text-[#ff2d8d] drop-shadow-[0_0_10px_rgba(255,45,141,0.5)]"
                                      : "text-[#22d3ee] drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]"
                              }`}
                          >
                            {item.title}
                          </h3>

                          <p className="font-mono text-xs font-bold text-gray-300 uppercase tracking-wider">
                            {item.text}
                          </p>
                        </div>
                      </CyberWindow>
                    </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </motion.section>
  );
}