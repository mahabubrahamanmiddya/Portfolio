"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Hammer, Milestone, Layers } from "lucide-react";
import SectionHeading from "../UI/SectionHeading";
import Card from "../UI/Card";

gsap.registerPlugin(ScrollTrigger);

interface ArmorPiece {
  id: string;
  name: string;
  slot: string;
  description: string;
  items: string[];
  icon: React.ReactNode;
  align: "left" | "right";
  targetY: number; // offset on armor rack
}

const ARMOR_PIECES: ArmorPiece[] = [
  {
    id: "helmet",
    name: "Helmet of Focus",
    slot: "IDE & DESIGN SLOT",
    description: "Imbues the developer with precise code editing vision and pixel-perfect design alignment.",
    items: ["VS Code", "Figma", "Git", "Postman"],
    icon: <Milestone className="w-6 h-6 text-[#ff003c]" />,
    align: "left",
    targetY: -130,
  },
  {
    id: "chestplate",
    name: "Chestplate of Core",
    slot: "INFRASTRUCTURE SLOT",
    description: "Reinforces backend storage logic and shields server pipelines from payload strikes.",
    items: ["Docker", "PostgreSQL", "Redis", "GraphQL"],
    icon: <Shield className="w-6 h-6 text-[#9d00ff]" />,
    align: "right",
    targetY: -50,
  },
  {
    id: "gauntlets",
    name: "Gauntlets of Velocity",
    slot: "COMPILER & RUNTIME",
    description: "Accelerates compilation speeds and triggers instant hot-module reloads.",
    items: ["Vite", "Webpack", "Bun", "npm / yarn"],
    icon: <Hammer className="w-6 h-6 text-[#ff003c]" />,
    align: "left",
    targetY: 30,
  },
  {
    id: "greaves",
    name: "Greaves of Deployment",
    slot: "HOSTING & PLATFORMS",
    description: "Establishes a rock-solid production landing pad in cloud hosting environments.",
    items: ["Vercel", "AWS", "GitHub Actions", "Netlify"],
    icon: <Layers className="w-6 h-6 text-[#9d00ff]" />,
    align: "right",
    targetY: 110,
  },
];

export function Tools() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const standRef = useRef<HTMLDivElement | null>(null);
  const piecesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    // ScrollTrigger to assemble the armor pieces onto the center rack
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 60%",
        end: "bottom 90%",
        scrub: 1,
      },
    });

    // Set initial positions (exploded outward)
    ARMOR_PIECES.forEach((piece, index) => {
      const el = piecesRef.current[index];
      if (!el) return;

      const startX = piece.align === "left" ? -150 : 150;
      gsap.set(el, { x: startX, opacity: 0.1, scale: 0.85 });

      // Animate inward to center x=0 on scroll
      tl.to(
        el,
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power2.out",
        },
        index * 0.15
      );
    });
  }, []);

  return (
    <section
      id="tools"
      ref={containerRef}
      className="relative w-full min-h-screen py-24 px-6 md:px-16 bg-[#050505] border-b border-gray-900 select-none overflow-hidden"
    >
      {/* Smoke particles */}
      <div className="fog-container opacity-10">
        <div className="fog-layer animate-smoke" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          act="ACT VIII: ARMOR & GEAR"
          title="Armor & Tooling Gear"
          subtitle="Assemble your workspace technologies to defend production lines"
        />

        {/* Central assembly area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-20 relative">
          
          {/* Left/Right floating cards list */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8 order-2 lg:order-1">
            {ARMOR_PIECES.map((piece, index) => {
              const isRed = index % 2 === 0;
              return (
                <div
                  key={piece.id}
                  ref={(el) => {
                    if (el) piecesRef.current[index] = el;
                  }}
                  className="w-full"
                >
                  <Card
                    borderAccent={isRed ? "red" : "purple"}
                    className="p-6 bg-[#0f0f0f]/95 hover:border-[#ff003c]/35 relative"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <span className="text-[9px] font-bold text-gray-500 tracking-[0.25em] font-epic uppercase">
                          {piece.slot}
                        </span>
                        <h4 className="text-lg font-extrabold text-white uppercase font-epic mt-1 tracking-wider">
                          {piece.name}
                        </h4>
                      </div>
                      <div className={`p-2 rounded border ${isRed ? "border-[#ff003c]/20" : "border-[#9d00ff]/20"} bg-black/60`}>
                        {piece.icon}
                      </div>
                    </div>

                    <p className="text-xs text-gray-400 font-epic uppercase tracking-wider leading-relaxed mb-4 h-12 overflow-hidden">
                      {piece.description}
                    </p>

                    {/* Stat items */}
                    <div className="flex flex-wrap gap-1.5 border-t border-gray-900 pt-3 font-epic">
                      {piece.items.map((item) => (
                        <span
                          key={item}
                          className="text-[9px] font-bold text-white bg-white/5 border border-white/5 px-2 py-0.5 rounded uppercase tracking-widest"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </Card>
                </div>
              );
            })}
          </div>

          {/* Center Column: The Glowing Armor Rack Stand */}
          <div className="lg:col-span-4 flex justify-center order-1 lg:order-2 py-8 lg:py-0">
            <div
              ref={standRef}
              className="w-64 h-[420px] rounded-lg border border-dashed border-gray-800 bg-[#0f0f0f]/35 flex flex-col items-center justify-center relative p-6 shadow-inner"
            >
              {/* Runic Glow in center stand */}
              <div className="absolute inset-0 bg-radial-gradient from-[#ff003c]/5 to-transparent blur-[40px] pointer-events-none" />

              {/* Armor stand outline logo */}
              <div className="w-32 h-64 text-gray-800 pointer-events-none transition-colors duration-500 hover:text-[#ff003c]/20">
                <svg viewBox="0 0 100 200" className="w-full h-full drop-shadow-[0_0_20px_black]">
                  {/* Stand hanger and spine */}
                  <line x1="50" y1="20" x2="50" y2="180" stroke="currentColor" strokeWidth="4" />
                  {/* Cross hanger */}
                  <line x1="20" y1="60" x2="80" y2="60" stroke="currentColor" strokeWidth="4" />
                  {/* Base stand */}
                  <line x1="30" y1="180" x2="70" y2="180" stroke="currentColor" strokeWidth="6" />
                  {/* Faint hanger hook */}
                  <path d="M50,20 Q50,10 45,10" fill="none" stroke="currentColor" strokeWidth="3" />
                </svg>
              </div>

              {/* Assembler status tag */}
              <span className="absolute bottom-6 text-[10px] font-bold text-[#ff003c] font-epic tracking-[0.3em] uppercase text-neon-glow-red animate-pulse">
                GEAR ASSEMBLY AREA
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
export default Tools;
