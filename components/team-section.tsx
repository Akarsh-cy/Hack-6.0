"use client";

import React from "react";
import { motion } from "framer-motion";
import localFont from "next/font/local";
import { Users } from "lucide-react";
import CyberWindow from "@/components/cyber-window";

const Hacked_KerX = localFont({
    src: "../public/fonts/Hacked-KerX.ttf",
    variable: "--custom-font",
});

interface TeamMember {
    name: string;
    role: string;
    image: string;
}

interface TeamGroup {
    title: string;
    members: TeamMember[];
}

const teamData: TeamGroup[] = [
    {
        title: "Group 1",
        members: [
            {
                name: "Prince Jaiswal",
                role: "Student Coordinator",
                image:
                    "https://res.cloudinary.com/dnbf0uwku/image/upload/v1726945441/IMG_20230720_192947_flr5wg.jpg",
            },
            {
                name: "Ankush Thakur",
                role: "Lead Organizer",
                image:
                    "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738080439/IMG_20240720_122823_ikkncj.jpg",
            },
            {
                name: "Harshal Sakhare",
                role: "Lead Organizer",
                image:
                    "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738079965/Harshal_1_ljrjiy.jpg",
            },
            {
                name: "Aditya Kumar",
                role: "Treasurer",
                image:
                    "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738080338/IMG_0237_beywm0.jpg",
            },
            {
                name: "Arnav Gupta",
                role: "Treasurer",
                image:
                    "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738080697/e6a54564-6a33-48e1-ac19-e847758fd349_hqfhh8.jpg",
            },
            {
                name: "Antriksh Katna",
                role: "Marketing Head & External Affairs",
                image:
                    "https://res.cloudinary.com/dnbf0uwku/image/upload/v1741529798/-ktgck2_dhyxpv.jpg",
            },
            {
                name: "Tanmay Sharma",
                role: "Marketing Head & External Affairs",
                image:
                    "https://res.cloudinary.com/dnif0edly/image/upload/v1728535568/IMG-20240307-WA0033_mfojpp.jpg",
            },
            {
                name: "Tanishq Chauhan",
                role: "Internal Affairs",
                image:
                    "https://res.cloudinary.com/dnbf0uwku/image/upload/v1726945307/IMG_20231001_124926_evwtzl.jpg",
            },
            {
                name: "Tanishq Verma",
                role: "Internal Affairs",
                image:
                    "https://res.cloudinary.com/dnbf0uwku/image/upload/v1726945246/IMG_20240414_053937_668_nbxfaq.jpg",
            },
        ],
    },
    {
        title: "Group 2",
        members: [
            {
                name: "Avinash Sharma",
                role: "Web Lead",
                image:
                    "https://res.cloudinary.com/dnbf0uwku/image/upload/v1739191084/AVIN_exe_uu0yqx_k2wamg.webp",
            },
            {
                name: "Kirti Sharma",
                role: "Web Lead",
                image:
                    "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738080065/IMG-20241110-WA0018_1_anaulw.jpg",
            },
            {
                name: "Shryansh",
                role: "Web Lead",
                image:
                    "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738136152/csec_shry_kwh5tn.jpg",
            },
            {
                name: "Arshita Kangoo",
                role: "Public Relations",
                image:
                    "https://res.cloudinary.com/dnbf0uwku/image/upload/v1726945377/IMG_20240920_223145_tc4rbp.jpg",
            },
            {
                name: "Krishna Narzary",
                role: "Media & Promotions",
                image:
                    "https://res.cloudinary.com/dvnrlqqpq/image/upload/v1728579687/krishna_zp05q6.jpg",
            },
            {
                name: "Akash Kanwar",
                role: "Discipline Head",
                image:
                    "https://res.cloudinary.com/dvnrlqqpq/image/upload/v1739960542/akash_bqdy3d.jpg",
            },
            {
                name: "Himanshu Gupta",
                role: "Technical Lead",
                image:
                    "https://res.cloudinary.com/dvnrlqqpq/image/upload/v1739194635/WhatsApp_Image_2025-02-10_at_18.19.54_eddb4d72_dah6jq.jpg",
            },
            {
                name: "Lakshay Kantiwal",
                role: "Discipline Head",
                image:
                    "https://res.cloudinary.com/dnbf0uwku/image/upload/v1741533922/DSC_0568_diq1x9.jpg",
            },
        ],
    },
];

const TeamMemberWindow = ({
                              member,
                              index,
                          }: {
    member: TeamMember;
    index: number;
}) => {
    const isPink = index % 2 === 0;
    const accentColor = isPink ? "#ff2d8d" : "#22d3ee";
    const exeName = `MEMBER_${String(index + 1).padStart(2, "0")}.EXE`;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            className="h-full"
        >
            <CyberWindow
                title={exeName}
                dropShadowColor={accentColor}
                enableTilt={true}
                className="h-full"
            >
                <div className="flex flex-col justify-between h-full">
                    {/* Photo Area */}
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#080a1c] border border-white/10 mb-3">
                        <img
                            src={member.image}
                            alt={member.name}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />

                        {/* Dark gradient overlay at the bottom */}
                        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#080a1c] to-transparent pointer-events-none" />
                    </div>

                    {/* Information Details */}
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span
                                style={{ backgroundColor: accentColor }}
                                className="w-2 h-2 shrink-0 shadow-[0_0_8px_currentColor]"
                            />
                            <h4 className="font-mono text-base font-bold text-white tracking-wide truncate">
                                {member.name}
                            </h4>
                        </div>

                        <p
                            style={{ color: accentColor }}
                            className="font-mono text-xs font-semibold uppercase tracking-wider"
                        >
                            {member.role}
                        </p>
                    </div>
                </div>
            </CyberWindow>
        </motion.div>
    );
};

export default function TeamSection() {
    return (
        <section
            id="team-section"
            className="relative overflow-hidden py-24 text-white font-mono select-none bg-transparent"
        >
            <div className="container relative mx-auto px-6 max-w-6xl">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center flex flex-col items-center"
                >
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#211044]/80 border border-[#7C3AED]/40 text-[#22d3ee] text-xs font-mono uppercase tracking-widest backdrop-blur-md mb-4 shadow-[0_0_15px_rgba(124,58,237,0.25)]">
                        <Users className="w-3.5 h-3.5 text-[#ff2d8d]" />
                        <span>District 07 // Organizing Core</span>
                    </div>

                    <h2
                        className={`text-2xl sm:text-4xl md:text-5xl lg:text-6xl tracking-wider uppercase font-black ${Hacked_KerX.className}`}
                    >
                        Lead <span className="text-[#ff2d8d] drop-shadow-[0_0_20px_rgba(255,45,141,0.6)]">Organizers</span>
                    </h2>

                    <div className="mx-auto mt-4 h-1 w-32 bg-gradient-to-r from-[#ff2d8d] via-[#7C3AED] to-[#22d3ee] shadow-[0_0_12px_#ff2d8d]" />

                    <p className="mx-auto max-w-2xl font-mono text-xs sm:text-sm md:text-base text-gray-300 mt-4">
                        Meet the passionate individuals who make HACK 6.0 possible.
                    </p>
                </motion.div>

                {/* Team Groups */}
                <div className="space-y-16">
                    {teamData.map((group) => (
                        <div key={group.title}>
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                {group.members.map((member, memberIndex) => (
                                    <TeamMemberWindow
                                        key={member.name}
                                        member={member}
                                        index={memberIndex}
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