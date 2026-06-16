"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Activity, Swords, Users, Landmark } from "lucide-react";
import SectionHeading from "../UI/SectionHeading";
import Card from "../UI/Card";

gsap.registerPlugin(ScrollTrigger);

interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix: string;
  desc: string;
  icon: React.ReactNode;
}

const STATS: StatItem[] = [
  {
    id: "commits",
    label: "Total Enemies Slain (Commits)",
    value: 2450,
    suffix: "+",
    desc: "Individual code pushes slinging logic across repositories.",
    icon: <Swords className="w-6 h-6 text-[#ff003c]" />,
  },
  {
    id: "repos",
    label: "Arenas Conquered (Repos)",
    value: 42,
    suffix: "",
    desc: "Conquered workspaces housing production applications.",
    icon: <Landmark className="w-6 h-6 text-[#9d00ff]" />,
  },
  {
    id: "allies",
    label: "Allies Recruited (Followers)",
    value: 148,
    suffix: "",
    desc: "Fellow developers and warriors tracking the path.",
    icon: <Users className="w-6 h-6 text-[#ff003c]" />,
  },
  {
    id: "years",
    label: "Years in Battle (Experience)",
    value: 6,
    suffix: "+",
    desc: "Seasons spent coding under extreme production stress.",
    icon: <Activity className="w-6 h-6 text-[#9d00ff]" />,
  },
];

