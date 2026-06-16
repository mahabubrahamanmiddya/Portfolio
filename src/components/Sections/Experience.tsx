"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Swords, Shield, Trophy, Map } from "lucide-react";
import SectionHeading from "../UI/SectionHeading";
import Card from "../UI/Card";

gsap.registerPlugin(ScrollTrigger);

interface BattleRecord {
  date: string;
  role: string;
  arena: string;
  location: string;
  kills: string[];
  victoryBadge: string;
}

const EXPERIENCES: BattleRecord[] = [
  {
    date: "2024 - PRESENT",
    role: "SHADOW NINJA LEADER (Lead Frontend Developer)",
    arena: "Vercel Citadel / FinTech Corporation",
    location: "Kolkata (Remote)",
    kills: [
      "Commanded an elite cohort of 6 developers to construct a React-powered trade engine.",
      "Optimized load speeds by 40% using next-gen image cache compression and tree shaking spells.",
      "Established strict code quality guidelines, cutting bugs in production by 65%.",
    ],
    victoryBadge: "Iron Will Medal",
  },
  {
    date: "2022 - 2024",
    role: "ELITE VANGUARD CODER (Senior UI Engineer)",
    arena: "Google Dojo / HealthTech Arena",
    location: "Kolkata (On-Site)",
    kills: [
      "Engineered high-concurrency micro-frontends serving 10M+ warriors globally.",
      "Orchestrated responsive layouts and fluid canvas graphs with 60fps scrolling assurance.",
      "Refactored legacy Angular assets into React/Next stacks, increasing user retention by 25%.",
    ],
    victoryBadge: "Shattered Gate Badge",
  },
  {
    date: "2020 - 2022",
    role: "JUNIOR COMBAT FIGHTER (Software Developer)",
    arena: "Startup Dojo / Web Studio",
    location: "Kolkata",
    kills: [
      "Coded 30+ pixel-perfect landers using HTML5, CSS3, and modern GSAP transitions.",
      "Integrated secure REST pipelines and verified payload integrity profiles.",
      "Enhanced SEO strategies, pushing client sites to Google Page #1 ranks.",
    ],
    victoryBadge: "Initiate Sword Badge",
  },
];

export function Experience() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const bladeRef = useRef<HTMLDivElement | null>(null);
  const entriesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    // Grow the timeline blade down on scroll
    gsap.fromTo(
      bladeRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        transformOrigin: "top center",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 60%",
          end: "bottom 80%",
          scrub: true,
        },
      }
    );

    // Fade in and slide entries staggered
    entriesRef.current.forEach((entry) => {
      gsap.fromTo(
        entry,
        { opacity: 0, x: entry.classList.contains("entry-left") ? -60 : 60, scale: 0.9 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: entry,
            start: "top 80%",
          },
        }
      );
    });
  }, []);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative w-full min-h-screen py-24 px-6 md:px-16 bg-[#050505] border-b border-gray-900 select-none overflow-hidden"
    >
      {/* Fog Background */}
      <div className="fog-container opacity-10">
        <div className="fog-layer animate-smoke" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          act="ACT IV: BATTLE HISTORY"
          title="Conquests & Victories"
          subtitle="Battle history record of arenas conquered and achievements logged"
        />

        <div className="relative mt-20">
          {/* Vertical Timeline Blade */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[4px] -translate-x-1/2 bg-gray-900 pointer-events-none rounded">
            <div
              ref={bladeRef}
              className="w-full h-full bg-gradient-to-b from-[#ff003c] via-[#9d00ff] to-[#ff003c] shadow-[0_0_15px_#ff003c] rounded"
            />
          </div>

          <div className="space-y-16">
            {EXPERIENCES.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={index}
                  ref={(el) => {
                    if (el) entriesRef.current[index] = el;
                  }}
                  className={`flex flex-col md:flex-row items-stretch w-full relative ${
                    isEven ? "md:flex-row-reverse" : ""
                  } ${isEven ? "entry-right" : "entry-left"}`}
                >
                  {/* Timeline Blade Node Marker */}
                  <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full border-2 border-[#ff003c] bg-[#050505] shadow-[0_0_10px_#ff003c] -translate-x-1/2 flex items-center justify-center z-10 top-6 pointer-events-none animate-pulse">
                    <Swords className="w-3.5 h-3.5 text-[#ff003c]" />
                  </div>

                  {/* Left Column / Spacer */}
                  <div className="hidden md:block w-1/2" />

                  {/* Entry Card Column */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-8 md:pr-8">
                    <Card
                      borderAccent={isEven ? "red" : "purple"}
                      className="p-6 md:p-8 bg-[#0f0f0f]/95 hover:shadow-[0_10px_35px_rgba(0,0,0,0.95)]"
                    >
                      {/* Date and Location Badge */}
                      <div className="flex justify-between items-center text-[10px] font-bold text-gray-500 uppercase tracking-widest font-epic mb-3">
                        <span className="text-[#9d00ff]">{exp.date}</span>
                        <span className="flex items-center gap-1">
                          <Map className="w-3 h-3 text-gray-600" /> {exp.location}
                        </span>
                      </div>

                      {/* Job Title */}
                      <h3 className="text-xl font-extrabold text-white uppercase font-epic tracking-wider">
                        {exp.role}
                      </h3>

                      {/* Company Arena */}
                      <p className="text-xs text-[#ff003c] font-bold tracking-[0.2em] uppercase font-epic mt-1 mb-4 flex items-center gap-1.5 text-neon-glow-red">
                        <Shield className="w-3.5 h-3.5" /> {exp.arena}
                      </p>

                      {/* Achievements / Conquest lists */}
                      <div className="space-y-3 font-epic text-xs uppercase tracking-wide border-t border-gray-900 pt-4">
                        <span className="text-[10px] text-gray-500 font-bold tracking-widest flex items-center gap-1.5">
                          <Trophy className="w-3.5 h-3.5 text-yellow-500" /> ELIMINATED TARGETS (KILLS):
                        </span>
                        <ul className="space-y-2.5 text-gray-400">
                          {exp.kills.map((kill, i) => (
                            <li key={i} className="flex items-start gap-2 leading-relaxed">
                              <span className="text-[#ff003c] font-bold mt-0.5">•</span>
                              <span>{kill}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Victory Reward Badge tag */}
                      <div className="mt-5 pt-3 border-t border-gray-900/60 flex justify-between items-center text-[9px] font-bold uppercase tracking-wider font-epic text-gray-500">
                        <span>REWARD EARNED:</span>
                        <span className="text-[#ff003c]">{exp.victoryBadge}</span>
                      </div>
                    </Card>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
export default Experience;
