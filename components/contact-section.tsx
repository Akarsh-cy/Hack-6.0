"use client";

import React, { useState } from "react";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  CheckCircle2,
  Radio,
} from "lucide-react";
import { motion } from "framer-motion";
import localFont from "next/font/local";
import CyberWindow from "@/components/cyber-window";

const Hacked_KerX = localFont({
  src: "../public/fonts/Hacked-KerX.ttf",
  variable: "--custom-font",
  fallback: ["monospace", "sans-serif"],
});

interface ContactItem {
  id: string;
  exeName: string;
  icon: typeof Mail;
  title: string;
  description: string;
  value: string;
  href: string;
  accentColor: string;
}

const contactChannels: ContactItem[] = [
  {
    id: "email",
    exeName: "MAIL_CLIENT.EXE",
    icon: Mail,
    title: "Email Dispatch",
    description: "Questions, partnerships, or inquiries",
    value: "csec@nith.ac.in",
    href: "mailto:csec@nith.ac.in",
    accentColor: "#22d3ee",
  },
  {
    id: "location",
    exeName: "VENUE_COORDINATES.EXE",
    icon: MapPin,
    title: "Venue Location",
    description: "Join us onsite at the main campus arena",
    value: "NIT Hamirpur, HP - 177005",
    href: "https://www.google.co.in/maps/place/NIT+Hamirpur",
    accentColor: "#ff2d8d",
  },
  {
    id: "phone",
    exeName: "VOICE_COMMS.EXE",
    icon: Phone,
    title: "Helpline Comms",
    description: "Student & Team Coordinators",
    value: "+91 62306 46657 / +91 93582 57509",
    href: "tel:+916230646657",
    accentColor: "#22d3ee",
  },
];

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      setTimeout(() => {
        setSubmitStatus("idle");
      }, 5000);
    }, 1000);
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8 }}
      className="relative py-24 px-4 sm:px-6 font-mono text-white select-none bg-transparent"
    >
      <div className="container relative mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-16 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#211044]/80 border border-[#7C3AED]/40 text-[#22d3ee] text-xs font-mono uppercase tracking-widest backdrop-blur-md mb-4 shadow-[0_0_15px_rgba(124,58,237,0.25)]">
            <Radio className="w-3.5 h-3.5 text-[#ff2d8d]" />
            <span>District 08 // Communication Station</span>
          </div>

          <h2
            className={`text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-[0.1em] sm:tracking-[0.15em] uppercase text-white ${Hacked_KerX.className}`}
          >
            GET <span className="text-[#ff2d8d] drop-shadow-[0_0_20px_rgba(255,45,141,0.6)]">IN TOUCH</span>
          </h2>

          <div className="mx-auto mt-4 h-1 w-32 bg-gradient-to-r from-[#ff2d8d] via-[#7C3AED] to-[#22d3ee] shadow-[0_0_12px_#ff2d8d]" />

          <p className="mx-auto mt-4 max-w-2xl font-mono text-xs sm:text-sm md:text-base text-gray-300">
            Have queries regarding HACK 6.0? Connect with the operations team through the transmission grid below.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left — DISPATCH_MESSAGE.EXE Window */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col"
          >
            <CyberWindow
              title="DISPATCH_MESSAGE.EXE"
              dropShadowColor="#ff2d8d"
              enableTilt={true}
              className="h-full"
            >
              <form onSubmit={handleSubmit} className="space-y-4 py-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block font-mono text-xs font-bold uppercase tracking-wider text-gray-300">
                      <span className="text-[#ff2d8d] font-black mr-1">&gt;</span>
                      SENDER_NAME
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Alex Chen"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-[#080a1c] border-2 border-[#1e1938] px-3.5 py-2.5 font-mono text-xs sm:text-sm text-white placeholder-gray-500 outline-none transition-all focus:border-[#22d3ee] focus:shadow-[3px_3px_0_#ff2d8d]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block font-mono text-xs font-bold uppercase tracking-wider text-gray-300">
                      <span className="text-[#22d3ee] font-black mr-1">&gt;</span>
                      SENDER_EMAIL
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@domain.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-[#080a1c] border-2 border-[#1e1938] px-3.5 py-2.5 font-mono text-xs sm:text-sm text-white placeholder-gray-500 outline-none transition-all focus:border-[#ff2d8d] focus:shadow-[3px_3px_0_#22d3ee]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block font-mono text-xs font-bold uppercase tracking-wider text-gray-300">
                    <span className="text-[#ff2d8d] font-black mr-1">&gt;</span>
                    SUBJECT_HEADER
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Hackathon Track Query / Sponsor Opportunity"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full bg-[#080a1c] border-2 border-[#1e1938] px-3.5 py-2.5 font-mono text-xs sm:text-sm text-white placeholder-gray-500 outline-none transition-all focus:border-[#22d3ee] focus:shadow-[3px_3px_0_#ff2d8d]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block font-mono text-xs font-bold uppercase tracking-wider text-gray-300">
                    <span className="text-[#22d3ee] font-black mr-1">&gt;</span>
                    MESSAGE_PAYLOAD
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Write your transmission here..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full resize-none bg-[#080a1c] border-2 border-[#1e1938] px-3.5 py-2.5 font-mono text-xs sm:text-sm text-white placeholder-gray-500 outline-none transition-all focus:border-[#ff2d8d] focus:shadow-[3px_3px_0_#22d3ee]"
                  />
                </div>

                {submitStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 bg-[#22d3ee]/15 border-2 border-[#22d3ee] p-3 font-mono text-xs font-bold text-[#22d3ee] shadow-[3px_3px_0_#ff2d8d]"
                  >
                    <CheckCircle2 size={16} className="shrink-0 text-[#22d3ee]" />
                    <span>TRANSMISSION SENT SUCCESSFULLY</span>
                  </motion.div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full cursor-pointer bg-gradient-to-r from-[#ff2d8d] via-[#7C3AED] to-[#22d3ee] hover:brightness-110 py-3 font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-white border-2 border-[#1e1938] shadow-[4px_4px_0_#22d3ee] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none disabled:opacity-60 flex items-center justify-center gap-2 transition-all"
                >
                  {isSubmitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      <span>TRANSMITTING...</span>
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      <span>[ TRANSMIT MESSAGE ]</span>
                    </>
                  )}
                </button>
              </form>
            </CyberWindow>
          </motion.div>

          {/* Right — Contact Channel Windows */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 flex flex-col gap-4 justify-between"
          >
            {contactChannels.map((item) => {
              const Icon = item.icon;
              const isPink = item.accentColor === "#ff2d8d";

              return (
                <div key={item.id} className="h-full">
                  <CyberWindow
                    title={item.exeName}
                    dropShadowColor={item.accentColor}
                    enableTilt={true}
                    className="h-full"
                  >
                    <div className="flex items-start gap-4 py-1">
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
                        <h3 className="font-bold text-sm sm:text-base text-white uppercase tracking-wide">
                          {item.title}
                        </h3>

                        <p className="font-mono text-xs text-gray-400 mt-0.5 leading-tight">
                          {item.description}
                        </p>

                        <a
                          href={item.href}
                          target={item.id === "location" ? "_blank" : undefined}
                          rel={item.id === "location" ? "noopener noreferrer" : undefined}
                          className="mt-2.5 inline-block font-mono text-xs sm:text-sm font-bold break-all transition-colors underline underline-offset-4"
                          style={{
                            color: item.accentColor,
                            textDecorationColor: item.accentColor,
                          }}
                        >
                          {item.value}
                        </a>
                      </div>
                    </div>
                  </CyberWindow>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}