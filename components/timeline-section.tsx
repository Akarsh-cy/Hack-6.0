"use client";

import React, { useRef, useMemo } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useInView } from "react-intersection-observer";
import localFont from "next/font/local";
import CyberWindow from "@/components/cyber-window";
import {
  Zap,
  Hourglass,
  Search,
  Rocket,
  Code2,
  Trophy,
} from "lucide-react";

/* ========================================================================
   FONT & CONSTANTS
   ======================================================================== */

const Hacked_KerX = localFont({
  src: "../public/fonts/Hacked-KerX.ttf",
  variable: "--custom-font",
  fallback: ["monospace", "sans-serif"],
});

/* ========================================================================
   MAGICAL ORB & SPARKLE FOUNTAIN HEAD
   ======================================================================== */

const SparkleEmitter = () => {
  const particles = useMemo(
    () => [
      { id: 1, x: -16, y: -18, scale: 0.9, duration: 1.1, delay: 0.0, color: "#22d3ee" },
      { id: 2, x: 18, y: -20, scale: 1.1, duration: 1.3, delay: 0.2, color: "#ff2d8d" },
      { id: 3, x: -24, y: 8, scale: 0.7, duration: 1.0, delay: 0.4, color: "#ffffff" },
      { id: 4, x: 22, y: 12, scale: 0.8, duration: 1.2, delay: 0.1, color: "#22d3ee" },
      { id: 5, x: -10, y: -30, scale: 1.2, duration: 1.4, delay: 0.3, color: "#a78bfa" },
      { id: 6, x: 12, y: -28, scale: 0.6, duration: 0.9, delay: 0.5, color: "#ffd319" },
      { id: 7, x: -20, y: -8, scale: 0.8, duration: 1.15, delay: 0.15, color: "#ff2d8d" },
      { id: 8, x: 16, y: -10, scale: 1.0, duration: 1.25, delay: 0.35, color: "#22d3ee" },
    ],
    []
  );

  return (
    <div className="relative w-8 h-8 flex items-center justify-center pointer-events-none">
      {/* Outer Multi-layered Aurora Aura */}
      <motion.div
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.5, 0.9, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute w-12 h-12 rounded-full bg-gradient-to-r from-[#ff2d8d] via-[#a78bfa] to-[#22d3ee] blur-md"
      />

      {/* Pulsing Core Plasma Orb */}
      <motion.div
        animate={{
          boxShadow: [
            "0 0 12px #22d3ee, 0 0 24px #ff2d8d",
            "0 0 20px #ff2d8d, 0 0 35px #22d3ee",
            "0 0 12px #22d3ee, 0 0 24px #ff2d8d",
          ],
        }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative z-10 w-4 h-4 rounded-full bg-white border-2 border-[#1e1e2f] flex items-center justify-center"
      >
        <div className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] animate-pulse" />
      </motion.div>

      {/* Floating Sparkle Particles Emitted in Real-time */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            scale: [0, p.scale, p.scale * 0.5, 0],
            x: [0, p.x * 0.5, p.x],
            y: [0, p.y * 0.5, p.y],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeOut",
          }}
          style={{
            backgroundColor: p.color,
            boxShadow: `0 0 8px ${p.color}, 0 0 14px ${p.color}`,
          }}
          className="absolute w-2 h-2 rotate-45 pointer-events-none"
        />
      ))}
    </div>
  );
};

/* ========================================================================
   TIMELINE SECTION
   ======================================================================== */

