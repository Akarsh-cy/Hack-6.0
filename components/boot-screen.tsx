"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import localFont from "next/font/local"

const Hacked_KerX = localFont({
  src: "../public/fonts/Hacked-KerX.ttf",
  variable: "--custom-font",
  fallback: ["monospace", "sans-serif"],
})

// Character definition with tuned physical properties for fast, punchy impact
interface LetterConfig {
  char: string
  colorClass: string
  glowClass: string
  delay: number
  bounceHeight: number
  rotateWobble: number
  shakeX: number
  isSpace?: boolean
}

// Fast & snappy staggered falling timing (total drop span ~0.85s)
const LETTERS: LetterConfig[] = [
  {
    char: "H",
    colorClass: "text-[#ff2d8d]",
    glowClass: "drop-shadow-[0_0_25px_rgba(255,45,141,0.85)]",
    delay: 0.0,
    bounceHeight: 16,
    rotateWobble: -2.5,
    shakeX: 4,
  },
  {
    char: "A",
    colorClass: "text-[#ff2d8d]",
    glowClass: "drop-shadow-[0_0_25px_rgba(255,45,141,0.85)]",
    delay: 0.14,
    bounceHeight: 13,
    rotateWobble: 3.0,
    shakeX: 3.5,
  },
  {
    char: "C",
    colorClass: "text-[#ff2d8d]",
    glowClass: "drop-shadow-[0_0_25px_rgba(255,45,141,0.85)]",
    delay: 0.28,
    bounceHeight: 15,
    rotateWobble: -2.0,
    shakeX: 4,
  },
  {
    char: "K",
    colorClass: "text-[#ff2d8d]",
    glowClass: "drop-shadow-[0_0_25px_rgba(255,45,141,0.85)]",
    delay: 0.42,
    bounceHeight: 18,
    rotateWobble: 2.8,
    shakeX: 5,
  },
  {
    char: " ",
    colorClass: "",
    glowClass: "",
    delay: 0,
    bounceHeight: 0,
    rotateWobble: 0,
    shakeX: 0,
    isSpace: true,
  },
  {
    char: "6",
    colorClass: "text-white",
    glowClass: "drop-shadow-[0_0_25px_rgba(34,211,238,0.85)]",
    delay: 0.58,
    bounceHeight: 16,
    rotateWobble: -3.0,
    shakeX: 4,
  },
  {
    char: ".",
    colorClass: "text-[#22d3ee]",
    glowClass: "drop-shadow-[0_0_20px_rgba(34,211,238,0.9)]",
    delay: 0.72,
    bounceHeight: 9,
    rotateWobble: 1.8,
    shakeX: 2.5,
  },
  {
    char: "0",
    colorClass: "text-white",
    glowClass: "drop-shadow-[0_0_25px_rgba(34,211,238,0.85)]",
    delay: 0.84,
    bounceHeight: 17,
    rotateWobble: -2.2,
    shakeX: 5,
  },
]

// Tiny pixel sparks emitted on each character's impact point
const IMPACT_SPARKS = [
  { dx: -16, dy: -12, color: "#ff2d8d", size: 3 },
  { dx: 18, dy: -14, color: "#22d3ee", size: 3 },
  { dx: -7, dy: -20, color: "#ff2d8d", size: 2 },
  { dx: 12, dy: -18, color: "#ffffff", size: 2.5 },
]

