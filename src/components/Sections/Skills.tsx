"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeading from "../UI/SectionHeading";
import Card from "../UI/Card";

gsap.registerPlugin(ScrollTrigger);

interface SkillWeapon {
  name: string;
  type: string;
  percentage: number;
  description: string;
  svgPath: React.ReactNode;
}

const WEAPONS: SkillWeapon[] = [
  {
    name: "React",
    type: "Shadow Katana",
    percentage: 95,
    description: "Slices through UI layers with lightning precision and reusable component mechanics.",
    svgPath: (
      <path
        fill="currentColor"
        d="M390,110 L120,380 C116,384 108,384 104,380 C100,376 100,368 104,364 L374,94 Z M102,382 C98,386 90,386 86,382 C82,378 82,370 86,366 L98,354 L114,370 Z"
      />
    ),
  },
  {
    name: "GSAP",
    type: "Shaolin Staff",
    percentage: 100,
    description: "Orchestrates seamless timeline rotations, morphs, and motion path spells.",
    svgPath: (
      <path
        fill="currentColor"
        d="M80,420 L420,80 M75,425 A5,5 0 1,1 85,415 M415,85 A5,5 0 1,1 425,75"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
    ),
  },
  {
    name: "Tailwind CSS",
    type: "Iron Shield",
    percentage: 95,
    description: "Protects layouts with utility-first defense screens and fully responsive coverage.",
    svgPath: (
      <path
        fill="currentColor"
        d="M256,80 C320,80 390,100 400,180 C400,280 320,380 256,432 C192,380 112,280 112,180 C122,100 192,80 256,80 Z M256,120 L256,380"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    ),
  },
  {
    name: "TypeScript",
    type: "Shadow Nunchaku",
    percentage: 90,
    description: "Enforces rigid structural compile-time safety and strict weapon handling.",
    svgPath: (
      <g stroke="currentColor" strokeWidth="6" fill="none" strokeLinecap="round">
        {/* Handle 1 */}
        <line x1="100" y1="380" x2="160" y2="320" />
        {/* Chain */}
        <path d="M160,320 Q220,280 256,320 Q292,360 352,320" strokeWidth="3" />
        {/* Handle 2 */}
        <line x1="352" y1="320" x2="412" y2="260" />
      </g>
    ),
  },
  {
    name: "Next.js",
    type: "Throwing Kunai",
    percentage: 90,
    description: "Deploys hybrid server actions and lightning static rendering to vanquish lag.",
    svgPath: (
      <path
        fill="currentColor"
        d="M256,80 L290,240 L380,256 L290,272 L256,432 L222,272 L132,256 L222,240 Z"
      />
    ),
  },
  {
    name: "Node.js",
    type: "Twin Sais / Daggers",
    percentage: 85,
    description: "Pierces backend pipelines with non-blocking, fast event loops.",
    svgPath: (
      <path
        fill="currentColor"
        d="M256,100 L270,360 M220,280 C220,240 292,240 292,280 M200,280 L312,280 M256,360 C256,380 256,412 256,412"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
    ),
  },
  {
    name: "DSA in Java",
    type: "Vanguard Battleaxe",
    percentage: 90,
    description: "Smashes algorithmic complexity matrices, utilizing optimized Java memory graphs and tree structures.",
    svgPath: (
      <g stroke="currentColor" strokeWidth="6" fill="none" strokeLinecap="round">
        <line x1="250" y1="420" x2="250" y2="120" />
        <path
          fill="currentColor"
          d="M250,150 C180,100 170,190 170,190 C170,190 180,280 250,230"
          strokeWidth="2"
        />
        <path
          fill="currentColor"
          d="M250,150 C320,100 330,190 330,190 C330,190 320,280 250,230"
          strokeWidth="2"
        />
        <line x1="250" y1="120" x2="250" y2="80" strokeWidth="4" />
      </g>
    ),
  },
];

