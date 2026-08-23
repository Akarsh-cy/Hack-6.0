"use client";
import React from "react";
import {
  Terminal,
  Shield,
  AlertCircle,
  Heart,
  Users,
  MessageSquare,
  Scale,
  Gavel,
  Phone,
  ArrowLeft,
} from "lucide-react";
import { motion } from "framer-motion";
import localFont from "next/font/local";
import Link from "next/link";

const Hacked_KerX = localFont({
  src: "../../public/fonts/Hacked-KerX.ttf",
  variable: "--custom-font",
});

function Page() {
  const sections = [
    {
      icon: <Shield className="w-6 h-6 text-[#22d3ee]" />,
      title: "Purpose",
      content:
        "Our code of conduct ensures a safe, inclusive, and productive environment for all participants. We are committed to providing a harassment-free experience for everyone, regardless of gender, age, sexual orientation, disability, physical appearance, body size, race, ethnicity, nationality, religion, or technology choices.",
    },
    {
      icon: <Heart className="w-6 h-6 text-[#ff2d8d]" />,
      title: "Expected Behavior",
      content:
        "Be respectful and inclusive of all participants. Exercise consideration and empathy in your speech and actions. Collaborate with others and be mindful of your surroundings and fellow participants.",
      bullets: [
        "Use welcoming and inclusive language",
        "Show respect for different viewpoints and experiences",
        "Accept constructive criticism gracefully",
        "Focus on what's best for the community",
        "Show empathy towards other community members",
      ],
    },
    {
      icon: <AlertCircle className="w-6 h-6 text-[#22d3ee]" />,
      title: "Unacceptable Behavior",
      content:
        "The following behaviors are considered harassment and are unacceptable within our community:",
      bullets: [
        "Violence, threats of violence, or violent language",
        "Discriminatory jokes and language",
        "Posting or displaying sexually explicit or violent material",
        "Personal insults or unwelcome sexual attention",
        "Trolling, insulting/derogatory comments",
        "Public or private harassment",
        "Publishing others' private information without permission",
        "Other conduct which could reasonably be considered inappropriate",
      ],
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-[#ff2d8d]" />,
      title: "Fair Play and Integrity",
      content:
        "Honesty and integrity should be upheld in all hackathon-related activities. Plagiarism, cheating, or misrepresentation of work will not be tolerated. Collaboration is encouraged, but intellectual property rights must be respected.",
      bullets: [
        "Do not submit projects that are not your own",
        "Do not copy code or designs from other participants",
        "Do not misrepresent your work or the work of others",
        "Do not engage in any form of academic dishonesty",
      ],
    },
    {
      icon: <Users className="w-6 h-6 text-[#22d3ee]" />,
      title: "Respect for Personal and Digital Privacy",
      content:
        "Participants must respect each other’s privacy, both physically and digitally. Unauthorized access to another person's data, accounts, or devices is not permitted.",
    },
    {
      icon: <Gavel className="w-6 h-6 text-[#ff2d8d]" />,
      title: "Reporting Violations",
      content:
        "If any participant experiences or witnesses a violation of this Code of Conduct, they should report it immediately to HACK 6.0 staff. The safety and well-being of all attendees are our top priorities.",
    },
    {
      icon: <Terminal className="w-6 h-6 text-[#22d3ee]" />,
      title: "Consequences of Violations",
      content:
        "The HACK 6.0 organizers reserve the right to take appropriate actions against individuals who violate the Code of Conduct. Consequences may include warnings, disqualification, removal from the event, or further legal action if necessary.",
    },
    {
      icon: <Users className="w-6 h-6 text-[#ff2d8d]" />,
      title: "Compliance and Participation",
      content:
        "All attendees, including participants, mentors, sponsors, and organizers, must abide by these guidelines at all event venues, workshops, and affiliated social gatherings.",
    },
    {
      icon: <Scale className="w-6 h-6 text-[#22d3ee]" />,
      title: "Scope",
      content:
        "This Code of Conduct applies to all event spaces, including hackathon venues, workshops, social events, online forums, and social media communications.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#050718] text-white font-mono select-none relative">
      {/* Navigation */}
      <nav className="container mx-auto px-6 flex items-center justify-between gap-x-4 fixed top-0 left-0 right-0 bg-[#080B24]/90 backdrop-blur-md py-3.5 shadow-2xl border-b border-[#7C3AED]/25 z-50">
        <div className="flex items-center gap-x-4">
          <Link
            href="/"
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#080B24] border border-white/10 p-1.5 shadow-[0_0_12px_rgba(34,211,238,0.25)]"
          >
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/csec-RitzmBrgdmOMfzaijUqHFSmOVA4LzO.png"
              alt="CSEC Logo"
              className="w-full h-full object-contain"
            />
          </Link>

          <div className="h-6 w-px bg-white/20"></div>

          <Link href="/">
            <span
              className={`font-bold text-2xl md:text-3xl text-white ${Hacked_KerX.className}`}
            >
              HACK <span className="text-[#ff2d8d]">6.0</span>
            </span>
          </Link>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-[#211044]/80 border border-[#7C3AED]/40 hover:border-[#22d3ee] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#22d3ee] transition-all"
        >
          <ArrowLeft size={14} />
          <span>Return Home</span>
        </Link>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-6 pt-32 pb-24 max-w-4xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-4">
            Code of <span className="text-[#ff2d8d] drop-shadow-[0_0_20px_rgba(255,45,141,0.6)]">Conduct</span>
          </h1>

          <div className="mx-auto mt-2 h-1 w-24 bg-gradient-to-r from-[#ff2d8d] via-[#7C3AED] to-[#22d3ee] mb-6" />

          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
            We, as members of the Computer Science and Engineers&apos; Community
            (CSEC) at NIT Hamirpur, pledge to create an inclusive, respectful,
            and secure environment for all participants of HACK 6.0.
          </p>
        </div>

        {/* Content Sections */}
        <div className="space-y-6">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              className="bg-[#080B24]/80 backdrop-blur-md rounded-2xl p-6 sm:p-7 border border-[#7C3AED]/25 hover:border-[#22d3ee]/50 shadow-[0_4px_24px_rgba(0,0,0,0.5)] transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="mt-1 p-2 rounded-xl bg-[#0D1230] border border-white/10 shrink-0">
                  {section.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-lg sm:text-xl font-bold mb-2 text-white">
                    {section.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-3">
                    {section.content}
                  </p>
                  {section.bullets && (
                    <ul className="list-disc list-inside text-xs sm:text-sm text-gray-400 space-y-1.5">
                      {section.bullets.map((bullet, idx) => (
                        <li key={idx} className="ml-2">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Contact Helpline */}
        <div className="mt-12 bg-[#080B24]/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-[#ff2d8d]/30 shadow-2xl">
          <div className="flex items-start gap-4">
            <div className="p-2.5 rounded-xl bg-[#ff2d8d]/15 border border-[#ff2d8d]/30 text-[#ff2d8d] shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold mb-2 text-white">Need Help or Support?</h2>
              <p className="text-xs sm:text-sm text-gray-300 mb-4 leading-relaxed">
                If you have any questions about our Code of Conduct or need to report an incident during the event, reach out to our team immediately.
              </p>
              <div className="flex flex-wrap gap-4 text-xs">
                <a href="tel:+916230646657" className="text-[#22d3ee] hover:underline font-bold">
                  +91 62306 46657
                </a>
                <span className="text-gray-600">•</span>
                <a href="tel:+919358257509" className="text-[#ff2d8d] hover:underline font-bold">
                  +91 93582 57509
                </a>
                <span className="text-gray-600">•</span>
                <a href="mailto:csec@nith.ac.in" className="text-[#22d3ee] hover:underline font-bold">
                  csec@nith.ac.in
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;