export default function BootScreen() {
  const [loading, setLoading] = useState(true)
  const [mounted, setMounted] = useState(false)
  const [isReducedMotion, setIsReducedMotion] = useState(false)

  useEffect(() => {
    setMounted(true)

    // Detect reduced motion preference
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
      setIsReducedMotion(mediaQuery.matches)
    }

    // Lock body scroll while booting
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    // Fast ~1.55s preloader duration: independent of heavy 3D assets/videos
    const timer = setTimeout(() => {
      setLoading(false)
      document.body.style.overflow = originalOverflow
    }, 1550)

    return () => {
      clearTimeout(timer)
      document.body.style.overflow = originalOverflow
    }
  }, [])

  if (!mounted) return null

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="minimal-boot-screen"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: isReducedMotion ? 1 : 1.02,
            filter: isReducedMotion ? "none" : "blur(6px)",
          }}
          transition={{
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed inset-0 z-[99999] flex items-center justify-center select-none overflow-hidden bg-[#050718]"
          style={{ willChange: "opacity, transform, filter" }}
        >
          {/* Deep Navy / Atmospheric Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#050718] via-[#080a21] to-[#050718] opacity-98 pointer-events-none" />

          {/* Ultra-subtle Centered Ambient Neon Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[55vw] h-[55vw] max-w-[550px] max-h-[550px] rounded-full bg-[radial-gradient(circle,rgba(255,45,141,0.08)_0%,rgba(124,58,237,0.06)_40%,transparent_70%)] blur-3xl pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] max-w-[400px] max-h-[400px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.07)_0%,transparent_65%)] blur-2xl pointer-events-none" />

          {/* Faint Cyber Scanline Texture */}
          <div
            className="absolute inset-0 pointer-events-none opacity-10"
            style={{
              backgroundImage: `repeating-linear-gradient(
                to bottom,
                rgba(255, 255, 255, 0.04) 0px,
                rgba(255, 255, 255, 0.04) 1px,
                transparent 1px,
                transparent 3px
              )`,
            }}
          />

          {/* ========================================================
              CORE HERO TYPOGRAPHY: FAST GRAVITY FALLING CHARACTERS
             ======================================================== */}
          <div className="relative z-10 flex items-baseline justify-center tracking-wider px-2 sm:px-4 max-w-full overflow-hidden">
            <h1
              className={`text-4xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[10.5rem] font-black uppercase select-none leading-none flex items-baseline whitespace-nowrap ${Hacked_KerX.className}`}
            >
              {LETTERS.map((item, idx) => {
                if (item.isSpace) {
                  return (
                    <span
                      key={`space-${idx}`}
                      className="w-2 sm:w-4 md:w-8 lg:w-10 inline-block"
                      aria-hidden="true"
                    />
                  )
                }

                const landingTime = item.delay + 0.22 // Fast impact time

                return (
                  <span
                    key={`char-${idx}-${item.char}`}
                    className="relative inline-block"
                  >
                    {/* Falling & Impacting Letter */}
                    <motion.span
                      className={`inline-block ${item.colorClass} ${item.glowClass}`}
                      initial={
                        isReducedMotion
                          ? { opacity: 0, y: 0 }
                          : {
                              opacity: 0,
                              y: -600,
                              scaleY: 1.2,
                              scaleX: 0.88,
                              rotate: item.rotateWobble * 2.2,
                            }
                      }
                      animate={
                        isReducedMotion
                          ? { opacity: 1, y: 0 }
                          : {
                              // Fast Gravity Fall -> Impact Squash -> Quick Bounce -> Settle
                              opacity: [0, 1, 1, 1, 1, 1, 1],
                              y: [
                                -600,
                                0,
                                -item.bounceHeight,
                                0,
                                -item.bounceHeight * 0.25,
                                0,
                                0,
                              ],
                              scaleY: [1.2, 0.8, 1.1, 0.95, 1.02, 0.99, 1],
                              scaleX: [0.88, 1.25, 0.93, 1.05, 0.98, 1.01, 1],
                              rotate: [
                                item.rotateWobble * 2.2,
                                item.rotateWobble,
                                -item.rotateWobble * 0.5,
                                item.rotateWobble * 0.2,
                                0,
                                0,
                                0,
                              ],
                              x: [
                                0,
                                item.shakeX,
                                -item.shakeX * 0.7,
                                item.shakeX * 0.35,
                                -item.shakeX * 0.1,
                                0,
                                0,
                              ],
                            }
                      }
                      transition={{
                        delay: item.delay,
                        duration: 0.46,
                        times: [0, 0.48, 0.66, 0.8, 0.9, 0.96, 1],
                        ease: [0.33, 0, 0.2, 1],
                      }}
                    >
                      {item.char}
                    </motion.span>

                    {/* Impact Flash Shockwave at Base */}
                    {!isReducedMotion && (
                      <motion.span
                        className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 sm:w-12 h-1.5 rounded-full pointer-events-none"
                        style={{
                          backgroundColor:
                            item.colorClass.includes("pink") ||
                            item.colorClass.includes("ff2d8d")
                              ? "#ff2d8d"
                              : "#22d3ee",
                          filter: "blur(4px)",
                        }}
                        initial={{ opacity: 0, scaleX: 0 }}
                        animate={{
                          opacity: [0, 0.85, 0],
                          scaleX: [0, 1.6, 0],
                        }}
                        transition={{
                          delay: landingTime,
                          duration: 0.2,
                          ease: "easeOut",
                        }}
                      />
                    )}

                    {/* Tiny Pixel Sparks on Ground Impact */}
                    {!isReducedMotion &&
                      IMPACT_SPARKS.map((spark, sIdx) => (
                        <motion.span
                          key={`spark-${idx}-${sIdx}`}
                          className="absolute bottom-0 left-1/2 rounded-[1px] pointer-events-none"
                          style={{
                            width: `${spark.size}px`,
                            height: `${spark.size}px`,
                            backgroundColor: spark.color,
                            boxShadow: `0 0 6px ${spark.color}`,
                          }}
                          initial={{ opacity: 0, x: 0, y: 0 }}
                          animate={{
                            opacity: [0, 1, 0],
                            x: [0, spark.dx * (sIdx % 2 === 0 ? 1 : -1)],
                            y: [0, spark.dy, spark.dy + 6],
                          }}
                          transition={{
                            delay: landingTime + 0.01,
                            duration: 0.25,
                            ease: "easeOut",
                          }}
                        />
                      ))}
                  </span>
                )
              })}
            </h1>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
