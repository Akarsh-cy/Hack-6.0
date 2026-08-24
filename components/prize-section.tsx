"use client";

import React, { useState, useEffect } from "react";
import {
  Trophy,
  Gift,
  Lightbulb,
  Hexagon,
  Gem,
  GraduationCap,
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

const crtBootVariants = {
  hidden: {
    scaleY: 0.02,
    opacity: 0,
    filter: "brightness(3) blur(2px)",
  },
  visible: {
    scaleY: 1,
    opacity: 1,
    filter: "brightness(1) blur(0px)",
    transition: {
      scaleY: {
        duration: 0.35,
        ease: [0.16, 1, 0.3, 1],
      },
      opacity: {
        duration: 0.15,
      },
      filter: {
        duration: 0.5,
        delay: 0.15,
      },
    },
  },
};

const Confetti = () => {
  const confettiPieces = Array.from({ length: 15 }).map((_, i) => {
    const size = Math.random() * 6 + 4;
    const left = Math.random() * 100;
    const animationDuration = Math.random() * 1 + 0.5;
    const animationDelay = Math.random() * 0.2;
    const colors = ["#ff2d8d", "#22d3ee", "#a78bfa", "#ffd319"];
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
              boxShadow: `0 0 8px ${color}`,
              zIndex: 10,
            }}
        />
    );
  });

  return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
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

  const [forcedVisible, setForcedVisible] = useState(false);
  const [showGrandPrizeConfetti, setShowGrandPrizeConfetti] = useState(false);
  const [hasTriggeredInitialConfetti, setHasTriggeredInitialConfetti] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setForcedVisible(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if ((sectionInView || forcedVisible) && !hasTriggeredInitialConfetti) {
      setShowGrandPrizeConfetti(true);
      setHasTriggeredInitialConfetti(true);
      const hideTimer = setTimeout(() => {
        setShowGrandPrizeConfetti(false);
      }, 3000);
      return () => clearTimeout(hideTimer);
    }
  }, [sectionInView, forcedVisible, hasTriggeredInitialConfetti]);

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
      icon: Lightbulb,
      title: "AI/ML Track",
      amount: "₹30,000",
      color: "#22d3ee",
      filename: "TRACK_AIML.EXE",
      description: "Outstanding performance and creative solutions in AI & Machine Learning",
      distribution: [
        { position: "1st", amount: "₹15,000" },
        { position: "2nd", amount: "₹10,000" },
        { position: "3rd", amount: "₹5,000" },
      ],
    },
    {
      id: "track-blockchain",
      icon: Hexagon,
      title: "Blockchain Track",
      amount: "₹30,000",
      color: "#ff2d8d",
      filename: "TRACK_BLOCKCHAIN.EXE",
      description: "Exceptional decentralized applications and Web3 solutions",
      distribution: [
        { position: "1st", amount: "₹15,000" },
        { position: "2nd", amount: "₹10,000" },
        { position: "3rd", amount: "₹5,000" },
      ],
    },
    {
      id: "track-open",
      icon: Gem,
      title: "Open Innovation Track",
      amount: "₹30,000",
      color: "#22d3ee",
      filename: "TRACK_OPEN.EXE",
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
      icon: Gift,
      title: "All Girls Team",
      amount: "₹10,000",
      color: "#ff2d8d",
      filename: "CATEGORY_GIRLS.DLL",
      description: "Best hack developed by an all-female team.",
    },
    {
      id: "special-beginners",
      icon: GraduationCap,
      title: "Beginners Team",
      amount: "₹10,000",
      color: "#22d3ee",
      filename: "CATEGORY_BEGINNERS.DLL",
      description: "Best hack by a first-year beginner team.",
    },
  ];

  return (
      <section
          id="prizes"
          className="py-16 md:py-24 relative overflow-hidden text-white font-mono select-none"
      >
        <div ref={sectionRef} className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Section Header */}
          <motion.div
              variants={crtBootVariants}
              initial="hidden"
              animate={sectionInView || forcedVisible ? "visible" : "hidden"}
              className="text-center mb-12 md:mb-16 flex flex-col items-center"
          >
            {/* Retro Directory Tag Header */}
            <div className="relative mb-3 inline-block">
              <div className="absolute inset-0 bg-[#ff2d8d] translate-x-1 translate-y-1"></div>
              <div className="relative bg-white text-black px-4 py-1 text-xs md:text-sm font-bold tracking-widest border-2 border-black flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#9333ea] inline-block"></span>
                DIRECTORY_03 // PRIZES
              </div>
            </div>

            <h2
                className={`text-4xl md:text-6xl tracking-wider uppercase font-black ${Hacked_KerX.className}`}
            >
              <span className="text-white drop-shadow-[2px_2px_0px_#22d3ee]">PRIZE </span>
              <span className="text-[#ff2d8d] drop-shadow-[2px_2px_0px_#22d3ee]">POOL</span>
            </h2>

            <p className="text-gray-300 text-xs sm:text-sm mt-3 tracking-widest uppercase">
              Compete, innovate, and claim your share of the bounty
            </p>
          </motion.div>

          {/* Main Layout */}
          <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={sectionInView || forcedVisible ? "visible" : "hidden"}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          >
            {/* GRAND PRIZE */}
            <motion.div
                variants={itemVariants}
                className="lg:col-span-6 flex flex-col h-full"
            >
              <div
                  className="h-full relative"
                  onMouseEnter={() => setShowGrandPrizeConfetti(true)}
                  onMouseLeave={() => setShowGrandPrizeConfetti(false)}
              >
                <CyberWindow
                    title="GRAND_PRIZE.EXE"
                    dropShadowColor="#ff2d8d"
                    className="h-full"
                >
                  <div className="flex-1 flex flex-col justify-between items-center text-center h-full">
                    <div>
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#2b0845] border-2 border-[#ff2d8d] shadow-[4px_4px_0px_0px_#22d3ee] flex items-center justify-center mx-auto mb-4">
                        <Trophy className="w-8 h-8 sm:w-10 sm:h-10 text-[#22d3ee] drop-shadow-[0_0_8px_#22d3ee]" />
                      </div>

                      <h2 className="text-xl sm:text-2xl font-mono font-black mb-1 text-white tracking-wider uppercase">
                        GRAND CHAMPION
                      </h2>

                      <div className="text-4xl sm:text-5xl font-mono font-black bg-gradient-to-r from-[#ff2d8d] via-[#7c3aed] to-[#22d3ee] bg-clip-text text-transparent mb-3">
                        ₹40,000
                      </div>

                      <p className="text-gray-300 text-xs sm:text-sm max-w-sm mx-auto leading-relaxed mb-6 font-mono">
                        Awarded for overall highest score, technical excellence, and impact across all domains.
                      </p>
                    </div>

                    <div className="w-full grid grid-cols-3 gap-2 py-2.5 px-3 bg-white/5 border-2 border-white/15 text-center font-mono">
                      <div className="border-r border-white/10 pr-1">
                        <span className="block text-[9px] text-gray-400 font-bold">AI/ML</span>
                        <span className="text-xs sm:text-sm font-bold text-[#ff2d8d]">₹30,000</span>
                      </div>
                      <div className="border-r border-white/10 pr-1">
                        <span className="block text-[9px] text-gray-400 font-bold">WEB3</span>
                        <span className="text-xs sm:text-sm font-bold text-[#00c2cb]">₹30,000</span>
                      </div>
                      <div>
                        <span className="block text-[9px] text-gray-400 font-bold">OPEN</span>
                        <span className="text-xs sm:text-sm font-bold text-[#7c3aed]">₹30,000</span>
                      </div>
                    </div>
                  </div>
                </CyberWindow>

                {showGrandPrizeConfetti && <Confetti />}
              </div>
            </motion.div>

            {/* TRACK PRIZES */}
            <motion.div
                variants={itemVariants}
                className="lg:col-span-6 flex flex-col gap-4 justify-between"
            >
              {trackPrizes.map((prize) => (
                  <CyberWindow
                      key={prize.id}
                      title={prize.filename}
                      dropShadowColor={prize.color}
                      className="flex-1"
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                          style={{ boxShadow: `3px 3px 0px 0px ${prize.color}` }}
                          className="w-10 h-10 bg-white/5 border border-white/15 flex items-center justify-center shrink-0"
                      >
                        <prize.icon className="w-5 h-5" style={{ color: prize.color }} />
                      </div>

                      <div className="flex-1">
                        <div className="flex justify-between items-baseline mb-0.5">
                          <h3 className="font-mono font-black text-sm text-white uppercase tracking-wide">
                            {prize.title}
                          </h3>
                          <span
                              style={{ color: prize.color }}
                              className="font-mono font-black text-base"
                          >
                        {prize.amount}
                      </span>
                        </div>

                        <p className="font-mono text-[11px] text-gray-400 leading-tight mb-2">
                          {prize.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[9px]">
                          {prize.distribution.map((dist, i) => (
                              <span
                                  key={i}
                                  className="px-2 py-0.5 bg-white/5 text-gray-200 font-bold border border-white/15"
                              >
                          {dist.position}: <span style={{ color: prize.color }}>{dist.amount}</span>
                        </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CyberWindow>
              ))}
            </motion.div>
          </motion.div>

          {/* SPECIAL CATEGORIES */}
          <div className="mt-12">
            <div className="text-center mb-6">
            <span className="inline-block px-3 py-1 bg-[#1e1e2f] border border-[#ff2d8d] text-[#ff2d8d] font-mono text-xs font-bold uppercase tracking-wider">
              SPECIAL CATEGORIES
            </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {specialCategories.map((prize) => (
                  <CyberWindow
                      key={prize.id}
                      title={prize.filename}
                      dropShadowColor={prize.color}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                          style={{ boxShadow: `3px 3px 0px 0px ${prize.color}` }}
                          className="w-10 h-10 bg-white/5 border border-white/15 flex items-center justify-center shrink-0"
                      >
                        <prize.icon className="w-5 h-5" style={{ color: prize.color }} />
                      </div>

                      <div className="flex-1">
                        <div className="flex justify-between items-baseline mb-0.5">
                          <h3 className="font-mono font-black text-sm text-white uppercase tracking-wide">
                            {prize.title}
                          </h3>
                          <span
                              style={{ color: prize.color }}
                              className="font-mono font-black text-base"
                          >
                        {prize.amount}
                      </span>
                        </div>

                        <p className="font-mono text-[11px] text-gray-400 leading-tight">
                          {prize.description}
                        </p>
                      </div>
                    </div>
                  </CyberWindow>
              ))}
            </div>
          </div>
        </div>
      </section>
  );
}
