import type { Metadata } from "next";
import { MedievalSharp, Inter } from "next/font/google";
import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import { ShadowCursor } from "@/components/UI/ShadowCursor";
import { IntroLoader } from "@/components/UI/IntroLoader";
import { SoundController } from "@/components/UI/SoundController";
import { SmoothScroller } from "@/components/UI/SmoothScroller";
import "./globals.css";

const medievalSharp = MedievalSharp({
  variable: "--font-medievalsharp",
  subsets: ["latin"],
  weight: ["400"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Mahabub Rahaman Middya | God Level Frontend Portfolio",
  description: "A legendary Frontend Warrior and UI/UX Designer crafting high-performance, battle-ready web interfaces with stunning GSAP animations.",
  keywords: [
    "Frontend Developer",
    "UI/UX Designer",
    "GSAP Animations",
    "Next.js Portfolio",
    "React Developer",
    "Shadow Fight 2 Portfolio",
    "High Performance Web",
    "Creative Developer",
  ],
  authors: [{ name: "Mahabub Rahaman Middya" }],
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${medievalSharp.variable} ${inter.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#050505] text-[#f5f5f5] overflow-x-hidden">
        {/* Smooth inertial scroller wrapper */}
        <SmoothScroller />

        {/* Intro preloader screen */}
        <IntroLoader />

        {/* Dojo battle atmosphere sound player */}
        <SoundController />

        <div className="relative min-h-screen flex flex-col overflow-hidden">
          {/* Trailing canvas sword slash cursor */}
          <ShadowCursor />

          {/* Header and top arena links */}
          <Navbar />

          {/* Main content area */}
          <main className="flex-grow">
            {children}
          </main>

          {/* Bottom battlefield and Return to Dojo sword */}
          <Footer />
        </div>
      </body>
    </html>
  );
}