export function Skills() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const slashOverlayRef = useRef<HTMLDivElement | null>(null);
  const [activeWeapon, setActiveWeapon] = useState<SkillWeapon | null>(null);

  useEffect(() => {
    // Weapons fade-in on scroll
    gsap.fromTo(
      cardsRef.current,
      { opacity: 0, y: 50, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        },
      }
    );
  }, []);

  const handleWeaponClick = (weapon: SkillWeapon) => {
    setActiveWeapon(weapon);

    // Trigger full screen slash line animation
    const overlay = slashOverlayRef.current;
    if (!overlay) return;

    const line = overlay.querySelector(".slash-line");
    const flash = overlay.querySelector(".slash-flash");

    // Play click slash animation
    gsap.killTweensOf([overlay, line, flash]);

    gsap.set(overlay, { display: "flex", opacity: 1 });
    // eslint-disable-next-line react-hooks/purity
    gsap.set(line, { scaleX: 0, rotate: (Math.random() - 0.5) * 30 });
    gsap.set(flash, { opacity: 0 });

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(overlay, { display: "none" });
      },
    });

    tl.to(line, {
      scaleX: 1.5,
      duration: 0.25,
      ease: "power4.in",
    })
      .to(flash, {
        opacity: 1,
        duration: 0.1,
      })
      .to(overlay, {
        opacity: 0,
        duration: 0.3,
        ease: "power2.out",
      });
  };

  return (
    <section
      id="skills"
      ref={containerRef}
      className="relative w-full min-h-screen py-24 px-6 md:px-16 bg-[#050505] border-b border-gray-900 select-none overflow-hidden"
    >
      {/* Visual Slash Overlay */}
      <div
        ref={slashOverlayRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-[999] hidden items-center justify-center bg-black/10"
      >
        <div className="slash-flash absolute inset-0 bg-white/20 opacity-0 pointer-events-none" />
        <div className="slash-line w-[150%] h-[15px] bg-[#ff003c] shadow-[0_0_40px_#ff003c] origin-center transform -rotate-12 pointer-events-none scale-x-0" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          act="ACT II: WEAPONS TRAINING"
          title="Skills Weapon Rack"
          subtitle="Click a weapon to equip and inspect stats"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {WEAPONS.map((weapon, index) => {
            const isActive = activeWeapon?.name === weapon.name;
            return (
              <div
                key={weapon.name}
                ref={(el) => {
                  if (el) cardsRef.current[index] = el;
                }}
                className="group relative"
              >
                <Card
                  onClick={() => handleWeaponClick(weapon)}
                  borderAccent={isActive ? "red" : "none"}
                  className={`flex flex-col h-[400px] justify-between transition-all duration-500 cursor-pointer ${
                    isActive
                      ? "border-[#ff003c] shadow-[0_0_20px_rgba(255,0,60,0.2)] bg-[#170404]/60"
                      : "hover:border-[#9d00ff]/30 hover:bg-[#0f0f0f]/95"
                  }`}
                >
                  {/* Weapon Slot label */}
                  <div className="flex justify-between items-center text-[10px] font-bold text-gray-500 uppercase tracking-widest font-epic mb-2">
                    <span>WEAPON SLOT {index + 1}</span>
                    <span className={isActive ? "text-[#ff003c] text-neon-glow-red" : "text-gray-400"}>
                      {isActive ? "EQUIPPED" : "UNASSIGNED"}
                    </span>
                  </div>

                  {/* Weapon Graphic Area */}
                  <div className="flex items-center justify-center flex-grow py-6 relative">
                    <div
                      className={`w-32 h-32 flex items-center justify-center text-gray-500 transition-all duration-500 group-hover:text-[#ff003c] group-hover:scale-110 group-hover:rotate-6 ${
                        isActive ? "text-[#ff003c] drop-shadow-[0_0_15px_#ff003c]" : "drop-shadow-[0_0_8px_black]"
                      }`}
                    >
                      <svg viewBox="0 0 500 500" className="w-full h-full">
                        {weapon.svgPath}
                      </svg>
                    </div>

                    {/* Interactive swing animations inside the card */}
                    <div className="absolute inset-0 border border-transparent group-hover:border-dashed group-hover:border-white/5 rounded pointer-events-none" />
                  </div>

                  {/* Weapon Info */}
                  <div className="border-t border-gray-800/80 pt-4 mt-auto">
                    <h3 className="text-lg font-bold text-white uppercase font-epic tracking-wider">
                      {weapon.name}
                    </h3>
                    <p className="text-[10px] text-[#9d00ff] font-bold tracking-[0.2em] uppercase font-epic mb-2">
                      {weapon.type}
                    </p>
                    <p className="text-xs text-gray-400 leading-relaxed font-epic tracking-wider h-12 overflow-hidden uppercase">
                      {weapon.description}
                    </p>

                    {/* Skill stat circle / progress */}
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-[10px] text-gray-500 tracking-wider font-epic font-bold">
                        BATTLE POTENCY:
                      </span>
                      <div className="flex items-center gap-2">
                        {/* Tiny glowing bar */}
                        <div className="w-24 h-1.5 bg-black/60 rounded border border-gray-800 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#ff003c] to-[#9d00ff]"
                            style={{ width: `${weapon.percentage}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-white font-epic">{weapon.percentage}%</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
export default Skills;