export function GithubStats() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const graphPathRef = useRef<SVGPathElement | null>(null);
  const [counts, setCounts] = useState<{ [key: string]: number }>({
    commits: 0,
    repos: 0,
    allies: 0,
    years: 0,
  });

  useEffect(() => {
    // 1. Stat cards bounce-up reveal
    gsap.fromTo(
      cardsRef.current,
      { opacity: 0, y: 40, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "back.out(1.5)",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        },
      }
    );

    // 2. Numerical counter animation using GSAP
    STATS.forEach((stat) => {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: stat.value,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        },
        onUpdate: () => {
          setCounts((prev) => ({
            ...prev,
            [stat.id]: Math.floor(obj.val),
          }));
        },
      });
    });

    // 3. Animate SVG line graph path drawing
    const path = graphPathRef.current;
    if (path) {
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 2.5,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: path,
          start: "top 80%",
        },
      });
    }
  }, []);

  return (
    <section
      id="github"
      ref={containerRef}
      className="relative w-full min-h-screen py-24 px-6 md:px-16 bg-[#0a0a0a] border-b border-gray-900 select-none overflow-hidden"
    >
      {/* Fog Background */}
      <div className="fog-container opacity-10">
        <div className="fog-layer animate-smoke" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          act="ACT IX: BATTLE SCORES"
          title="Battle Stats"
          subtitle="Realtime scoring metrics and code effectiveness logs"
        />

        {/* Counter cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {STATS.map((stat, index) => {
            const isRed = index % 2 === 0;
            return (
              <div
                key={stat.id}
                ref={(el) => {
                  if (el) cardsRef.current[index] = el;
                }}
                className="w-full"
              >
                <Card
                  borderAccent={isRed ? "red" : "purple"}
                  className="p-6 bg-[#0f0f0f]/95 hover:border-[#ff003c]/35 flex flex-col justify-between h-[220px]"
                >
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-bold text-gray-500 tracking-[0.2em] font-epic uppercase">
                      STAT {index + 1}
                    </span>
                    <div className={`p-2 rounded border ${isRed ? "border-[#ff003c]/20" : "border-[#9d00ff]/20"} bg-black/60`}>
                      {stat.icon}
                    </div>
                  </div>

                  <div className="my-3">
                    <span className="text-[10px] font-bold text-gray-500 font-epic uppercase block mb-1">
                      {stat.label}
                    </span>
                    <h3 className="text-4xl md:text-5xl font-black text-white font-epic tracking-wider text-neon-glow-red select-none">
                      {counts[stat.id] || 0}
                      <span className="text-[#ff003c]">{stat.suffix}</span>
                    </h3>
                  </div>

                  <p className="text-[10px] text-gray-400 font-epic uppercase tracking-wider leading-relaxed border-t border-gray-900 pt-3 mt-auto">
                    {stat.desc}
                  </p>
                </Card>
              </div>
            );
          })}
        </div>

        {/* Damage / Effectiveness Chart */}
        <div className="mt-16">
          <Card borderAccent="purple" className="p-8 bg-[#0f0f0f]/95">
            <h4 className="text-lg font-bold text-white uppercase font-epic mb-6 tracking-widest text-neon-glow-purple flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#9d00ff]" /> COMBAT EFFECTIVENESS & RESPONSE GRAPH
            </h4>

            {/* Glowing neon SVG line chart */}
            <div className="w-full h-64 md:h-80 bg-black/40 rounded border border-gray-900 p-4 relative overflow-hidden flex items-end">
              <svg viewBox="0 0 1000 300" className="w-full h-full overflow-visible">
                {/* Horizontal grid lines */}
                <line x1="0" y1="50" x2="1000" y2="50" stroke="#170404" strokeWidth="1" strokeDasharray="5,5" />
                <line x1="0" y1="150" x2="1000" y2="150" stroke="#170404" strokeWidth="1" strokeDasharray="5,5" />
                <line x1="0" y1="250" x2="1000" y2="250" stroke="#170404" strokeWidth="1" strokeDasharray="5,5" />

                {/* Vertical grid lines */}
                <line x1="200" y1="0" x2="200" y2="300" stroke="#170404" strokeWidth="1" strokeDasharray="5,5" />
                <line x1="400" y1="0" x2="400" y2="300" stroke="#170404" strokeWidth="1" strokeDasharray="5,5" />
                <line x1="600" y1="0" x2="600" y2="300" stroke="#170404" strokeWidth="1" strokeDasharray="5,5" />
                <line x1="800" y1="0" x2="800" y2="300" stroke="#170404" strokeWidth="1" strokeDasharray="5,5" />

                {/* Glowing area under the line */}
                <path
                  d="M0,300 L0,220 L150,180 L300,240 L450,100 L600,160 L750,50 L900,90 L1000,20 L1000,300 Z"
                  fill="url(#gradient-glow)"
                  opacity="0.08"
                />

                {/* Animated neon line */}
                <path
                  ref={graphPathRef}
                  d="M0,220 L150,180 L300,240 L450,100 L600,160 L750,50 L900,90 L1000,20"
                  fill="none"
                  stroke="url(#gradient-line)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  style={{ filter: "drop-shadow(0 0 8px #ff003c)" }}
                />

                {/* Glow nodes / circles */}
                <circle cx="150" cy="180" r="5" fill="#ffffff" stroke="#ff003c" strokeWidth="2" />
                <circle cx="300" cy="240" r="5" fill="#ffffff" stroke="#ff003c" strokeWidth="2" />
                <circle cx="450" cy="100" r="5" fill="#ffffff" stroke="#ff003c" strokeWidth="2" />
                <circle cx="600" cy="160" r="5" fill="#ffffff" stroke="#ff003c" strokeWidth="2" />
                <circle cx="750" cy="50" r="5" fill="#ffffff" stroke="#ff003c" strokeWidth="2" />
                <circle cx="900" cy="90" r="5" fill="#ffffff" stroke="#ff003c" strokeWidth="2" />

                {/* SVG Definitions */}
                <defs>
                  <linearGradient id="gradient-line" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ff003c" />
                    <stop offset="50%" stopColor="#9d00ff" />
                    <stop offset="100%" stopColor="#ff003c" />
                  </linearGradient>
                  <linearGradient id="gradient-glow" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#ff003c" />
                    <stop offset="100%" stopColor="transparent" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Chart labels overlay */}
              <div className="absolute bottom-2 left-4 right-4 flex justify-between text-[8px] font-bold text-gray-500 uppercase tracking-widest font-epic pointer-events-none">
                <span>INTACT STACK</span>
                <span>RENDERING POTENCY</span>
                <span>LOADOUT SPEEDS</span>
                <span>COMPILER THREADS</span>
                <span>FINAL STABILITY</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
export default GithubStats;
