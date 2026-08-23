"use client";

import React from "react";
import { motion } from "framer-motion";
import localFont from "next/font/local";
import { Award } from "lucide-react";
import CyberWindow from "@/components/cyber-window";

const Hacked_KerX = localFont({
    src: "../public/fonts/Hacked-KerX.ttf",
    variable: "--custom-font",
});

interface Judge {
    name: string;
    role: string;
    image: string;
}

interface JudgeGroup {
    title: string;
    judges: Judge[];
}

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

const JudgeCard = ({
                       judge,
                       index,
                   }: {
    judge: Judge;
    index: number;
}) => {
    const isPink = index % 2 === 0;
    const accentColor = isPink ? "#ff2d8d" : "#22d3ee";
    const exeName = `JUDGE_${String(index + 1).padStart(2, "0")}.EXE`;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="h-full"
        >
            <CyberWindow
                title={exeName}
                dropShadowColor={accentColor}
                enableTilt={true}
                className="h-full"
            >
                <div className="flex flex-col justify-between h-full">
                    {/* Photo Container */}
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#080a1c] border border-white/10 mb-3">
                        <img
                            src={judge.image}
                            alt={judge.name}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />

                        {/* Subtle dark gradient overlay at bottom of photo */}
                        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#080a1c] to-transparent pointer-events-none" />
                    </div>

                    {/* Information Details */}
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

export default function JudgesSection() {
    return (
        <section
            id="judges"
            className="relative overflow-hidden py-24 text-white font-mono select-none bg-transparent"
        >
            <div id="judges-section" className="container relative mx-auto px-6 max-w-6xl">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center flex flex-col items-center"
                >
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#211044]/80 border border-[#7C3AED]/40 text-[#22d3ee] text-xs font-mono uppercase tracking-widest backdrop-blur-md mb-4 shadow-[0_0_15px_rgba(124,58,237,0.25)]">
                        <Award className="w-3.5 h-3.5 text-[#ff2d8d]" />
                        <span>District 04 // Jury & Evaluation</span>
                    </div>

                    <h2
                        className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-wider uppercase font-black ${Hacked_KerX.className}`}
                    >
                        Meet Our <span className="text-[#ff2d8d] drop-shadow-[0_0_20px_rgba(255,45,141,0.6)]">Judges</span>
                    </h2>

                    <div className="mx-auto mt-4 h-1 w-32 bg-gradient-to-r from-[#ff2d8d] via-[#7C3AED] to-[#22d3ee] shadow-[0_0_12px_#ff2d8d]" />

                    <p className="mx-auto max-w-2xl font-mono text-xs sm:text-sm md:text-base text-gray-300 mt-4">
                        Meet the experts who will evaluate the ideas, execution, and innovation at HACK 6.0.
                    </p>
                </motion.div>

                {/* Judge Groups */}
                <div className="space-y-16">
                    {judgeData.map((group) => (
                        <div key={group.title}>
                            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                {group.judges.map((judge, judgeIndex) => (
                                    <JudgeCard
                                        key={judge.name + judgeIndex}
                                        judge={judge}
                                        index={judgeIndex}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}