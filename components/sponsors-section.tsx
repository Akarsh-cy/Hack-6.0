"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import localFont from "next/font/local";
import { Building2 } from "lucide-react";
import CyberWindow from "@/components/cyber-window";

const Hacked_KerX = localFont({
    src: "../public/fonts/Hacked-KerX.ttf",
    variable: "--custom-font",
});

interface Sponsor {
    name: string;
    logo: string;
}

interface SponsorTier {
    tier: string;
    exeName: string;
    accentColor: string;
    sponsors: Sponsor[];
}

const sponsorTiers: SponsorTier[] = [
    {
        tier: "Gold Sponsor",
        exeName: "GOLD_SPONSOR.EXE",
        accentColor: "#ff2d8d",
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
        exeName: "SILVER_SPONSOR.EXE",
        accentColor: "#22d3ee",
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
        exeName: "BRONZE_SPONSOR.EXE",
        accentColor: "#7C3AED",
        sponsors: [
            {
                name: "InterviewBuddy",
                logo:
                    "https://res.cloudinary.com/dnbf0uwku/image/upload/v1741430548/colored-logo_1_hanfeh.png",
            },
        ],
    },
    {
        tier: "In-Kind Sponsors",
        exeName: "IN_KIND_SPONSOR.EXE",
        accentColor: "#ff2d8d",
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

function TierHeader({
                        title,
                        accentColor = "#ff2d8d",
                    }: {
    title: string;
    accentColor?: string;
}) {
    return (
        <div className="mb-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/15" />
            <span
                style={{
                    borderColor: `${accentColor}40`,
                    color: accentColor,
                    boxShadow: `0 0 12px ${accentColor}25`,
                }}
                className="px-4 py-1.5 rounded-none bg-[#080B24]/90 border font-mono text-xs font-bold uppercase tracking-widest shadow-[2px_2px_0_rgba(0,0,0,0.5)]"
            >
                {title}
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/15" />
        </div>
    );
}

function SponsorCard({
                         sponsor,
                         large = false,
                         accentColor = "#ff2d8d",
                         exeName = "SPONSOR.EXE",
                     }: {
    sponsor: Sponsor;
    large?: boolean;
    accentColor?: string;
    exeName?: string;
}) {
    return (
        <div className="h-full">
            <CyberWindow
                title={exeName}
                dropShadowColor={accentColor}
                enableTilt={true}
                className="h-full"
            >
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

                    <span className="mt-2 font-mono text-xs font-bold uppercase tracking-wider text-gray-300 group-hover:text-white transition-colors">
                        {sponsor.name}
                    </span>
                </div>
            </CyberWindow>
        </div>
    );
}

export default function SponsorsSection() {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.08,
    });

    const container = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.1,
            },
        },
    };

    const item = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.6, ease: "easeOut" },
        },
    };

    const gold = sponsorTiers[0];
    const silver = sponsorTiers[1];
    const bronze = sponsorTiers[2];
    const inKind = sponsorTiers[3];

    return (
        <section
            id="sponsors"
            className="relative overflow-hidden py-24 text-white font-mono select-none bg-transparent"
        >
            <motion.div
                ref={ref}
                className="relative mx-auto w-full max-w-5xl px-4 md:px-6"
                variants={container}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
            >
                {/* Header */}
                <motion.div variants={item} className="relative mb-16 text-center flex flex-col items-center">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#211044]/80 border border-[#7C3AED]/40 text-[#22d3ee] text-xs font-mono uppercase tracking-widest backdrop-blur-md mb-4 shadow-[0_0_15px_rgba(124,58,237,0.25)]">
                        <Building2 className="w-3.5 h-3.5 text-[#ff2d8d]" />
                        <span>District 05 // Partner Network</span>
                    </div>

                    <h2
                        className={`text-2xl sm:text-4xl md:text-5xl lg:text-6xl tracking-wider uppercase font-black ${Hacked_KerX.className}`}
                    >
                        Our <span className="text-[#ff2d8d] drop-shadow-[0_0_20px_rgba(255,45,141,0.6)]">Sponsors</span>
                    </h2>

                    <div className="mx-auto mt-4 h-1 w-32 bg-gradient-to-r from-[#ff2d8d] via-[#7C3AED] to-[#22d3ee] shadow-[0_0_12px_#ff2d8d]" />

                    <p className="mx-auto mt-4 max-w-xl font-mono text-xs sm:text-sm md:text-base text-gray-300">
                        HACK 6.0 is made possible by the generous support of our industry partners.
                    </p>
                </motion.div>

                {/* Gold Tier */}
                <motion.div variants={item} className="mb-14">
                    <TierHeader title={gold.tier} accentColor="#ff2d8d" />
                    <div className="mx-auto max-w-xl">
                        <SponsorCard
                            sponsor={gold.sponsors[0]}
                            large
                            accentColor="#ff2d8d"
                            exeName="DEVFOLIO_GOLD.EXE"
                        />
                    </div>
                </motion.div>

                {/* Silver Tier */}
                <motion.div variants={item} className="mb-14">
                    <TierHeader title={silver.tier} accentColor="#22d3ee" />
                    <div className="mx-auto grid max-w-3xl gap-4 sm:gap-6 sm:grid-cols-2">
                        {silver.sponsors.map((sponsor, idx) => (
                            <SponsorCard
                                key={sponsor.name}
                                sponsor={sponsor}
                                accentColor="#22d3ee"
                                exeName={`SILVER_0${idx + 1}.EXE`}
                            />
                        ))}
                    </div>
                </motion.div>

                {/* Bronze & In-Kind Tiers */}
                <motion.div variants={item} className="mx-auto grid max-w-4xl gap-6 sm:gap-8 lg:grid-cols-2">
                    <div>
                        <TierHeader title={bronze.tier} accentColor="#7C3AED" />
                        <SponsorCard
                            sponsor={bronze.sponsors[0]}
                            accentColor="#7C3AED"
                            exeName="BRONZE_TIER.EXE"
                        />
                    </div>

                    <div>
                        <TierHeader title={inKind.tier} accentColor="#ff2d8d" />
                        <div className="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-3">
                            {inKind.sponsors.map((sponsor, idx) => (
                                <SponsorCard
                                    key={sponsor.name}
                                    sponsor={sponsor}
                                    accentColor="#ff2d8d"
                                    exeName={`IN_KIND_0${idx + 1}.EXE`}
                                />
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Become a Sponsor CTA Window */}
                <motion.div variants={item} className="mx-auto mt-16 max-w-2xl">
                    <CyberWindow
                        title="BECOME_A_SPONSOR.EXE"
                        dropShadowColor="#ff2d8d"
                        enableTilt={false}
                    >
                        <div className="p-3 sm:p-4 text-center">
                            <h3 className="mb-2 font-mono text-lg sm:text-2xl font-bold uppercase text-white tracking-wider">
                                Interested in Sponsoring?
                            </h3>

                            <p className="mx-auto mb-6 max-w-md font-mono text-xs sm:text-sm leading-relaxed text-gray-300">
                                Join our prestigious network of sponsors and connect with 1,000+ top engineering talent and innovative projects.
                            </p>

                            <Button
                                className="bg-[#ff2d8d] hover:bg-[#ff2d8d]/90 text-white font-mono font-bold uppercase tracking-wider text-xs sm:text-sm px-4 sm:px-7 py-2.5 sm:py-3 h-auto max-w-full whitespace-normal text-center rounded-none shadow-[3px_3px_0_#22d3ee] border-2 border-[#1e1938] transition-all cursor-pointer"
                                onClick={() => {
                                    const contactSection = document.getElementById("contact");
                                    if (contactSection) {
                                        contactSection.scrollIntoView({ behavior: "smooth" });
                                    }
                                }}
                            >
                                [ INITIATE SPONSORSHIP TRANSMISSION ]
                            </Button>
                        </div>
                    </CyberWindow>
                </motion.div>
            </motion.div>
        </section>
    );
}