"use client";

import type React from "react";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Instagram,
  Twitter,
  Linkedin,
  Sparkles,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import { FaDiscord } from "react-icons/fa";
import { scrollToSection } from "@/lib/scroll-utils";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const sectionId = href.substring(1);
      scrollToSection(sectionId);
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubscribed(true);
      setEmail("");

      setTimeout(() => {
        setIsSubscribed(false);
      }, 5000);
    }, 1000);
  };

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Timeline", href: "#timeline" },
    { label: "Prizes", href: "#prizes" },
    { label: "Judges", href: "#judges" },
    { label: "Sponsors", href: "#sponsors" },
  ];

  const resourceLinks = [
    {
      label: "Venue Guide",
      href: "https://dot-puma-97f.notion.site/Hack-6-0-Venue-19f095b2daf9809e86e5f0a3fcb7d3df",
      isExternal: true,
    },
    {
      label: "Hacker's Guide",
      href: "https://dot-puma-97f.notion.site/Hack-6-0-Hacker-s-Guide-19f095b2daf980058a2de1c0691aef59?pvs=74",
      isExternal: true,
    },
    {
      label: "Code of Conduct",
      href: "/coc",
      isExternal: false,
    },
    {
      label: "Community Discord",
      href: "https://discord.com/invite/kneqCFxKHY",
      isExternal: true,
    },
    {
      label: "FAQ",
      href: "#faq",
      isExternal: false,
    },
  ];

  const socialLinks = [
    {
      label: "Discord",
      href: "https://discord.com/invite/kneqCFxKHY",
      icon: FaDiscord,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/hacknith?igsh=N3VtczNwa3pjNjNo",
      icon: Instagram,
    },
    {
      label: "Twitter / X",
      href: "https://x.com/csec_nith?t=Ubyv6_7SLUkdaxtBS8MUew&s=09",
      icon: Twitter,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/nith-csec/",
      icon: Linkedin,
    },
  ];

  return (
    <footer className="relative w-full border-t border-[#7C3AED]/20 bg-[#050718] text-white font-mono select-none overflow-hidden">
      {/* Top Ambient Glow Ribbon */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#ff2d8d] to-transparent shadow-[0_0_15px_#ff2d8d]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* 4 Column Main Grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 pb-12">
          {/* Col 1: CSEC Brand & Description */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            <div>
              {/* Brand Logo & Name */}
              <div className="flex items-center gap-3">
                <Link
                  href="https://csec.nith.ac.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#080B24] border border-[#7C3AED]/30 p-2 transition-transform hover:scale-105 shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                >
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/csec-RitzmBrgdmOMfzaijUqHFSmOVA4LzO.png"
                    alt="CSEC Logo"
                    width={32}
                    height={32}
                    className="h-full w-full object-contain"
                  />
                </Link>
                <div>
                  <span className="text-xl font-bold tracking-wider text-white block">
                    CSEC
                  </span>
                  <span className="text-[10px] text-[#22d3ee] tracking-widest block uppercase">
                    NIT Hamirpur
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="mt-4 max-w-sm text-xs sm:text-sm leading-relaxed text-gray-400">
                Empowering student innovation through code, creativity, and collaboration across the premier national hackathon.
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#080B24] border border-white/10 text-gray-300 transition-all duration-200 hover:bg-[#ff2d8d]/20 hover:border-[#ff2d8d]/50 hover:text-[#ff2d8d] hover:shadow-[0_0_12px_rgba(255,45,141,0.3)]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 sm:col-span-1 space-y-4">
            <h4 className="flex items-center gap-1.5 text-sm font-bold text-white uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5 text-[#ff2d8d] shrink-0" />
              <span>Quick Links</span>
            </h4>

            <ul className="space-y-2 text-xs sm:text-sm">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="group inline-flex items-center gap-1.5 text-gray-400 transition-colors duration-200 hover:text-[#22d3ee]"
                  >
                    <ChevronRight className="h-3 w-3 text-gray-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#22d3ee]" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Resources */}
          <div className="lg:col-span-3 sm:col-span-1 space-y-4">
            <h4 className="flex items-center gap-1.5 text-sm font-bold text-white uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5 text-[#22d3ee] shrink-0" />
              <span>Resources</span>
            </h4>

            <ul className="space-y-2 text-xs sm:text-sm">
              {resourceLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.isExternal ? "_blank" : undefined}
                    rel={item.isExternal ? "noopener noreferrer" : undefined}
                    onClick={(e) => {
                      if (!item.isExternal && item.href.startsWith("#")) {
                        handleLinkClick(e, item.href);
                      }
                    }}
                    className="group inline-flex items-center gap-1.5 text-gray-400 transition-colors duration-200 hover:text-[#ff2d8d]"
                  >
                    <ChevronRight className="h-3 w-3 text-gray-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#ff2d8d]" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Stay Updated */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Stay Updated
            </h4>

            <p className="text-xs leading-relaxed text-gray-400">
              Subscribe to the HACK 6.0 newsletter for updates, schedule releases, and announcements.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2.5 pt-1">
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl bg-[#080B24] border border-white/10 px-3.5 py-2.5 text-xs text-white placeholder-gray-500 outline-none transition-all duration-200 focus:border-[#22d3ee] focus:shadow-[0_0_12px_rgba(34,211,238,0.2)]"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-[#ff2d8d] hover:bg-[#ff2d8d]/90 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_15px_rgba(255,45,141,0.3)] transition-all duration-200 hover:shadow-[0_0_20px_rgba(255,45,141,0.5)] active:scale-[0.99] disabled:opacity-60 cursor-pointer"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    <span>Subscribing...</span>
                  </span>
                ) : (
                  "Subscribe"
                )}
              </button>
            </form>

            {isSubscribed && (
              <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#22d3ee]">
                <CheckCircle2 size={14} className="shrink-0 text-[#22d3ee]" />
                <span>Thank you! You are subscribed.</span>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Horizontal Rule & Copyright */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© 2026 CSEC, NIT Hamirpur. All rights reserved.</p>

          <p className="flex items-center gap-1.5 font-medium text-gray-400">
            <span>Crafted with</span>
            <span className="text-[#ff2d8d]">♥</span>
            <span>for HACK 6.0</span>
          </p>
        </div>
      </div>
    </footer>
  );
}