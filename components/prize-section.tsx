"use client";

import React, { useState, useEffect } from "react";
import {
  Trophy,
  Gift,
  Lightbulb,
  Hexagon,
  Gem,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import localFont from "next/font/local";
import CyberWindow from "@/components/cyber-window";

const Hacked_KerX = localFont({
  src: "../public/fonts/Hacked-KerX.ttf",
  variable: "--custom-font",
  fallback: ["monospace", "sans-serif"],
});

const Confetti = () => {
  const confettiPieces = Array.from({ length: 18 }).map((_, i) => {
    const size = Math.random() * 6 + 4;
    const left = Math.random() * 100;
    const animationDuration = Math.random() * 1.2 + 0.6;
    const animationDelay = Math.random() * 0.2;
    const colors = ["#ff2d8d", "#22d3ee", "#7C3AED", "#F472B6"];
    const color = colors[Math.floor(Math.random() * colors.length)];

    return (
        <motion.div
            key={i}
            initial={{ top: "-5%", left: `${left}%`, opacity: 0 }}
            animate={{
              top: "105%",
              left: `${left}%`,
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: animationDuration,
              delay: animationDelay,
              ease: "linear",
            }}
            style={{
              position: "absolute",
              width: size,
              height: size,
              backgroundColor: color,
              borderRadius: "50%",
              boxShadow: `0 0 10px ${color}`,
              zIndex: 10,
            }}
        />
    );
  });

  return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-none">
        {confettiPieces}
      </div>
  );
};

