"use client";

import React, { useRef, useMemo } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useInView } from "react-intersection-observer";
import localFont from "next/font/local";
import {
  Zap,
  Hourglass,
  Search,
  Rocket,
  Code2,
  PackageCheck,
  Trophy,
  Navigation,
} from "lucide-react";
import CyberWindow from "@/components/cyber-window";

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
        { id: 5, x: -10, y: -30, scale: 1.2, duration: 1.4, delay: 0.3, color: "#7C3AED" },
        { id: 6, x: 12, y: -28, scale: 0.6, duration: 0.9, delay: 0.5, color: "#F472B6" },
      ],
      []
  );

  return (
      <div className="relative w-8 h-8 flex items-center justify-center pointer-events-none">
        <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.5, 0.9, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute w-12 h-12 rounded-full bg-gradient-to-r from-[#ff2d8d] via-[#7C3AED] to-[#22d3ee] blur-md"
        />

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
            className="relative z-10 w-4 h-4 rounded-full bg-white flex items-center justify-center"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] animate-pulse" />
        </motion.div>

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
                className="absolute w-1.5 h-1.5 rounded-full pointer-events-none"
            />
        ))}
      </div>
  );
};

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
      exeName: "PHASE_01.EXE",
      step: "01",
      date: "February 21, 2025",
      title: "Registration Opens",
      description: "Sign up and secure your spot for HACK 6.0",
      accentColor: "#22d3ee",
      icon: Zap,
    },
    {
      exeName: "PHASE_02.EXE",
      step: "02",
      date: "March 21, 2025",
      title: "Registration Closes",
      description: "Last day to register for the national hackathon",
      accentColor: "#ff2d8d",
      icon: Hourglass,
    },
    {
      exeName: "PHASE_03.EXE",
      step: "03",
      date: "March 22, 2025",
      title: "Screening Round",
      description: "Screening round and team shortlisting review",
      accentColor: "#22d3ee",
      icon: Search,
    },
    {
      exeName: "PHASE_04.EXE",
      step: "04",
      date: "April 4, 2025",
      title: "Hackathon Kickoff",
      description: "Opening ceremony and hacking begins onsite at NIT Hamirpur",
      accentColor: "#ff2d8d",
      icon: Rocket,
    },
    {
      exeName: "PHASE_05.EXE",
      step: "05",
      date: "April 4-5, 2025",
      title: "Hacking Period",
      description: "48 continuous hours of coding, building, and rapid prototyping",
      accentColor: "#22d3ee",
      icon: Code2,
    },
    {
      exeName: "PHASE_06.EXE",
      step: "06",
      date: "April 5, 2025",
      title: "Project Submission",
      description: "Final commits and project repository submission",
      accentColor: "#ff2d8d",
      icon: PackageCheck,
    },
    {
      exeName: "PHASE_07.EXE",
      step: "07",
      date: "April 6, 2025",
      title: "Judging & Results",
      description: "Live project evaluation, demonstrations, and winner announcements",
      accentColor: "#22d3ee",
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
      <section id="timeline" className="py-24 relative font-mono select-none text-white bg-transparent">
        <motion.div
            ref={ref}
            className="container mx-auto px-4 max-w-6xl"
            variants={container}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div variants={itemVariant} className="text-center mb-16 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#211044]/80 border border-[#7C3AED]/40 text-[#22d3ee] text-xs font-mono uppercase tracking-widest backdrop-blur-md mb-4 shadow-[0_0_15px_rgba(124,58,237,0.25)]">
              <Navigation className="w-3.5 h-3.5 text-[#ff2d8d]" />
              <span>District 02 // Route & Schedule</span>
            </div>

            <h2
                className={`text-2xl sm:text-4xl md:text-5xl lg:text-6xl tracking-wider uppercase font-black ${Hacked_KerX.className}`}
            >
              <span className="text-white">EVENT </span>
              <span className="text-[#ff2d8d] drop-shadow-[0_0_20px_rgba(255,45,141,0.6)]">TIMELINE</span>
            </h2>

            <div className="mx-auto mt-4 h-1 w-32 bg-gradient-to-r from-[#ff2d8d] via-[#7C3AED] to-[#22d3ee] shadow-[0_0_12px_#ff2d8d]" />

            <p className="text-gray-300 text-xs sm:text-sm md:text-base mt-4 max-w-xl text-center">
              Navigate through the key milestones of the hackathon schedule
            </p>
          </motion.div>

          {/* Timeline Track Container */}
          <div ref={containerRef} className="relative max-w-5xl mx-auto py-8">
            {/* Ambient Track Backing with Neon Hue */}
            <div className="absolute left-4 sm:left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#ff2d8d]/30 via-[#7C3AED]/20 to-[#22d3ee]/30 transform md:-translate-x-1/2" />

            {/* Glowing Aurora Progress Line */}
            <motion.div
                className="absolute left-4 sm:left-6 md:left-1/2 top-0 w-[3px] bg-gradient-to-b from-[#ff2d8d] via-[#7C3AED] to-[#22d3ee] origin-top z-10 transform md:-translate-x-1/2 shadow-[0_0_15px_#22d3ee,0_0_25px_#ff2d8d]"
                style={{ height: timelineHeight }}
            />

            {/* Particle Sparkle Fountain Head */}
            <motion.div
                className="absolute left-4 sm:left-6 md:left-1/2 -translate-x-1/2 z-20 pointer-events-none"
                style={{ top: cometTop }}
            >
              <SparkleEmitter />
            </motion.div>

            {timelineEvents.map((event, index) => {
              const Icon = event.icon;
              const isLeft = index % 2 === 0;
              const isPink = event.accentColor === "#ff2d8d";

              return (
                  <div key={index} className="relative mb-12 md:mb-16 last:mb-0">
                    {/* Node Milestone Circle */}
                    <div
                        style={{
                          boxShadow: `0 0 14px ${event.accentColor}`,
                          borderColor: event.accentColor,
                        }}
                        className="absolute left-4 sm:left-6 md:left-1/2 top-6 w-4 h-4 bg-[#080B24] border-2 rounded-full transform -translate-x-1/2 z-20 flex items-center justify-center transition-all duration-300"
                    >
                      <div
                          style={{ backgroundColor: event.accentColor }}
                          className="w-1.5 h-1.5 rounded-full"
                      />
                    </div>

                    {/* Alternating Grid Layout */}
                    <div
                        className={`flex flex-col md:flex-row items-stretch ${
                            isLeft ? "md:flex-row" : "md:flex-row-reverse"
                        }`}
                    >
                      <div className="hidden md:block md:w-1/2" />
                      <div
                          className={`pl-10 sm:pl-14 md:pl-0 md:w-1/2 ${
                              isLeft ? "md:pl-10" : "md:pr-10"
                          }`}
                      >
                        <motion.div
                            variants={itemVariant}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 0.5 }}
                        >
                          <CyberWindow
                              title={event.exeName}
                              dropShadowColor={event.accentColor}
                              enableTilt={true}
                          >
                            <div className="flex items-start gap-4">
                              {/* Glowing Icon */}
                              <div
                                  className={`w-11 h-11 border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${
                                      isPink
                                          ? "bg-[#ff2d8d]/15 text-[#ff2d8d] border-[#ff2d8d]/40 shadow-[2px_2px_0_#22d3ee]"
                                          : "bg-[#22d3ee]/15 text-[#22d3ee] border-[#22d3ee]/40 shadow-[2px_2px_0_#ff2d8d]"
                                  }`}
                              >
                                <Icon className="w-5 h-5" />
                              </div>

                              {/* Content Details */}
                              <div className="flex-1 min-w-0">
                                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1.5">
                                  <h3 className="font-mono font-bold text-sm sm:text-base text-white tracking-wide">
                                    {event.title}
                                  </h3>
                                  <span
                                      style={{ color: event.accentColor }}
                                      className="font-mono font-semibold text-xs sm:text-sm tracking-wider whitespace-nowrap"
                                  >
                                    {event.date}
                                  </span>
                                </div>

                                <p className="font-mono text-xs sm:text-sm text-gray-300 leading-relaxed">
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