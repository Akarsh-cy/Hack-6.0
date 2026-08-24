"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import localFont from "next/font/local";
import CyberWindow from "@/components/cyber-window";

const Hacked_KerX = localFont({
    src: "../public/fonts/Hacked-KerX.ttf",
    variable: "--custom-font",
});

/* ============================================================================
   TYPES
   ============================================================================ */

interface Sponsor {
    name: string;
    logo: string;
}

interface SponsorTier {
    tier: string;
    sponsors: Sponsor[];
}

/* ============================================================================
   SPONSOR DATA
   ============================================================================ */

const sponsorTiers: SponsorTier[] = [
    {
        tier: "Gold Sponsor",
        sponsors: [
            {
                name: "Devfolio",
                logo:
                    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Devfolio_Logo-White%402x-ZaNDeRtKGecstXyvSLZkQ3boQYnwqb.png",
            },
        ],
    },
    {
        tier: "Silver Sponsors",
        sponsors: [
            {
                name: "ETHIndia",
                logo:
                    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ethindia-light-YeS3YkDSlazR7JfV8TEd4DdgNJjS7O.png",
            },
            {
                name: "GitHub",
                logo:
                    "https://res.cloudinary.com/dnbf0uwku/image/upload/v1741427703/GitHub_Logo_White_jxcin2.png",
            },
        ],
    },
    {
        tier: "Bronze Sponsor",
        sponsors: [
            {
                name: "InterviewBuddy",
                logo:
                    "https://res.cloudinary.com/dnbf0uwku/image/upload/v1741430548/colored-logo_1_hanfeh.png",
            },
        ],
    },
    {
        tier: "In-Kind Sponsor",
        sponsors: [
            {
                name: "Appwrite",
                logo:
                    "https://res.cloudinary.com/dmiq1mtz7/image/upload/f_auto,q_auto/v1/CSEC/sajmu7cc4h2olyrwb14b",
            },
            {
                name: "Proto.io",
                logo:
                    "https://res.cloudinary.com/dnbf0uwku/image/upload/v1742214136/colored-logo_5_yerfhu.png",
            },
            {
                name: "EaseMyTrip",
                logo:
                    "https://res.cloudinary.com/dnbf0uwku/image/upload/v1742214348/White_xa7tsz.png",
            },
        ],
    },
];

/* ============================================================================
   TIER LABEL
   ============================================================================ */

function TierLabel({
                       children,
                       accent,
                   }: {
    children: React.ReactNode;
    accent: string;
}) {
    return (
        <div className="mb-5 flex items-center gap-3">
            <div
                className="h-[2px] flex-1"
                style={{
                    backgroundColor: accent,
                }}
            />

            <div
                style={{ boxShadow: `3px 3px 0 ${accent}` }}
                className="border-2 border-white/20 bg-white/5 backdrop-blur-md px-3 py-1.5 font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-white"
            >
                {children}
            </div>

            <div
                className="h-[2px] flex-1"
                style={{
                    backgroundColor: accent,
                }}
            />
        </div>
    );
}

/* ============================================================================
   SPONSOR CARD
   ============================================================================ */

function SponsorCard({
                         sponsor,
                         index,
                         tier,
                         large = false,
                     }: {
    sponsor: Sponsor;
    index: number;
    tier: "gold" | "silver" | "bronze" | "inkind";
    large?: boolean;
}) {
    const accents = {
        gold: "#ff2d8d",
        silver: index % 2 === 0 ? "#22d3ee" : "#ff2d8d",
        bronze: "#7c3aed",
        inkind: ["#7c3aed", "#ff2d8d", "#22d3ee"],
    };

    const accent =
        tier === "inkind"
            ? accents.inkind[index % 3]
            : accents[tier];

    const filename =
        tier === "gold"
            ? "GOLD_SPONSOR.EXE"
            : tier === "silver"
                ? `SILVER_${String(index + 1).padStart(2, "0")}.EXE`
                : tier === "bronze"
                    ? "BRONZE_SPONSOR.EXE"
                    : `IN_KIND_${String(index + 1).padStart(2, "0")}.EXE`;

    return (
        <div className="h-full">
            <CyberWindow title={filename} dropShadowColor={accent} className="h-full">
                <div className="flex flex-col items-center justify-center py-2 h-full">
                    <div
                        className={`relative w-full flex items-center justify-center ${
                            large ? "h-24 sm:h-32" : "h-16 sm:h-20"
                        }`}
                    >
                        <Image
                            src={sponsor.logo || "/placeholder.svg"}
                            alt={sponsor.name}
                            fill
                            sizes="(max-width: 768px) 100vw, 400px"
                            className="object-contain p-2 filter brightness-95 group-hover:brightness-110 transition-all duration-300"
                        />
                    </div>

                    <span className="mt-2 truncate font-mono text-[10px] font-bold uppercase tracking-wider text-gray-300 group-hover:text-white transition-colors">
                        {sponsor.name}
                    </span>
                </div>
            </CyberWindow>
        </div>
    );
}

/* ============================================================================
   MAIN SPONSOR SECTION
   ============================================================================ */

