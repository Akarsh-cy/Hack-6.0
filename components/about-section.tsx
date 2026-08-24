"use client";

import { Users, Trophy, Clock, Layers } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";
import localFont from "next/font/local";
import CyberWindow from "@/components/cyber-window";

/* ========================================================================
   FONT
   ======================================================================== */

const Hacked_KerX = localFont({
  src: "../public/fonts/Hacked-KerX.ttf",
  variable: "--custom-font",
  fallback: ["monospace", "sans-serif"],
});

/* ========================================================================
   ABOUT SECTION
   ======================================================================== */

export default function AboutSection() {
  const stats = [
    {
      icon: Users,
      title: "500+",
      text: "Participants",
      accentColor: "#ff2d8d",
      exeName: "USERS_METRIC.EXE",
    },
    {
      icon: Trophy,
      title: "₹1,50,000",
      text: "Prize Pool",
      accentColor: "#22d3ee",
      exeName: "BOUNTY_POOL.EXE",
    },
    {
      icon: Clock,
      title: "48 HRS",
      text: "Coding Sprint",
      accentColor: "#22d3ee",
      exeName: "SPRINT_CLOCK.EXE",
    },
    {
      icon: Layers,
      title: "3 TRACKS",
      text: "Core Domains",
      accentColor: "#ff2d8d",
      exeName: "DOMAIN_STACK.EXE",
    },
  ];

  return (
      <motion.section
          id="about"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="relative py-24 px-4 sm:px-6"
      >
        <div className="container relative mx-auto max-w-6xl">
          {/* HEADER */}
          <div className="mb-16 text-center">
            <div className="relative inline-block">
              <h2
                  className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-[0.15em] uppercase text-white ${Hacked_KerX.className}`}
              >
                ABOUT <span className="text-[#ff2d8d]">HACK 6.0</span>
              </h2>
            </div>

            <div className="mx-auto mt-4 h-1 w-32 bg-gradient-to-r from-[#ff2d8d] via-[#a78bfa] to-[#22d3ee] shadow-[0_0_12px_#ff2d8d]" />

            <p className="mx-auto mt-5 max-w-2xl font-mono text-xs sm:text-sm md:text-base font-semibold text-[#ffffff]">
              Explore the core specifications, architecture, and deployment
              details behind the national hackathon.
            </p>
          </div>

          {/* MAIN GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* LEFT — ABOUT OVERVIEW WINDOW */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-7 flex flex-col"
            >
              <CyberWindow
                  title="SYSTEM_MANIFEST.EXE"
                  dropShadowColor="#ff2d8d"
                  className="h-full"
              >
                <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-gray-200 font-mono">
                  <div className="border-l-4 border-[#ff2d8d] pl-3 py-1 bg-white/5 border-y border-r border-white/10">
                    <p className="font-bold text-[#ff2d8d] uppercase text-[11px] tracking-wider">
                      &gt; INITIATING BRIEFING SEQUENCE
                    </p>
                  </div>

                  <p>
                    <strong className="text-white font-black bg-[#22d3ee]/10 px-1 py-0.5 border border-[#22d3ee]/40 text-[#22d3ee]">
                      HACK 6.0
                    </strong>{" "}
                    is the sixth edition of the premier national-level onsite hackathon
                    organized by the{" "}
                    <strong className="text-white">Computer Science Engineers&apos; Community (CSEC)</strong>{" "}
                    of the Department of CSE, NIT Hamirpur.
                  </p>

                  <p>
                    Over <strong className="text-white">48 continuous hours</strong>, builders, developers,
                    and designers gather to ideate, execute, and present solutions to
                    real-world problems, assisted by expert mentors and industry judges.
                  </p>

                  <p>
                    Whether you&apos;re an experienced hacker or writing your first
                    production pipeline, the platform is structured for all builders
                    ready to push the frontiers of software and innovation.
                  </p>
                </div>
              </CyberWindow>
            </motion.div>

            {/* RIGHT — 2x2 STAT WINDOWS */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4"
            >
              {stats.map((item) => {
                const Icon = item.icon;

                return (
                    <CyberWindow
                        key={item.exeName}
                        title={item.exeName}
                        dropShadowColor={item.accentColor}
                        className="h-full"
                    >
                      <div className="flex flex-col items-center justify-center text-center h-full">
                        {/* ICON BADGE */}
                        <div
                            style={{
                              boxShadow: `3px 3px 0px 0px ${item.accentColor}`,
                            }}
                            className="w-11 h-11 bg-white/5 border-2 border-white/20 flex items-center justify-center mb-3 shrink-0"
                        >
                          <Icon
                              className="w-5 h-5"
                              style={{ color: item.accentColor }}
                          />
                        </div>

                        <h3
                            className="font-black text-xl md:text-2xl tracking-tight"
                            style={{ color: item.accentColor }}
                        >
                          {item.title}
                        </h3>

                        <p className="font-mono text-xs font-bold text-gray-300 uppercase tracking-wider mt-1">
                          {item.text}
                        </p>
                      </div>
                    </CyberWindow>
                );
              })}
            </motion.div>
          </div>
        </div>
      </motion.section>
  );
}
