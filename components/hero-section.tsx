"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useGlitch } from "react-powerglitch"
import localFont from "next/font/local"
import Hero3DCity from "@/components/hero-3d-city"

const Hacked_KerX = localFont({
  src: "../public/fonts/Hacked-KerX.ttf",
  variable: "--custom-font",
})

export default function HeroSection() {
  // Main title glitch with pink/cyan slice tear
  const glitch = useGlitch({
    timing: {
      duration: 3950,
    },
    shake: false,
    glitchTimeSpan: {
      start: 0.15,
      end: 0.75,
    },
    slice: {
      count: 7,
      velocity: 15,
      minHeight: 0.02,
      maxHeight: 0.14,
      hueRotate: false,
    },
  })

  const targetDate = new Date("2025-03-21T23:59:00").getTime()

  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  })

  // Devfolio script
  useEffect(() => {
    const script = document.createElement("script")
    script.src = "https://apply.devfolio.co/v2/sdk.js"
    script.async = true
    script.defer = true
    document.body.appendChild(script)

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, [])

  // Countdown
  function calculateTimeLeft() {
    const now = new Date().getTime()
    const difference = targetDate - now

    if (difference <= 0) {
      return {
        days: "00",
        hours: "00",
        minutes: "00",
        seconds: "00",
      }
    }

    return {
      days: formatTime(
          Math.floor(difference / (1000 * 60 * 60 * 24))
      ),
      hours: formatTime(
          Math.floor((difference / (1000 * 60 * 60)) % 24)
      ),
      minutes: formatTime(
          Math.floor((difference / (1000 * 60)) % 60)
      ),
      seconds: formatTime(
          Math.floor((difference / 1000) % 60)
      ),
    }
  }

  function formatTime(time: number) {
    return time < 10 ? `0${time}` : `${time}`
  }

  useEffect(() => {
    setTimeLeft(calculateTimeLeft())

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const container = {
    hidden: {
      opacity: 0,
    },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.18,
        delayChildren: 0.25,
      },
    },
  }

  const item = {
    hidden: {
      y: 20,
      opacity: 0,
    },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  }

  return (
      <section id="home" className="relative min-h-screen select-none overflow-hidden bg-transparent">
        {/* 3D Animated 1980s Miami City Night Scene with Seamless Alpha Dissolve Mask */}
        <div className="absolute inset-0 z-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_65%,rgba(0,0,0,0.6)_85%,transparent_100%)]">
          <Hero3DCity />
        </div>

        {/* Ambient Dark Gradient Vignette for High Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050718]/80 via-transparent to-[#050718]/60 pointer-events-none z-[1]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(5,7,24,0.6)_100%)] pointer-events-none z-[1]" />

        {/* Seamless Soft Atmospheric Glow & Fog Spilling downward */}
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent via-[#050718]/50 to-[#050718] pointer-events-none z-[2]" />
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80vw] h-32 bg-[radial-gradient(ellipse_at_center,rgba(255,45,141,0.15),transparent_70%)] blur-2xl pointer-events-none z-[2]" />

        {/* Hero Interactive UI Layer */}
        <div className="relative z-10 min-h-screen flex flex-col justify-between pt-24 pb-12 sm:pb-16">
          {/* Main Hero Header / Title & CTA */}
          <div className="flex-1 flex items-center justify-center">
            <motion.div
                className="container mx-auto px-4 text-center max-w-4xl"
                variants={container}
                initial="hidden"
                animate="show"
            >
              {/* Event Badge / Tagline */}
              <motion.div variants={item} className="inline-block mb-3 sm:mb-4">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#211044]/80 border border-[#ff2d8d]/50 text-[#22d3ee] text-xs sm:text-sm font-mono uppercase tracking-widest backdrop-blur-md shadow-[0_0_15px_rgba(255,45,141,0.3)]">
                  <span className="w-2 h-2 rounded-full bg-[#22d3ee] animate-ping" />
                  <span>North India&apos;s Premier Hackathon</span>
                </div>
              </motion.div>

              {/* HACK 6.0 Glitch Title */}
              <motion.div variants={item} className="relative">
                <h1
                    className={`
                  relative
                  z-10
                  text-7xl
                  sm:text-9xl
                  md:text-[10rem]
                  lg:text-[11rem]
                  font-bold
                  leading-none
                  mb-4
                  sm:mb-6
                  text-white
                  ${Hacked_KerX.className}
                `}
                >
                  {/* HACK with glitch-only cyan/pink RGB split */}
                  <span className="relative inline-block">
                    {/* Cyan Glitch Clone */}
                    <span
                        ref={glitch.ref}
                        aria-hidden="true"
                        className="
                      absolute
                      inset-0
                      text-[#22d3ee]
                      opacity-80
                      pointer-events-none
                      mix-blend-screen
                      drop-shadow-[0_0_20px_#22d3ee]
                    "
                    >
                      HACK
                    </span>

                    {/* Base HACK text */}
                    <span
                        className="
                      relative
                      z-10
                      inline-block
                      text-[#ff2d8d]
                      drop-shadow-[0_0_25px_rgba(255,45,141,0.85)]
                    "
                    >
                      HACK
                    </span>
                  </span>{" "}

                  {/* 6.0 */}
                  <span
                      className="
                    text-white
                    drop-shadow-[0_0_25px_rgba(34,211,238,0.85)]
                  "
                  >
                    6.0
                  </span>
                </h1>
              </motion.div>

              {/* Hackathon Description */}
              <motion.p
                  variants={item}
                  className="max-w-2xl mx-auto text-gray-200 text-sm sm:text-base md:text-lg font-mono leading-relaxed mb-6 sm:mb-8 text-shadow-sm px-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
              >
                Cruise into the future of innovation. Join over 1,000+ passionate creators, developers, and visionaries for a 36-hour adrenaline-fueled building experience.
              </motion.p>

              {/* Devfolio Apply Button */}
              <motion.div
                  variants={item}
                  className="flex justify-center items-center"
              >
                <div
                    className="apply-button transform hover:scale-105 transition-transform duration-300 drop-shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                    data-hackathon-slug="hack-1158"
                    data-button-theme="dark-inverted"
                    style={{
                      height: "44px",
                      width: "312px",
                    }}
                >
                  Apply with Devfolio
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Registration Countdown Timer */}
          <div className="w-full px-4 pt-6">
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="max-w-xs sm:max-w-md md:max-w-2xl mx-auto"
            >
              <motion.div
                  variants={item}
                  className="
                mb-3
                text-center
                text-xs
                sm:text-sm
                md:text-base
                text-gray-300
                font-mono
                tracking-widest
                uppercase
                flex
                items-center
                justify-center
                gap-2
              "
              >
                <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#ff2d8d]" />
                <span>Registration Closes in</span>
                <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#ff2d8d]" />
              </motion.div>

              <div className="grid grid-cols-4 gap-2 sm:gap-3 md:gap-4">
                {Object.entries(timeLeft).map(([key, value], index) => {
                  const isPink = key === "days" || key === "seconds"

                  return (
                      <motion.div
                          key={key}
                          variants={item}
                          className="
                      bg-[#080a1c]/80
                      backdrop-blur-md
                      p-2.5
                      sm:p-3.5
                      md:p-4
                      border-2
                      border-[#1e1938]
                      hover:border-[#22d3ee]/60
                      shadow-[4px_4px_0_0_#ff2d8d,0_4px_20px_rgba(0,0,0,0.6)]
                      hover:shadow-[4px_4px_0_0_#22d3ee,0_4px_25px_rgba(34,211,238,0.25)]
                      flex
                      flex-col
                      items-center
                      justify-center
                      transition-all
                      duration-300
                      rounded-none
                    "
                          initial={{
                            opacity: 0,
                            y: 20,
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                          }}
                          transition={{
                            delay: 0.08 * index,
                            duration: 0.5,
                          }}
                      >
                        <div
                            className={`
                        text-2xl
                        sm:text-3xl
                        md:text-4xl
                        lg:text-5xl
                        font-bold
                        font-mono
                        mb-0.5
                        ${isPink ? "text-[#ff2d8d] drop-shadow-[0_0_12px_rgba(255,45,141,0.6)]" : "text-[#22d3ee] drop-shadow-[0_0_12px_rgba(34,211,238,0.6)]"}
                      `}
                        >
                          {value}
                        </div>

                        <div
                            className="
                        text-[10px]
                        sm:text-xs
                        md:text-sm
                        text-gray-300
                        uppercase
                        tracking-widest
                        font-mono
                      "
                        >
                          {key}
                        </div>
                      </motion.div>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
  )
}