export default function SponsorsSection() {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.08,
    });

    const container = {
        hidden: {
            opacity: 0,
        },

        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.1,
            },
        },
    };

    const item = {
        hidden: {
            y: 25,
            opacity: 0,
        },

        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.65,
                ease: "easeOut",
            },
        },
    };

    const gold = sponsorTiers[0];
    const silver = sponsorTiers[1];
    const bronze = sponsorTiers[2];
    const inKind = sponsorTiers[3];

    return (
        <section
            id="sponsors"
            className="relative overflow-hidden py-16 md:py-20"
        >
            <motion.div
                ref={ref}
                className="relative mx-auto w-full max-w-5xl px-4 md:px-6"
                variants={container}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
            >
                {/* HEADER */}
                <motion.div
                    variants={item}
                    className="relative mb-12 text-center"
                >
                    <div
                        style={{
                            boxShadow: "3px 3px 0 #22d3ee",
                        }}
                        className="mb-4 inline-block border-2 border-white/20 bg-white/5 backdrop-blur-md px-3 py-1.5 font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-white"
                    >
                        SPONSOR DIRECTORY
                    </div>

                    <h2
                        className={`text-4xl text-white drop-shadow-[3px_3px_0_#7c3aed] md:text-6xl ${Hacked_KerX.className}`}
                    >
                        Our <span className="text-[#ff2d8d]">Sponsors</span>
                    </h2>

                    <div className="mx-auto mt-5 h-[3px] w-24 bg-gradient-to-r from-[#22d3ee] via-[#7c3aed] to-[#ff2d8d]" />

                    <p className="mx-auto mt-5 max-w-xl font-mono text-[10px] leading-relaxed text-white/75 md:text-xs">
                        HACK 6.0 is made possible by the generous support of our sponsors.
                    </p>
                </motion.div>

                {/* GOLD */}
                <motion.div
                    variants={item}
                    className="mb-12"
                >
                    <TierLabel accent="#ff2d8d">
                        {gold.tier}
                    </TierLabel>

                    <div className="mx-auto max-w-3xl">
                        <SponsorCard
                            sponsor={gold.sponsors[0]}
                            index={0}
                            tier="gold"
                            large
                        />
                    </div>
                </motion.div>

                {/* SILVER */}
                <motion.div
                    variants={item}
                    className="mb-12"
                >
                    <TierLabel accent="#22d3ee">
                        {silver.tier}
                    </TierLabel>

                    <div className="mx-auto grid max-w-4xl gap-7 md:grid-cols-2">
                        {silver.sponsors.map((sponsor, index) => (
                            <SponsorCard
                                key={sponsor.name}
                                sponsor={sponsor}
                                index={index}
                                tier="silver"
                            />
                        ))}
                    </div>
                </motion.div>

                {/* BRONZE + IN-KIND */}
                <motion.div
                    variants={item}
                    className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-[0.85fr_1.5fr]"
                >
                    <div>
                        <TierLabel accent="#7c3aed">
                            {bronze.tier}
                        </TierLabel>

                        <SponsorCard
                            sponsor={bronze.sponsors[0]}
                            index={0}
                            tier="bronze"
                        />
                    </div>

                    <div>
                        <TierLabel accent="#ff2d8d">
                            {inKind.tier}
                        </TierLabel>

                        <div className="grid gap-5 sm:grid-cols-3">
                            {inKind.sponsors.map((sponsor, index) => (
                                <SponsorCard
                                    key={sponsor.name}
                                    sponsor={sponsor}
                                    index={index}
                                    tier="inkind"
                                />
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* CTA */}
                <motion.div
                    variants={item}
                    className="mx-auto mt-16 max-w-2xl"
                >
                    <CyberWindow title="BECOME_A_SPONSOR.EXE" dropShadowColor="#22d3ee">
                        <div className="px-2 py-4 text-center md:px-4">
                            <div
                                style={{ boxShadow: "3px 3px 0 #7c3aed" }}
                                className="mx-auto mb-5 flex h-12 w-12 items-center justify-center border-2 border-white/30 bg-[#ff2d8d]/15"
                            >
                                <div className="h-6 w-6 border-2 border-[#7c3aed] bg-[#22d3ee]" />
                            </div>

                            <h3 className="mb-2 font-mono text-lg font-bold uppercase text-white md:text-xl">
                                Interested in Sponsoring?
                            </h3>

                            <p className="mx-auto mb-6 max-w-lg font-mono text-[10px] leading-relaxed text-gray-300 md:text-xs">
                                Join our growing list of sponsors and connect with top talent and innovative projects.
                            </p>

                            <Button
                                className="border-2 border-[#333] bg-[#ff2d8d] px-6 font-mono text-[10px] font-bold uppercase text-[#211522] shadow-[4px_4px_0_#7c3aed] transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:bg-[#22d3ee] hover:shadow-[6px_6px_0_#ff2d8d]"
                                onClick={() => {
                                    const contactSection =
                                        document.getElementById("contact");

                                    if (contactSection) {
                                        contactSection.scrollIntoView({
                                            behavior: "smooth",
                                        });
                                    }
                                }}
                            >
                                Become a Sponsor
                            </Button>
                        </div>
                    </CyberWindow>
                </motion.div>

                {/* BOTTOM TRANSITION */}
                <div className="relative mt-20 h-16">
                    <div className="absolute left-0 right-0 top-1/2 h-[2px] bg-[#7c3aed]" />
                    <div className="absolute left-0 right-0 top-[calc(50%-6px)] h-[2px] bg-[#22d3ee]/70" />
                    <div className="absolute left-0 right-0 top-[calc(50%+6px)] h-[2px] bg-[#ff2d8d]/70" />

                    <div
                        style={{
                            boxShadow: "4px 4px 0 #7c3aed",
                        }}
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white/20 bg-white/5 backdrop-blur-md px-4 py-2 font-mono text-[8px] font-bold uppercase tracking-[0.15em] text-white"
                    >
                        SPONSOR_DIRECTORY://END
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
