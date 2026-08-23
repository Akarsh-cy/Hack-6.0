"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Filter, ArrowLeft, Users } from "lucide-react";
import localFont from "next/font/local";
import { motion, AnimatePresence } from "framer-motion";
import CyberWindow from "@/components/cyber-window";

const Hacked_KerX = localFont({
  src: "../../public/fonts/Hacked-KerX.ttf",
  variable: "--custom-font",
  fallback: ["monospace", "sans-serif"],
});

interface TeamMember {
  name: string;
  batch: string;
  imgSrc: string;
}

const teamMembers: TeamMember[] = [
  // 2022 Batch
  {
    name: "Tanishq Verma",
    batch: "2022",
    imgSrc:
        "https://res.cloudinary.com/dnbf0uwku/image/upload/v1726945246/IMG_20240414_053937_668_nbxfaq.jpg",
  },
  {
    name: "Krishna Narzary",
    batch: "2022",
    imgSrc:
        "https://res.cloudinary.com/dvnrlqqpq/image/upload/v1728579687/krishna_zp05q6.jpg",
  },
  {
    name: "Tanishq Chauhan",
    batch: "2022",
    imgSrc:
        "https://res.cloudinary.com/dnbf0uwku/image/upload/v1726945307/IMG_20231001_124926_evwtzl.jpg",
  },
  {
    name: "Shryansh",
    batch: "2022",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738136152/csec_shry_kwh5tn.jpg",
  },
  {
    name: "Harshal",
    batch: "2022",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738079965/Harshal_1_ljrjiy.jpg",
  },
  {
    name: "Kirti Sharma",
    batch: "2022",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738080065/IMG-20241110-WA0018_1_anaulw.jpg",
  },
  {
    name: "Arshita",
    batch: "2022",
    imgSrc:
        "https://res.cloudinary.com/dnbf0uwku/image/upload/v1726945377/IMG_20240920_223145_tc4rbp.jpg",
  },
  {
    name: "Prince Jaiswal",
    batch: "2022",
    imgSrc:
        "https://res.cloudinary.com/dnbf0uwku/image/upload/v1726945441/IMG_20230720_192947_flr5wg.jpg",
  },
  {
    name: "Aditya Kumar",
    batch: "2022",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738080338/IMG_0237_beywm0.jpg",
  },
  {
    name: "Tanmay Sharma",
    batch: "2022",
    imgSrc:
        "https://res.cloudinary.com/dnif0edly/image/upload/v1728535568/IMG-20240307-WA0033_mfojpp.jpg",
  },
  {
    name: "Ankush Thakur",
    batch: "2022",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738080439/IMG_20240720_122823_ikkncj.jpg",
  },
  {
    name: "Arnav Gupta",
    batch: "2022",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738080697/e6a54564-6a33-48e1-ac19-e847758fd349_hqfhh8.jpg",
  },
  {
    name: "Avinash Sharma",
    batch: "2022",
    imgSrc:
        "https://res.cloudinary.com/dnbf0uwku/image/upload/v1739191084/AVIN_exe_uu0yqx_k2wamg.webp",
  },
  {
    name: "Himanshu Gupta",
    batch: "2022",
    imgSrc:
        "https://res.cloudinary.com/dvnrlqqpq/image/upload/v1739194635/WhatsApp_Image_2025-02-10_at_18.19.54_eddb4d72_dah6jq.jpg",
  },
  {
    name: "Akash Kanwar",
    batch: "2022",
    imgSrc:
        "https://res.cloudinary.com/dvnrlqqpq/image/upload/v1739960542/akash_bqdy3d.jpg",
  },

  // 2023 Batch
  {
    name: "Isha",
    batch: "2023",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738080640/IMG_5198_xz4pzl.jpg",
  },
  {
    name: "Chhavi Thakur",
    batch: "2023",
    imgSrc:
        "https://res.cloudinary.com/dnbf0uwku/image/upload/v1726944805/IMG-20240308-WA0077_nq107z.jpg",
  },
  {
    name: "Lakshay Lalia",
    batch: "2023",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738080749/IMG_20241101_171749_392_auyw2u.jpg",
  },
  {
    name: "Saksham Chhabra",
    batch: "2023",
    imgSrc:
        "https://res.cloudinary.com/dnbf0uwku/image/upload/v1741525859/IMG-20240323-WA0015_dcsbh7_exdrze.jpg",
  },
  {
    name: "Navdeep Singh",
    batch: "2023",
    imgSrc:
        "https://res.cloudinary.com/dnbf0uwku/image/upload/v1726944985/IMG_4625-1_xkfqoy.jpg",
  },
  {
    name: "Piyush",
    batch: "2023",
    imgSrc:
        "https://res.cloudinary.com/dnbf0uwku/image/upload/v1726945016/24-09-20_14-31-12-521_nop1fo.jpg",
  },
  {
    name: "Prince Khandelwal",
    batch: "2023",
    imgSrc:
        "https://res.cloudinary.com/dnbf0uwku/image/upload/v1726945058/IMG-20240920-WA0013_l6p9tg.jpg",
  },
  {
    name: "Piyush Mishra",
    batch: "2023",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738138149/IMG-20250112-WA0084_akkh6m.jpg",
  },
  {
    name: "Ayush Sharma",
    batch: "2023",
    imgSrc:
        "https://res.cloudinary.com/dnbf0uwku/image/upload/v1726945095/IMG-20240513-WA0233_jgmvog.jpg",
  },
  {
    name: "Avirat Mahajan",
    batch: "2023",
    imgSrc:
        "https://res.cloudinary.com/dnbf0uwku/image/upload/v1726945139/IMG-20240410-WA0016_eow17z.jpg",
  },
  {
    name: "Vansh Pal",
    batch: "2023",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738080858/WIN_20240415_20_11_54_Pro_zw1squ.jpg",
  },
  {
    name: "Sujal Choudhary",
    batch: "2023",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738091293/sujal_sosrec_ghouip.jpg",
  },
  {
    name: "Anshuman Kapoor",
    batch: "2023",
    imgSrc:
        "https://res.cloudinary.com/dvnrlqqpq/image/upload/v1728535411/anshuman_ugy7ne.jpg",
  },
  {
    name: "Abhay Chaudhary",
    batch: "2023",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738081032/IMG-20240920-WA0002_kxrj0r.jpg",
  },
  {
    name: "Aanya Soni",
    batch: "2023",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738082046/IMG_5200_uwq9wi.jpg",
  },
  {
    name: "Himanshu Mahajan",
    batch: "2023",
    imgSrc:
        "https://res.cloudinary.com/dnbf0uwku/image/upload/v1726945205/formal_oi5vpb.jpg",
  },
  {
    name: "Ishan Choudhary",
    batch: "2023",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738082088/IMG_20240921_005315_qwh3dd.jpg",
  },
  {
    name: "Harsh Goel",
    batch: "2023",
    imgSrc:
        "https://res.cloudinary.com/dvnrlqqpq/image/upload/v1731838897/WhatsApp_Image_2024-11-17_at_15.51.00_2b583045_kqcd5x.jpg",
  },
  {
    name: "pratyush pragyey",
    batch: "2023",
    imgSrc:
        "https://res.cloudinary.com/dvnrlqqpq/image/upload/v1721114549/rptdgsgi7qzijyojnja0.jpg",
  },
  {
    name: "Rudesh Kumar",
    batch: "2023",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738082144/photo_k91tqe.jpg",
  },

  // 2024 Batch
  {
    name: "Lavish",
    batch: "2024",
    imgSrc:
        "https://res.cloudinary.com/duezus2xn/image/upload/v1738075460/lavish_mupjh3.jpg",
  },
  {
    name: "Prashant Thakur",
    batch: "2024",
    imgSrc:
        "https://res.cloudinary.com/duezus2xn/image/upload/v1738075650/prashant_2_vsdpsb.jpg",
  },
  {
    name: "Aryan Sharma",
    batch: "2024",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738087174/IMG_20241120_152145246_HDR_pavhc9.jpg",
  },
  {
    name: "Sanket Singh Sameer",
    batch: "2024",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738087686/1000156654-01_ridyfs.jpg",
  },
  {
    name: "Raman Bansal",
    batch: "2024",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738088074/profile_badm2f.jpg",
  },
  {
    name: "Utkarsh Shukla",
    batch: "2024",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738088144/IMG-20241220-WA0110_qptedf.jpg",
  },
  {
    name: "Anshu Kumari",
    batch: "2024",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738134087/IMG_20250128_201927_kwt4vg.jpg",
  },
  {
    name: "Avadhi",
    batch: "2024",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738134129/20250128_204711_h36r6t.jpg",
  },
  {
    name: "Anilove",
    batch: "2024",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738088682/IMG20241110215944_qx4ejt.jpg",
  },
  {
    name: "Bhola Prasad Sah",
    batch: "2024",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738088411/1738076772514_ql73vg.jpg",
  },
  {
    name: "Tanmay Singh",
    batch: "2024",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738134170/IMG-20240818-WA0002_dolerx.jpg",
  },
  {
    name: "Tanisha",
    batch: "2024",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738088626/IMG_20241207_155127_mls1zh.jpg",
  },
  {
    name: "Aakriti",
    batch: "2024",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738089007/IMG_20250128_235644_197_yttpst.jpg",
  },
  {
    name: "Chetna Singh",
    batch: "2024",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738134304/c823d071-af30-45a7-9182-a85015e0cb33_fn17g3.jpg",
  },
  {
    name: "Divyam",
    batch: "2024",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738134704/WhatsApp_Image_2024-11-10_at_10.47.39_PM_lpvlpg.jpg",
  },
  {
    name: "Sujal",
    batch: "2024",
    imgSrc:
        "https://res.cloudinary.com/dkcrhkz4m/image/upload/v1738089730/IMG_20241030_184111_nlzhqz.jpg",
  },
];

