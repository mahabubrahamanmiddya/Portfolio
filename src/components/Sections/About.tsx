"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeading from "../UI/SectionHeading";
import Card from "../UI/Card";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { name: "REACTION SPEED (React)", value: 95, color: "#ff003c" },
  { name: "SHADOW TECHNIQUES (GSAP)", value: 100, color: "#9d00ff" },
  { name: "TACTICAL STRATEGY (Next.js)", value: 90, color: "#ff003c" },
  { name: "BLADE WEAPONS (TypeScript)", value: 90, color: "#9d00ff" },
  { name: "ARMOR DEFENSE (Tailwind CSS)", value: 95, color: "#ff003c" },
];

export function About() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const profileRef = useRef<HTMLDivElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);
  const barsRef = useRef<HTMLDivElement[]>([]);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    // Scroll trigger entrance for the panels
    gsap.fromTo(
      profileRef.current,
      { opacity: 0, x: -50 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
      }
    );

    gsap.fromTo(
      statsRef.current,
      { opacity: 0, x: 50 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
      }
    );

    // Animating the skill statistics bars on scroll
    barsRef.current.forEach((bar, index) => {
      const targetWidth = bar.getAttribute("data-value") || "0";
      gsap.fromTo(
        bar,
        { width: "0%" },
        {
          width: `${targetWidth}%`,
          duration: 1.5,
          ease: "power3.out",
          delay: index * 0.1,
          scrollTrigger: {
            trigger: bar,
            start: "top 90%",
          },
        }
      );
    });
  }, []);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative w-full min-h-screen py-24 px-6 md:px-16 bg-[#0a0a0a] border-b border-gray-900 select-none overflow-hidden"
    >
      {/* Background smoke effects */}
      <div className="fog-container opacity-10">
        <div className="fog-layer animate-smoke" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          act="ACT I: SHADOW REVELATION"
          title="Warrior's Profile"
          subtitle="Discover the stats of the frontend warrior"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-12">
          {/* Left Panel: Profile Screen */}
          <div ref={profileRef} className="lg:col-span-5 w-full">
            <Card borderAccent="red" className="flex flex-col items-center text-center p-8 bg-[#0f0f0f]/95 relative">
              {/* Profile Header */}
              <div className="mb-4">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] font-epic">
                  LEVEL 99 CHAMPION
                </span>
                <h3 className="text-2xl font-extrabold text-white uppercase font-epic mt-1 text-neon-glow-red">
                  MAHABUB R. MIDDYA
                </h3>
              </div>

              {/* Avatar Outline & Image */}
              <div className="relative w-64 h-64 border border-[#ff003c]/30 rounded bg-black/60 p-4 mb-6 group overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-t from-[#ff003c]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Stylized User Photo / Fallback */}
                {!imageError ? (
                  <Image
                    src="/profile.jpg"
                    alt="Mahabub Rahaman Middya"
                    fill
                    sizes="256px"
                    priority
                    onError={() => setImageError(true)}
                    className="object-cover rounded transition-all duration-500 group-hover:scale-105 filter contrast-[1.15] drop-shadow-[0_0_15px_rgba(255,0,60,0.45)] group-hover:brightness-[1.1]"
                    style={{ objectPosition: "center 10%" }}
                  />
                ) : (
                  <>
                    {/* Shadow Silhouette SVG (Shown if image is missing) */}
                    <svg
                      id="avatar-fallback-svg"
                      viewBox="0 0 512 512"
                      className="w-full h-full text-[#ff003c]/80 transition-all duration-500 shadow-silhouette group-hover:scale-105 group-hover:text-[#9d00ff]"
                    >
                      {/* Portrait silhouette */}
                      <path
                        fill="currentColor"
                        d="M256,64c-53.02,0-96,42.98-96,96c0,27.53,11.63,52.33,30.2,69.9C128.53,248.8,80,306.74,80,376c0,22.09,17.91,40,40,40h272 c22.09,0,40-17.91,40-40c0-69.26-48.53-127.2-110.2-146.1c18.57-17.57,30.2-42.37,30.2-69.9C352,106.98,309.02,64,256,64z"
                      />
                    </svg>

                    {/* Glowing Eyes overlay (Hidden by default, shown if image is missing) */}
                    <div
                      id="avatar-eyes"
                      className="absolute top-[125px] left-[118px] flex gap-[12px] pointer-events-none"
                    >
                      <div className="w-[3px] h-[3px] rounded-full bg-[#ff003c] shadow-[0_0_8px_#ff003c] animate-pulse" />
                      <div className="w-[3px] h-[3px] rounded-full bg-[#ff003c] shadow-[0_0_8px_#ff003c] animate-pulse" />
                    </div>
                  </>
                )}
              </div>

              {/* Attributes / Details */}
              <div className="w-full space-y-3 font-epic text-xs tracking-wider uppercase text-left border-t border-gray-800 pt-6">
                <div className="flex justify-between">
                  <span className="text-gray-500">CLASS:</span>
                  <span className="text-white font-bold">FRONTEND WARRIOR</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">FACTION:</span>
                  <span className="text-white font-bold">KOLKATA, IN</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">STYLE:</span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff003c] to-[#9d00ff] font-bold">
                    GOD LEVEL ANIMATION
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">ARENAS CONQUERED:</span>
                  <span className="text-[#ff003c] font-bold">40+ WEB DEV ARENAS</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Panel: Stats Bars & Bio */}
          <div ref={statsRef} className="lg:col-span-7 w-full space-y-6">
            <Card borderAccent="purple" className="p-8 bg-[#0f0f0f]/95">
              <h3 className="text-xl font-extrabold text-white uppercase font-epic mb-4 text-neon-glow-purple">
                Warrior Bio
              </h3>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed tracking-wider uppercase font-epic">
                A skilled frontend developer who code-slashes through pixel errors. Deep in Kolkata,
                crafting battle-ready digital interfaces using cutting edge weapons: React, Next.js, and high performance GSAP. Every website is built like a boss battle—flawless, intense, and jaw-dropping.
              </p>
            </Card>

            <Card className="p-8 bg-[#0f0f0f]/95 space-y-6">
              <h3 className="text-xl font-extrabold text-white uppercase font-epic mb-6 text-neon-glow-red">
                Weapon Statistics
              </h3>

              <div className="space-y-5">
                {STATS.map((stat, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-xs tracking-widest font-epic uppercase font-bold text-gray-300">
                      <span>{stat.name}</span>
                      <span style={{ color: stat.color }}>{stat.value}%</span>
                    </div>

                    {/* Progress Bar Container */}
                    <div className="h-6 w-full bg-black/60 border border-gray-900 rounded p-[2px] overflow-hidden">
                      <div
                        ref={(el) => {
                          if (el) barsRef.current[index] = el;
                        }}
                        data-value={stat.value}
                        className="h-full rounded relative clip-hexagon"
                        style={{
                          backgroundColor: stat.color,
                          boxShadow: `0 0 10px ${stat.color}`,
                          width: "0%",
                        }}
                      >
                        {/* Highlights layer on progress bar */}
                        <div className="absolute top-0 left-0 w-full h-[50%] bg-white/20" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
export default About;
