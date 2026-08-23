"use client";

import type React from "react";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { scrollToSection } from "@/lib/scroll-utils";
import localFont from "next/font/local";
import { useGlitch } from "react-powerglitch";
import { useRouter } from "next/navigation";
import Link from "next/link";

const Hacked_KerX = localFont({
  src: "../public/fonts/Hacked-KerX.ttf",
  variable: "--custom-font",
});

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Timeline", href: "#timeline" },
  { name: "Prizes", href: "#prizes" },
  { name: "Judges", href: "#judges" },
  { name: "Sponsors", href: "#sponsors" },
  { name: "FAQ", href: "#faq" },
  { name: "Organizers", href: "#team-section" },
  { name: "Contact", href: "#contact" },
  { name: "Team", href: "/team" },
];

export default function Navbar() {
  const glitch = useGlitch({
    timing: {
      duration: 3950,
    },
    shake: false,
  });

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [showHackText, setShowHackText] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);

      // Show HACK 6.0 text when scrolled away from top
      const heroSection = document.getElementById("home");
      if (heroSection) {
        const heroHeight = heroSection.offsetHeight;
        setShowHackText(window.scrollY > heroHeight * 0.4);
      }

      // Update active section based on scroll position
      const sections = navLinks.map((link) => link.href.substring(1));

      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element && window.scrollY >= element.offsetTop - 220) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const router = useRouter();
  const handleNavLinkClick = (
      e: React.MouseEvent<HTMLAnchorElement>,
      href: string
  ) => {
    e.preventDefault();
    if (href.startsWith("/")) {
      router.push(href);
      setIsOpen(false);
      return;
    }
    const sectionId = href.substring(1);
    scrollToSection(sectionId);
    setIsOpen(false);
  };

  const navbarVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const linkVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.08,
        duration: 0.4,
      },
    }),
  };

  return (
      <motion.nav
          initial="hidden"
          animate="visible"
          variants={navbarVariants}
          className={cn(
              "fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-mono select-none",
              scrolled
                  ? "bg-[#080B24]/85 backdrop-blur-md py-3.5 shadow-[0_4px_30px_rgba(0,0,0,0.6)] border-b border-[#7C3AED]/20"
                  : "bg-transparent py-5"
          )}
      >
        <div className="container mx-auto px-4 flex justify-between items-center max-w-7xl">
          <div className="flex items-center">
            <AnimatePresence mode="wait">
              {!showHackText ? (
                  <motion.div
                      key="logos"
                      className="flex items-center"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                  >
                    {/* CSEC Logo - Link to external site */}
                    <motion.a
                        href="https://csec.nith.ac.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative w-[34px] h-[34px] sm:w-[42px] sm:h-[42px] mr-2 sm:mr-3 shrink-0"
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 0.2 }}
                    >
                      <Image
                          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/csec-RitzmBrgdmOMfzaijUqHFSmOVA4LzO.png"
                          alt="CSEC Logo"
                          fill
                          className="object-contain"
                          style={{
                            filter: "drop-shadow(0 0 10px rgba(34, 211, 238, 0.6))",
                          }}
                      />
                    </motion.a>

                    {/* Separator */}
                    <div className="h-5 sm:h-6 w-px bg-white/20 mx-1.5 sm:mx-2.5 shrink-0"></div>

                    {/* HACK Logo - Link to home section */}
                    <motion.a
                        href="#home"
                        onClick={(e) => handleNavLinkClick(e, "#home")}
                        className="relative w-[34px] h-[34px] sm:w-[42px] sm:h-[42px] mr-2 sm:mr-3 shrink-0"
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 0.2 }}
                    >
                      <Image
                          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image%20%2816%29_20250208_222328_0000-50pdDbAwyrTeA1mMlMT3c72vROO2oA.png"
                          alt="HACK Logo"
                          fill
                          className="object-contain"
                          style={{
                            filter: "drop-shadow(0 0 10px rgba(255, 45, 141, 0.6))",
                          }}
                      />
                    </motion.a>
                  </motion.div>
              ) : (
                  <motion.div
                      key="hacktext"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className={`${Hacked_KerX.className} whitespace-nowrap`}
                  >
                    <a
                        href="#home"
                        onClick={(e) => handleNavLinkClick(e, "#home")}
                        className="text-2xl md:text-3xl font-black text-[#ff2d8d] drop-shadow-[0_0_12px_rgba(255,45,141,0.6)] ml-1 tracking-wider"
                    >
                      HACK<span className="text-white drop-shadow-[0_0_12px_rgba(34,211,238,0.6)]"> 6.0</span>
                    </a>
                  </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-5 lg:space-x-7">
            <ul className="flex space-x-5 lg:space-x-7">
              {navLinks.map((link, i) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                    <motion.li key={link.name} custom={i} variants={linkVariants}>
                      <Link
                          href={link.href}
                          onClick={(e) => {
                            if (link.href.startsWith("#")) {
                              handleNavLinkClick(e, link.href);
                            }
                          }}
                          className={cn(
                              "text-xs lg:text-sm font-semibold tracking-wider text-gray-300 hover:text-[#22d3ee] transition-colors relative py-1",
                              isActive && "text-[#ff2d8d] font-bold"
                          )}
                      >
                        {link.name}
                        {isActive && (
                            <motion.div
                                layoutId="activeIndicator"
                                className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#ff2d8d] shadow-[0_0_10px_#ff2d8d]"
                            />
                        )}
                      </Link>
                    </motion.li>
                );
              })}
            </ul>

            <motion.div
                variants={linkVariants}
                custom={navLinks.length}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
              <a
                  href="https://hack-1158.devfolio.co/"
                  target="_blank"
                  rel="noopener noreferrer"
              >
                <Button className="bg-[#ff2d8d] hover:bg-[#ff2d8d]/90 text-white font-mono font-bold uppercase tracking-wider text-xs sm:text-sm px-5 py-2 h-auto rounded-lg shadow-[0_0_15px_rgba(255,45,141,0.4)] border border-[#ff2d8d]/50 transition-all">
                  Apply Now
                </Button>
              </a>
            </motion.div>
          </div>

          {/* Mobile Navigation Toggle */}
          <motion.button
              className="md:hidden text-white hover:text-[#ff2d8d] p-2 min-w-[44px] min-h-[44px] flex items-center justify-center transition-colors shrink-0"
              onClick={() => setIsOpen(!isOpen)}
              whileTap={{ scale: 0.9 }}
              aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X size={26} className="text-[#ff2d8d]" /> : <Menu size={26} />}
          </motion.button>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {isOpen && (
              <motion.div
                  className="md:hidden bg-[#080B24]/95 border-b border-[#7C3AED]/30 backdrop-blur-xl shadow-2xl max-h-[80vh] overflow-y-auto"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
              >
                <div className="container mx-auto px-4 py-4">
                  <ul className="flex flex-col space-y-2.5">
                    {navLinks.map((link, i) => {
                      const isActive = activeSection === link.href.substring(1);
                      return (
                          <motion.li
                              key={link.name}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.04 }}
                          >
                            <Link
                                href={link.href}
                                onClick={(e) => {
                                  if (link.href.startsWith("#")) {
                                    handleNavLinkClick(e, link.href);
                                  } else {
                                    setIsOpen(false);
                                  }
                                }}
                                className={cn(
                                    "text-sm font-semibold tracking-wider text-gray-300 hover:text-[#22d3ee] transition-colors block py-2 border-b border-white/5",
                                    isActive && "text-[#ff2d8d] font-bold pl-2 border-l-2 border-l-[#ff2d8d]"
                                )}
                            >
                              {link.name}
                            </Link>
                          </motion.li>
                      );
                    })}
                    <motion.li
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: navLinks.length * 0.04 }}
                        className="pt-2"
                    >
                      <a
                          href="https://hack-1158.devfolio.co/"
                          target="_blank"
                          rel="noopener noreferrer"
                      >
                        <Button className="bg-[#ff2d8d] hover:bg-[#ff2d8d]/90 text-white w-full shadow-[0_0_15px_rgba(255,45,141,0.4)] font-mono font-bold uppercase tracking-wider text-sm py-2.5 rounded-lg">
                          Apply Now
                        </Button>
                      </a>
                    </motion.li>
                  </ul>
                </div>
              </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
  );
}