const getRole = (batch: string) => {
  switch (batch) {
    case "2024":
      return "Member";
    case "2023":
      return "Executive";
    case "2022":
      return "Lead";
    default:
      return "Team Member";
  }
};

const getRoleBadgeStyle = (batch: string) => {
  switch (batch) {
    case "2022":
      return "bg-[#ff2d8d]/20 text-[#ff2d8d] border-[#ff2d8d]/40";
    case "2023":
      return "bg-[#22d3ee]/20 text-[#22d3ee] border-[#22d3ee]/40";
    case "2024":
      return "bg-[#7C3AED]/20 text-[#7C3AED] border-[#7C3AED]/40";
    default:
      return "bg-white/10 text-gray-300 border-white/20";
  }
};

function MemberWindowCard({ member, index }: { member: TeamMember; index: number }) {
  const [imgError, setImgError] = useState(false);
  const isPink = index % 2 === 0;
  const accentColor = isPink ? "#ff2d8d" : "#22d3ee";
  const exeName = `MEMBER_${String(index + 1).padStart(2, "0")}.EXE`;

  return (
      <CyberWindow
          title={exeName}
          dropShadowColor={accentColor}
          enableTilt={true}
          className="h-full"
      >
        <div className="flex flex-col justify-between h-full">
          {/* Photo Container */}
          <div className="relative aspect-[4/5] overflow-hidden bg-[#080a1c] border border-white/10 mb-3">
            {/* Top Right Batch Tag */}
            <div className="absolute top-2 right-2 z-20">
              <span className="bg-[#080a1c]/90 border border-white/20 px-2 py-0.5 font-mono text-[9px] font-bold text-white shadow-md">
                BATCH {member.batch}
              </span>
            </div>

            <img
                src={imgError ? "/placeholder.svg" : member.imgSrc}
                alt={member.name}
                onError={() => setImgError(true)}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Dark Bottom Gradient */}
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#080a1c] to-transparent pointer-events-none" />
          </div>

          {/* Details Panel */}
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span
                  style={{ backgroundColor: accentColor }}
                  className="w-2 h-2 shrink-0 shadow-[0_0_8px_currentColor]"
              />
              <h3 className="font-mono text-sm sm:text-base font-bold text-white tracking-wide truncate">
                {member.name}
              </h3>
            </div>

            <div className="flex items-center gap-2 mt-2">
              <span
                  className={`inline-block border px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${getRoleBadgeStyle(
                      member.batch
                  )}`}
              >
                {getRole(member.batch)}
              </span>
              <span className="text-[10px] font-mono text-gray-400">
                CSE // NITH
              </span>
            </div>
          </div>
        </div>
      </CyberWindow>
  );
}