export default function TimelineSection() {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 18,
    restDelta: 0.001,
  });

  const timelineHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);
  const cometTop = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  const timelineEvents = [
    {
      file: "PHASE_01.EXE",
      date: "01 SEP 2026",
      title: "Registration Open",
      description: "Ready, Set, Code!!",
      accentColor: "#22d3ee",
      icon: Zap,
    },
    {
      file: "PHASE_02.EXE",
      date: "01 OCT 2026",
      title: "Registration Closes",
      description: "Registration closes for all participants",
      accentColor: "#ff2d8d",
      icon: Hourglass,
    },
    {
      file: "PHASE_03.EXE",
      date: "05 OCT 2026",
      title: "Internal Screening Results",
      description: "Internal screening results announcement",
      accentColor: "#22d3ee",
      icon: Search,
    },
    {
      file: "PHASE_04.EXE",
      date: "09 OCT 2026",
      title: "Start of HACK 6.0 (Day 0)",
      description: "Opening ceremony & event kickoff",
      accentColor: "#ff2d8d",
      icon: Rocket,
    },
    {
      file: "PHASE_05.EXE",
      date: "10 OCT 2026",
      title: "Day 1",
      description: "Main hacking, building & workshops",
      accentColor: "#22d3ee",
      icon: Code2,
    },
    {
      file: "PHASE_06.EXE",
      date: "11 OCT 2026",
      title: "Day 2",
      description: "Final phase, project submission & judging",
      accentColor: "#ff2d8d",
      icon: Trophy,
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const itemVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="timeline" className="py-20 relative font-mono select-none text-white">
      <motion.div
        ref={ref}
        className="container mx-auto px-4 max-w-6xl"
        variants={container}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {/* Section Header */}
        <motion.div variants={itemVariant} className="text-center mb-16 flex flex-col items-center">
          <div className="relative mb-3 inline-block">
            <div className="absolute inset-0 bg-[#ff2d8d] translate-x-1 translate-y-1"></div>
            <div className="relative bg-white text-black px-4 py-1 text-xs md:text-sm font-bold tracking-widest border-2 border-black flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#9333ea] inline-block"></span>
              DIRECTORY_02 // TIMELINE
            </div>
          </div>

          <h2
            className={`text-4xl md:text-6xl tracking-wider uppercase font-black ${Hacked_KerX.className}`}
          >
            <span className="text-white drop-shadow-[2px_2px_0px_#22d3ee]">EVENT </span>
            <span className="text-[#ff2d8d] drop-shadow-[2px_2px_0px_#22d3ee]">TIMELINE</span>
          </h2>
          <p className="text-gray-300 text-xs md:text-sm mt-3 tracking-widest uppercase">
            Execute schedule according to project timeline
          </p>
        </motion.div>

        {/* Timeline Track Container */}
        <div ref={containerRef} className="relative max-w-5xl mx-auto py-8">
          {/* Ambient Track Backing with Neon Hue */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#ff2d8d]/30 via-[#a78bfa]/20 to-[#22d3ee]/30 transform md:-translate-x-1/2" />

          {/* Magical Aurora Progress Line */}
          <motion.div
            className="absolute left-6 md:left-1/2 top-0 w-[3px] bg-gradient-to-b from-[#ff2d8d] via-[#a78bfa] to-[#22d3ee] origin-top z-10 transform md:-translate-x-1/2 shadow-[0_0_15px_#22d3ee,0_0_25px_#ff2d8d]"
            style={{ height: timelineHeight }}
          />

          {/* Magical Particle Sparkle Fountain Head */}
          <motion.div
            className="absolute left-6 md:left-1/2 -translate-x-1/2 z-20 pointer-events-none"
            style={{ top: cometTop }}
          >
            <SparkleEmitter />
          </motion.div>

          {timelineEvents.map((event, index) => {
            const Icon = event.icon;
            const isLeft = index % 2 === 0;

            return (
              <div key={index} className="relative mb-14 md:mb-20 last:mb-0">
                {/* Node Milestone Diamond */}
                <div
                  style={{
                    boxShadow: `0 0 10px ${event.accentColor}`,
                    borderColor: event.accentColor,
                  }}
                  className="absolute left-6 md:left-1/2 top-6 w-4 h-4 bg-[#1e1e2f] border-2 transform -translate-x-1/2 rotate-45 z-20 flex items-center justify-center transition-all duration-300"
                >
                  <div
                    style={{ backgroundColor: event.accentColor }}
                    className="w-1.5 h-1.5"
                  />
                </div>

                {/* Alternating Grid Layout */}
                <div
                  className={`flex flex-col md:flex-row items-stretch ${isLeft ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                >
                  <div className="hidden md:block md:w-1/2" />
                  <div
                    className={`pl-14 md:pl-0 md:w-1/2 ${isLeft ? "md:pl-10" : "md:pr-10"
                      }`}
                  >
                    <motion.div
                      variants={itemVariant}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-60px" }}
                    >
                      <CyberWindow title={event.file} dropShadowColor={event.accentColor}>
                        <div className="flex items-start gap-4">
                          {/* Icon Badge */}
                          <div
                            style={{ boxShadow: `3px 3px 0px 0px ${event.accentColor}` }}
                            className="w-11 h-11 bg-white/5 border border-white/15 flex items-center justify-center shrink-0"
                          >
                            <Icon
                              className="w-5 h-5"
                              style={{ color: event.accentColor }}
                            />
                          </div>

                          {/* Content Details */}
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                              <h3 className="font-mono font-black text-sm sm:text-base text-white uppercase tracking-tight truncate">
                                {event.title}
                              </h3>
                              <span
                                style={{ color: event.accentColor }}
                                className="font-mono font-black text-xs sm:text-sm tracking-wider whitespace-nowrap"
                              >
                                {event.date}
                              </span>
                            </div>

                            <p className="font-mono text-xs sm:text-[13px] text-gray-400 leading-relaxed">
                              {event.description}
                            </p>
                          </div>
                        </div>
                      </CyberWindow>
                    </motion.div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
