"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import localFont from "next/font/local";
import CyberWindow from "@/components/cyber-window";

const Hacked_KerX = localFont({
    src: "../public/fonts/Hacked-KerX.ttf",
    variable: "--custom-font",
});

/* ============================================================================
   TYPES
   ============================================================================ */

interface Judge {
    name: string;
    role: string;
    image: string;
}

interface JudgeGroup {
    title: string;
    judges: Judge[];
}

/* ============================================================================
   JUDGE DATA
   ============================================================================ */

const judgeData: JudgeGroup[] = [
    {
        title: "Technical Judges",
        judges: [
            {
                name: "Judge Name",
                role: "Technical Judge",
                image: "/placeholder.svg",
            },
            {
                name: "Judge Name",
                role: "Technical Judge",
                image: "/placeholder.svg",
            },
            {
                name: "Judge Name",
                role: "Technical Judge",
                image: "/placeholder.svg",
            },
            {
                name: "Judge Name",
                role: "Technical Judge",
                image: "/placeholder.svg",
            },
        ],
    },
];

/* ============================================================================
   JUDGE CARD
   ============================================================================ */

const JudgeCard = ({
                       judge,
                       index,
                   }: {
    judge: Judge;
    index: number;
}) => {
    const [glitching, setGlitching] = useState(false);
    const accentColor = index % 2 === 0 ? "#ff2d8d" : "#22d3ee";
    const exeName = `JUDGE_${String(index + 1).padStart(2, "0")}.EXE`;

    const handleMouseEnter = () => {
        setGlitching(true);

        setTimeout(() => {
            setGlitching(false);
        }, 500);
    };

    return (
        <motion.div
            initial={{
                opacity: 0,
                y: 25,
            }}
            whileInView={{
                opacity: 1,
                y: 0,
            }}
            viewport={{
                once: true,
                margin: "-50px",
            }}
            transition={{
                duration: 0.6,
                delay: index * 0.04,
            }}
            onMouseEnter={handleMouseEnter}
            className="h-full"
        >
            <CyberWindow
                title={exeName}
                dropShadowColor={accentColor}
                className="h-full"
            >
                <div className="flex flex-col justify-between h-full">
                    {/* ============================================================
                PHOTO
            ============================================================ */}
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#080a1c] border border-white/10 mb-3">
                        <img
                            src={judge.image}
                            alt={judge.name}
                            className={`relative z-10 h-full w-full object-cover transition-all duration-300 ${
                                glitching
                                    ? "scale-[1.025] brightness-110 saturate-150"
                                    : "brightness-[0.96] saturate-[0.95]"
                            }`}
                        />

                        {/* ========================================================
                  CYAN GLITCH GHOST
              ======================================================== */}
                        <motion.img
                            src={judge.image}
                            alt=""
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 z-20 h-full w-full object-cover mix-blend-screen"
                            style={{
                                filter: "sepia(1) saturate(8) hue-rotate(135deg)",
                            }}
                            initial={{ opacity: 0 }}
                            animate={
                                glitching
                                    ? {
                                        opacity: [0, 0.65, 0, 0.4, 0],
                                        x: [0, -5, 4, -2, 0],
                                        clipPath: [
                                            "inset(0 0 100% 0)",
                                            "inset(12% 0 62% 0)",
                                            "inset(48% 0 35% 0)",
                                            "inset(73% 0 10% 0)",
                                            "inset(0 0 100% 0)",
                                        ],
                                    }
                                    : { opacity: 0 }
                            }
                            transition={{
                                duration: 0.5,
                                ease: "linear",
                            }}
                        />

                        {/* ========================================================
                  GLITCH BARS
              ======================================================== */}
                        {glitching && (
                            <>
                                <motion.div
                                    className="pointer-events-none absolute left-0 right-0 z-30 h-[3px] bg-[#22d3ee]"
                                    initial={{
                                        top: "18%",
                                        opacity: 0,
                                    }}
                                    animate={{
                                        top: ["18%", "42%", "72%", "31%"],
                                        opacity: [0, 0.8, 0.5, 0],
                                    }}
                                    transition={{
                                        duration: 0.45,
                                        ease: "linear",
                                    }}
                                />

                                <motion.div
                                    className="pointer-events-none absolute left-0 right-0 z-30 h-[2px] bg-[#ff2d8d]"
                                    initial={{
                                        top: "70%",
                                        opacity: 0,
                                    }}
                                    animate={{
                                        top: ["70%", "25%", "58%", "84%"],
                                        opacity: [0, 0.7, 0.4, 0],
                                    }}
                                    transition={{
                                        duration: 0.4,
                                        ease: "linear",
                                    }}
                                />
                            </>
                        )}

                        {/* ========================================================
                  CRT SCANLINES
              ======================================================== */}
                        <div
                            className="pointer-events-none absolute inset-0 z-40 opacity-[0.1]"
                            style={{
                                backgroundImage:
                                    "repeating-linear-gradient(to bottom, transparent 0px, transparent 2px, rgba(0,0,0,0.3) 3px)",
                            }}
                        />

                        {/* ========================================================
                  VAPORWAVE COLOR WASH
              ======================================================== */}
                        <div className="pointer-events-none absolute inset-0 z-40 bg-gradient-to-br from-[#22d3ee]/10 via-transparent to-[#ff2d8d]/20 mix-blend-screen" />

                        {/* Subtle dark gradient overlay at bottom of photo */}
                        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#080a1c] to-transparent pointer-events-none z-40" />
                    </div>

                    {/* ============================================================
                INFORMATION
            ============================================================ */}
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span
                                style={{ backgroundColor: accentColor }}
                                className="w-2 h-2 shrink-0 shadow-[0_0_8px_currentColor]"
                            />
                            <h4 className="font-mono text-base font-bold text-white tracking-wide truncate">
                                {judge.name}
                            </h4>
                        </div>

                        <p
                            style={{ color: accentColor }}
                            className="font-mono text-xs font-semibold uppercase tracking-wider"
                        >
                            {judge.role}
                        </p>
                    </div>
                </div>
            </CyberWindow>
        </motion.div>
    );
};