export default function PrizeSection() {
  const [sectionRef, sectionInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
    rootMargin: "50px 0px",
  });

  const [showGrandPrizeConfetti, setShowGrandPrizeConfetti] = useState(false);

  useEffect(() => {
    if (sectionInView) {
      setShowGrandPrizeConfetti(true);
      const hideTimer = setTimeout(() => {
        setShowGrandPrizeConfetti(false);
      }, 3500);
      return () => clearTimeout(hideTimer);
    }
  }, [sectionInView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const trackPrizes = [
    {
      id: "track-aiml",
      exeName: "TRACK_AIML.EXE",
      icon: Lightbulb,
      title: "AI/ML Track",
      amount: "₹30,000",
      color: "#22d3ee",
      description: "Outstanding performance and creative solutions in AI & Machine Learning",
      distribution: [
        { position: "1st", amount: "₹15,000" },
        { position: "2nd", amount: "₹10,000" },
        { position: "3rd", amount: "₹5,000" },
      ],
    },
    {
      id: "track-blockchain",
      exeName: "TRACK_BLOCKCHAIN.EXE",
      icon: Hexagon,
      title: "Blockchain Track",
      amount: "₹30,000",
      color: "#ff2d8d",
      description: "Exceptional decentralized applications and Web3 solutions",
      distribution: [
        { position: "1st", amount: "₹15,000" },
        { position: "2nd", amount: "₹10,000" },
        { position: "3rd", amount: "₹5,000" },
      ],
    },
    {
      id: "track-open",
      exeName: "TRACK_OPEN.EXE",
      icon: Gem,
      title: "Open Innovation Track",
      amount: "₹30,000",
      color: "#22d3ee",
      description: "Breakthrough ideas and creative hacks outside specialized tracks",
      distribution: [
        { position: "1st", amount: "₹15,000" },
        { position: "2nd", amount: "₹10,000" },
        { position: "3rd", amount: "₹5,000" },
      ],
    },
  ];

  const specialCategories = [
    {
      id: "special-girls",
      exeName: "CATEGORY_GIRLS.DLL",
      icon: Gift,
      title: "All Girls Team",
      amount: "₹10,000",
      color: "#ff2d8d",
      description: "Best hack developed by an all-female team.",
    },
    {
      id: "special-beginners",
      exeName: "CATEGORY_ROOKIE.DLL",
      icon: GraduationCap,
      title: "Beginners Team",
      amount: "₹10,000",
      color: "#22d3ee",
      description: "Best hack by a first-year beginner team.",
    },
  ];

  return (
      <section
          id="prizes"
          className="py-24 relative overflow-hidden text-white font-mono select-none bg-transparent"
      >
        <div ref={sectionRef} className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Section Header */}
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16 flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#211044]/80 border border-[#7C3AED]/40 text-[#22d3ee] text-xs font-mono uppercase tracking-widest backdrop-blur-md mb-4 shadow-[0_0_15px_rgba(124,58,237,0.25)]">
              <Sparkles className="w-3.5 h-3.5 text-[#ff2d8d]" />
              <span>District 03 // Bounties & Awards</span>
            </div>

            <h2
                className={`text-2xl sm:text-4xl md:text-5xl lg:text-6xl tracking-wider uppercase font-black ${Hacked_KerX.className}`}
            >
              <span className="text-white">PRIZE </span>
              <span className="text-[#ff2d8d] drop-shadow-[0_0_20px_rgba(255,45,141,0.6)]">POOL</span>
            </h2>

            <div className="mx-auto mt-4 h-1 w-32 bg-gradient-to-r from-[#ff2d8d] via-[#7C3AED] to-[#22d3ee] shadow-[0_0_12px_#ff2d8d]" />

            <p className="text-gray-300 text-xs sm:text-sm md:text-base mt-4 max-w-xl text-center">
              Compete, innovate, and claim your share of the bounty
            </p>
          </motion.div>

          {/* Main Layout */}
          <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          >
            {/* GRAND PRIZE WINDOW */}
            <motion.div
                variants={itemVariants}
                className="lg:col-span-6 flex flex-col h-full"
            >
              <div
                  onMouseEnter={() => setShowGrandPrizeConfetti(true)}
                  onMouseLeave={() => setShowGrandPrizeConfetti(false)}
                  className="h-full"
              >
                <CyberWindow
                    title="GRAND_PRIZE.EXE"
                    dropShadowColor="#ff2d8d"
                    enableTilt={true}
                    className="h-full"
                >
                  <div className="flex flex-col justify-between items-center text-center h-full relative z-10 py-2">
                    <div className="w-full">
                      <div className="w-14 h-14 sm:w-20 sm:h-20 bg-[#ff2d8d]/15 border-2 border-[#ff2d8d]/50 shadow-[3px_3px_0_#22d3ee] flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-300">
                        <Trophy className="w-7 h-7 sm:w-10 sm:h-10 text-[#ff2d8d] drop-shadow-[0_0_12px_#ff2d8d]" />
                      </div>

                      <h3 className="text-lg sm:text-2xl font-mono font-black mb-1 text-white tracking-wider uppercase">
                        GRAND CHAMPION
                      </h3>

                      <div className="text-3xl sm:text-5xl font-mono font-black text-[#ff2d8d] drop-shadow-[0_0_20px_rgba(255,45,141,0.6)] mb-3">
                        ₹40,000
                      </div>

                      <p className="text-gray-300 text-xs sm:text-sm max-w-sm mx-auto leading-relaxed mb-6 font-mono">
                        Awarded for overall highest score, technical excellence, and impact across all domains.
                      </p>
                    </div>

                    <div className="w-full grid grid-cols-3 gap-1 sm:gap-2 py-2 sm:py-3 px-2 sm:px-4 bg-[#080a1c] border border-white/10 text-center font-mono relative z-10 shadow-[inset_1px_1px_0_rgba(255,255,255,0.05)]">
                      <div className="border-r border-white/10 pr-1 sm:pr-2">
                        <span className="block text-[9px] sm:text-[10px] text-gray-400 font-bold uppercase">AI/ML</span>
                        <span className="text-xs sm:text-sm font-bold text-[#ff2d8d]">₹30,000</span>
                      </div>
                      <div className="border-r border-white/10 pr-1 sm:pr-2">
                        <span className="block text-[9px] sm:text-[10px] text-gray-400 font-bold uppercase">WEB3</span>
                        <span className="text-xs sm:text-sm font-bold text-[#22d3ee]">₹30,000</span>
                      </div>
                      <div>
                        <span className="block text-[9px] sm:text-[10px] text-gray-400 font-bold uppercase">OPEN</span>
                        <span className="text-xs sm:text-sm font-bold text-[#7C3AED]">₹30,000</span>
                      </div>
                    </div>

                    {showGrandPrizeConfetti && <Confetti />}
                  </div>
                </CyberWindow>
              </div>
            </motion.div>

            {/* TRACK PRIZES WINDOWS */}
            <motion.div
                variants={itemVariants}
                className="lg:col-span-6 flex flex-col gap-4 justify-between"
            >
              {trackPrizes.map((prize) => {
                const Icon = prize.icon;
                const isPink = prize.color === "#ff2d8d";

                return (
                    <CyberWindow
                        key={prize.id}
                        title={prize.exeName}
                        dropShadowColor={prize.color}
                        enableTilt={true}
                    >
                      <div className="flex items-start gap-4">
                        <div
                            className={`w-11 h-11 border-2 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${
                                isPink
                                    ? "bg-[#ff2d8d]/15 text-[#ff2d8d] border-[#ff2d8d]/40 shadow-[2px_2px_0_#22d3ee]"
                                    : "bg-[#22d3ee]/15 text-[#22d3ee] border-[#22d3ee]/40 shadow-[2px_2px_0_#ff2d8d]"
                            }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-baseline mb-1">
                            <h3 className="font-mono font-bold text-sm sm:text-base text-white uppercase tracking-wide">
                              {prize.title}
                            </h3>
                            <span
                                style={{ color: prize.color }}
                                className="font-mono font-black text-base sm:text-lg"
                            >
                              {prize.amount}
                            </span>
                          </div>

                          <p className="font-mono text-xs text-gray-300 leading-tight mb-2.5">
                            {prize.description}
                          </p>

                          <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
                            {prize.distribution.map((dist, i) => (
                                <span
                                    key={i}
                                    className="px-2 py-0.5 bg-[#080a1c] text-gray-300 font-semibold border border-white/10"
                                >
                                  {dist.position}: <span style={{ color: prize.color }}>{dist.amount}</span>
                                </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CyberWindow>
                );
              })}
            </motion.div>
          </motion.div>

          {/* SPECIAL CATEGORIES */}
          <div className="mt-12">
            <div className="text-center mb-6">
              <span className="inline-block px-3.5 py-1 bg-[#080B24] border border-[#ff2d8d]/40 text-[#ff2d8d] font-mono text-xs font-bold uppercase tracking-wider shadow-[0_0_12px_rgba(255,45,141,0.2)]">
                SPECIAL CATEGORIES
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
              {specialCategories.map((prize) => {
                const Icon = prize.icon;
                const isPink = prize.color === "#ff2d8d";

                return (
                    <CyberWindow
                        key={prize.id}
                        title={prize.exeName}
                        dropShadowColor={prize.color}
                        enableTilt={true}
                    >
                      <div className="flex items-center gap-4">
                        <div
                            className={`w-11 h-11 border-2 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${
                                isPink
                                    ? "bg-[#ff2d8d]/15 text-[#ff2d8d] border-[#ff2d8d]/40 shadow-[2px_2px_0_#22d3ee]"
                                    : "bg-[#22d3ee]/15 text-[#22d3ee] border-[#22d3ee]/40 shadow-[2px_2px_0_#ff2d8d]"
                            }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-baseline mb-1">
                            <h3 className="font-mono font-bold text-sm sm:text-base text-white uppercase tracking-wide">
                              {prize.title}
                            </h3>
                            <span
                                style={{ color: prize.color }}
                                className="font-mono font-black text-base sm:text-lg"
                            >
                              {prize.amount}
                            </span>
                          </div>

                          <p className="font-mono text-xs text-gray-300 leading-tight">
                            {prize.description}
                          </p>
                        </div>
                      </div>
                    </CyberWindow>
                );
              })}
            </div>
          </div>
        </div>
      </section>
  );
}