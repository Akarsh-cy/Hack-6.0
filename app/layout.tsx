import type React from "react"
import "./globals.css"
import type { Metadata } from "next"
import { Inter, Poppins, JetBrains_Mono, Chakra_Petch, Silkscreen } from "next/font/google"

import HackBackground from "@/components/hack-background"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

const chakraPetch = Chakra_Petch({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
})

const silkscreen = Silkscreen({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-pixel",
  display: "swap",
})

export const metadata: Metadata = {
  title: "HACK 6.0 - The Ultimate Hackathon Experience",
  description:
    "Join HACK 6.0, the premier hackathon event for innovators, builders, and dreamers. Compete for prizes, network with industry leaders, and showcase your skills.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} ${jetbrainsMono.variable} ${chakraPetch.variable} ${silkscreen.variable}`}
    >
      <body>
        <HackBackground />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  )
}