export default function TeamPage() {
  const [selectedYear, setSelectedYear] = useState<number | null>(null);

  const filteredMembers = useMemo(() => {
    return selectedYear
        ? teamMembers.filter((member) => Number(member.batch) === selectedYear)
        : teamMembers;
  }, [selectedYear]);

  const yearFilters = [
    { label: "All Members", value: null, count: teamMembers.length },
    {
      label: "Lead Organizers (2022)",
      value: 2022,
      count: teamMembers.filter((m) => m.batch === "2022").length,
    },
    {
      label: "Executive Committee (2023)",
      value: 2023,
      count: teamMembers.filter((m) => m.batch === "2023").length,
    },
    {
      label: "Team Members (2024)",
      value: 2024,
      count: teamMembers.filter((m) => m.batch === "2024").length,
    },
  ];

  return (
      <div id="team" className="min-h-screen bg-[#050718] text-white font-mono select-none relative">
        {/* Navigation Bar */}
        <nav className="fixed top-0 left-0 right-0 z-50 border-b-2 border-[#1e1938] bg-[#080B24]/90 backdrop-blur-md py-3.5 shadow-2xl">
          <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between max-w-7xl">
            <div className="flex items-center gap-3">
              <Link
                  href="/"
                  className="h-10 w-10 border-2 border-[#1e1938] bg-[#080B24] p-1.5 flex items-center justify-center transition-transform hover:scale-105 shadow-[2px_2px_0_#ff2d8d]"
              >
                <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/csec-RitzmBrgdmOMfzaijUqHFSmOVA4LzO.png"
                    alt="CSEC Logo"
                    className="h-full w-full object-contain"
                />
              </Link>

              <div>
                <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white block">
                  CSEC // NIT HAMIRPUR
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Link
                  href="/"
                  className="inline-flex items-center gap-2 bg-[#211044]/90 border-2 border-[#ff2d8d] hover:border-[#22d3ee] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#22d3ee] shadow-[2px_2px_0_#ff2d8d] transition-all"
              >
                <ArrowLeft size={14} />
                <span>RETURN_ROOT</span>
              </Link>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <div className="container mx-auto px-4 sm:px-6 pt-32 pb-24 max-w-7xl">
          {/* Header */}
          <div className="mb-14 text-center flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-none bg-[#211044]/80 border-2 border-[#ff2d8d] text-[#22d3ee] text-xs font-mono uppercase tracking-widest backdrop-blur-md mb-4 shadow-[3px_3px_0_#22d3ee]">
              <Users className="w-3.5 h-3.5 text-[#ff2d8d]" />
              <span>SYSTEM_DIRECTORY://COMPLETE_ROSTER</span>
            </div>

            <h1
                className={`mb-4 text-4xl sm:text-5xl md:text-6xl text-white drop-shadow-[0_0_20px_rgba(255,45,141,0.6)] ${Hacked_KerX.className}`}
            >
              Team <span className="text-[#ff2d8d]">CSEC</span>
            </h1>

            <div className="mx-auto mt-2 h-1 w-28 bg-gradient-to-r from-[#ff2d8d] via-[#7C3AED] to-[#22d3ee]" />

            <p className="mx-auto mt-4 max-w-2xl text-xs sm:text-sm md:text-base text-gray-300 leading-relaxed">
              Meet the passionate individuals who drive innovation, creativity, and technological excellence across HACK 6.0.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="mb-12">
            <div className="mx-auto max-w-3xl border-2 border-[#1e1938] bg-[#080B24]/80 backdrop-blur-md p-4 sm:p-5 shadow-[4px_4px_0_#22d3ee]">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-300">
                  <Filter size={14} className="text-[#22d3ee]" />
                  <span>FILTER_BY_BATCH:</span>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2">
                  {yearFilters.map((filter) => {
                    const isActive = selectedYear === filter.value;
                    return (
                        <button
                            key={filter.label}
                            onClick={() => setSelectedYear(filter.value)}
                            className={`cursor-pointer border-2 border-[#1e1938] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
                                isActive
                                    ? "bg-[#ff2d8d] text-white shadow-[2px_2px_0_#22d3ee] -translate-y-0.5"
                                    : "bg-[#0D1230] text-gray-300 hover:border-[#22d3ee]/50 hover:text-white"
                            }`}
                        >
                          <span>{filter.label}</span>
                          <span
                              className={`ml-1.5 px-1.5 py-0.5 text-[10px] font-bold ${
                                  isActive ? "bg-white text-[#ff2d8d]" : "bg-white/10 text-gray-400"
                              }`}
                          >
                            {filter.count}
                          </span>
                        </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Team Members Grid */}
          <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-7"
          >
            <AnimatePresence>
              {filteredMembers.map((member, index) => (
                  <motion.div
                      key={member.name}
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="h-full"
                  >
                    <MemberWindowCard member={member} index={index} />
                  </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
  );
}