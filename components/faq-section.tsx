"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import localFont from "next/font/local";
import { HelpCircle, ChevronDown } from "lucide-react";
import { WindowControls } from "@/components/cyber-window";

const Hacked_KerX = localFont({
    src: "../public/fonts/Hacked-KerX.ttf",
    variable: "--custom-font",
});

const faqs = [
    {
        exeName: "FAQ_QUERY_01.EXE",
        question: "What exactly is Hack 6.0 - Obsidian Saga?",
        answer:
            "It is not just a hackathon—it is an epic fusion of creativity, caffeine, and code! Think of it as a 48-hour sprint where brilliant minds come together to solve real problems, build cool stuff, and win prestigious prizes.",
    },
    {
        exeName: "FAQ_QUERY_02.EXE",
        question: "Who can participate?",
        answer:
            "Whether you're an experienced developer, a UI/UX wizard, or a curious beginner with great ideas—everyone is welcome! Students, beginners, and pros across universities are invited.",
    },
    {
        exeName: "FAQ_QUERY_03.EXE",
        question: "How do I register?",
        answer:
            'Click the "Apply with Devfolio" button in the hero section or navbar, fill in your profile and team details, and submit! Registration is completely free.',
    },
    {
        exeName: "FAQ_QUERY_04.EXE",
        question: "What if I do not have a team?",
        answer:
            "No worries! We host team formation channels and sessions on Discord before the hackathon kicks off so you can connect with talented peers.",
    },
    {
        exeName: "FAQ_QUERY_05.EXE",
        question: "Can I participate solo?",
        answer:
            "Teams must have a minimum of 2 members and a maximum of 4 members to foster collaboration. We will assist you in finding teammates if needed!",
    },
    {
        exeName: "FAQ_QUERY_06.EXE",
        question: "Is there a registration fee?",
        answer:
            "No, HACK 6.0 is 100% free to attend! There are no registration fees, application charges, or hidden costs.",
    },
];

function FaqWindowItem({
                           faq,
                           index,
                           isOpen,
                           onToggle,
                       }: {
    faq: (typeof faqs)[number];
    index: number;
    isOpen: boolean;
    onToggle: () => void;
}) {
    const isPink = index % 2 === 0;
    const accentColor = isPink ? "#ff2d8d" : "#22d3ee";

    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="rounded-none bg-[#080a1c]/80 backdrop-blur-md border-2 border-[#1e1938] hover:border-[#ff2d8d]/50 font-mono overflow-hidden select-none transition-colors duration-300"
            style={{
                boxShadow: `4px 4px 0px 0px ${accentColor}`,
            }}
        >
            {/* Window Title Bar Header (Interactive Accordion Trigger) */}
            <div
                role="button"
                tabIndex={0}
                onClick={onToggle}
                onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onToggle();
                    }
                }}
                className="w-full px-3 py-2 border-b-2 border-[#1e1938] flex items-center justify-between select-none cursor-pointer bg-gradient-to-r from-[#211044]/90 via-[#131032]/90 to-[#080a1c]/90 text-left transition-colors hover:brightness-110"
                aria-expanded={isOpen}
            >
                <div className="flex items-center gap-2 truncate pr-2">
                    <span
                        style={{ backgroundColor: accentColor }}
                        className="w-2.5 h-2.5 shrink-0 shadow-[0_0_6px_currentColor]"
                    />
                    <span className="font-bold text-xs uppercase text-white tracking-wider truncate">
                        {faq.exeName} // {faq.question}
                    </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                    <WindowControls
                        closeColor={accentColor}
                        onClose={(e) => {
                            e.stopPropagation();
                            onToggle();
                        }}
                        onMinimize={(e) => {
                            e.stopPropagation();
                            onToggle();
                        }}
                        onMaximize={(e) => {
                            e.stopPropagation();
                            onToggle();
                        }}
                    />
                    <div
                        className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-white" : ""
                        }`}
                    >
                        <ChevronDown size={16} />
                    </div>
                </div>
            </div>

            {/* Window Inner Body */}
            <div className="m-1.5 p-4 bg-[#050718]/70 border border-white/5 shadow-[inset_1px_1px_0_rgba(255,255,255,0.06)]">
                <div className="flex items-center justify-between cursor-pointer" onClick={onToggle}>
                    <h3 className="font-mono text-sm sm:text-base font-bold text-white tracking-wide">
                        <span style={{ color: accentColor }} className="mr-2 font-black">
                            &gt;
                        </span>
                        {faq.question}
                    </h3>
                </div>

                <AnimatePresence initial={false}>
                    {isOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="overflow-hidden"
                        >
                            <div className="mt-3 pt-3 border-t border-white/10">
                                <p className="font-mono text-xs sm:text-sm leading-relaxed text-gray-300">
                                    {faq.answer}
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}

export default function FaqSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.08,
    });

    return (
        <section
            id="faq"
            className="relative overflow-hidden py-24 text-white font-mono select-none bg-transparent"
        >
            <div
                ref={ref}
                className="container relative mx-auto px-5 max-w-4xl"
            >
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center flex flex-col items-center"
                >
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#211044]/80 border border-[#7C3AED]/40 text-[#22d3ee] text-xs font-mono uppercase tracking-widest backdrop-blur-md mb-4 shadow-[0_0_15px_rgba(124,58,237,0.25)]">
                        <HelpCircle className="w-3.5 h-3.5 text-[#ff2d8d]" />
                        <span>District 06 // Information Hub</span>
                    </div>

                    <h2
                        className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-wider uppercase font-black ${Hacked_KerX.className}`}
                    >
                        Frequently <span className="text-[#ff2d8d] drop-shadow-[0_0_20px_rgba(255,45,141,0.6)]">Asked Questions</span>
                    </h2>

                    <div className="mx-auto mt-4 h-1 w-32 bg-gradient-to-r from-[#ff2d8d] via-[#7C3AED] to-[#22d3ee] shadow-[0_0_12px_#ff2d8d]" />

                    <p className="mx-auto mt-4 max-w-xl font-mono text-xs sm:text-sm md:text-base text-gray-300">
                        Got questions? Find clear answers to common inquiries below.
                    </p>
                </motion.div>

                {/* FAQ Accordion Windows List */}
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <FaqWindowItem
                            key={faq.question}
                            faq={faq}
                            index={index}
                            isOpen={openIndex === index}
                            onToggle={() =>
                                setOpenIndex(openIndex === index ? null : index)
                            }
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}