/* ============================================================================
   JUDGE SECTION
   ============================================================================ */

export default function JudgesSection() {
    return (
        <motion.section
            initial={{
                opacity: 0,
                y: 20,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 0.8,
            }}
            // Added z-10 here to establish a safe stacking context
            className="relative z-10 overflow-hidden py-24"
        >
            <div id="judges-section" className="container relative mx-auto px-6">
                {/* ============================================================
            HEADER
        ============================================================ */}
                <motion.div className="mb-16 text-center">
                    <div className="mx-auto mb-6 inline-flex items-center gap-2 border-2 border-white/20 bg-white/5 backdrop-blur-md px-5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white shadow-[5px_5px_0_#ff2d8d]">
                        <span className="h-3 w-3 border border-white/30 bg-[#7c3aed]" />
                        SYSTEM_DIRECTORY://JUDGES
                    </div>

                    <h2
                        className={`mb-4 text-3xl text-[#ffffff] drop-shadow-[3px_3px_0_#7c3aed] md:text-5xl ${Hacked_KerX.className}`}
                    >
                        Meet Our <span className="text-[#ff2d8d]">Judges</span>
                    </h2>

                    <p className="mx-auto max-w-2xl font-mono text-sm text-[#ffffff] md:text-base">
                        Meet the experts who will evaluate the ideas, execution, and innovation at HACK 6.0.
                    </p>
                </motion.div>

                {/* ============================================================
            JUDGE GROUPS
        ============================================================ */}
                <div className="space-y-20">
                    {judgeData.map((group, groupIndex) => (
                        <div key={group.title}>
                            {/* ====================================================
                  GROUP LABEL
              ==================================================== */}
                            <div className="mb-8 flex items-center gap-4">
                                <div className="h-[2px] flex-1 bg-[#4c1d95]" />

                                <div className="border-2 border-white/20 bg-white/5 backdrop-blur-md px-5 py-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-white shadow-[4px_4px_0_#22d3ee]">
                                    DIRECTORY_{String(groupIndex + 1).padStart(2, "0")}
                                </div>

                                <div className="h-[2px] flex-1 bg-[#4c1d95]" />
                            </div>

                            {/* ====================================================
                  JUDGE GRID
              ==================================================== */}
                            <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                {group.judges.map((judge, judgeIndex) => (
                                    <JudgeCard
                                        key={judge.name}
                                        judge={judge}
                                        index={judgeIndex}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </motion.section>
    );
}
