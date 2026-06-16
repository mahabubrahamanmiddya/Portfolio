"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Swords, ExternalLink, Trophy, ShieldAlert, Code } from "lucide-react";
import SectionHeading from "../UI/SectionHeading";
import Card from "../UI/Card";
import Button from "../UI/Button";

gsap.registerPlugin(ScrollTrigger);

interface Project {
  level: string;
  name: string;
  boss: string;
  difficulty: "Medium" | "Hard" | "Insane" | "Impossible";
  tech: string[];
  stats: { label: string; value: string }[];
  kills: string[];
  reward: string;
  liveLink: string;
  repoLink: string;
}

const PROJECTS: Project[] = [
  {
    level: "LEVEL 1",
    name: "Shattered Gates",
    boss: "Lynx",
    difficulty: "Medium",
    tech: ["Next.js 14", "Redux Toolkit", "PostgreSQL", "Stripe"],
    stats: [
      { label: "TTI SPEED", value: "1.2 Seconds" },
      { label: "PERFORMANCE", value: "98/100 Score" },
      { label: "BATTLE YIELD", value: "$400k+ Vol" },
    ],
    kills: [
      "Engineered a high-performance Next.js store processing 5k concurrent queries.",
      "Optimized core web vitals resulting in a 35% bounce rate reduction.",
      "Vanquished memory leak vulnerabilities in payment webhooks.",
    ],
    reward: "Slasher Claws (E-commerce Engine)",
    liveLink: "https://example.com",
    repoLink: "https://github.com",
  },
  {
    level: "LEVEL 2",
    name: "Iron Will Canvas",
    boss: "Hermit",
    difficulty: "Hard",
    tech: ["React", "Socket.io", "HTML5 Canvas", "Redis"],
    stats: [
      { label: "LATENCY", value: "16 Milliseconds" },
      { label: "FPS STABILITY", value: "60fps Fixed" },
      { label: "CONCURRENCY", value: "2k Syncers" },
    ],
    kills: [
      "Forged dynamic collision matrix rendering 10k vector items simultaneously.",
      "Created transactional websocket batching to minimize browser thread lag.",
      "Designed automatic state-recon model to resolve merge conflicts.",
    ],
    reward: "Runic Staff (Realtime Collaboration Tool)",
    liveLink: "https://example.com",
    repoLink: "https://github.com",
  },
  {
    level: "LEVEL 3",
    name: "Blood & Gold",
    boss: "Butcher",
    difficulty: "Insane",
    tech: ["Solidity", "Hardhat", "Ethers.js", "Tailwind CSS"],
    stats: [
      { label: "GAS POTENCY", value: "-22% Optimized" },
      { label: "AUDIT RATIO", value: "100% Secure" },
      { label: "VOLUME", value: "140 ETH Swapped" },
    ],
    kills: [
      "Penned assembly-optimized gas-saving smart contracts.",
      "Implemented double-hash security matrices preventing frontrunning hacks.",
      "Integrated ERC-721 custom staking vaults with yield boosters.",
    ],
    reward: "Twin Cleavers (Decentralized Duel App)",
    liveLink: "https://example.com",
    repoLink: "https://github.com",
  },
  {
    level: "LEVEL 4",
    name: "Shadow Realm",
    boss: "Titan",
    difficulty: "Impossible",
    tech: ["Three.js", "WebGL", "GSAP", "React Three Fiber"],
    stats: [
      { label: "GPU LOAD", value: "18% Optimized" },
      { label: "POLYCOUNT", value: "450k Meshes" },
      { label: "FRAME DRAG", value: "0ms Stutter" },
    ],
    kills: [
      "Engineered procedural smoke/fog particle shader fully controlled via GLSL.",
      "Implemented a custom skeletal bones mixer to render shadow sword moves.",
      "Designed a smart frustum culling engine to handle enormous assets.",
    ],
    reward: "Titan Glaive (3D WebGL Game Engine)",
    liveLink: "https://example.com",
    repoLink: "https://github.com",
  },
];

export function Projects() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Project cards slide in on scroll
    const cards = gridRef.current?.children;
    if (!cards) return;

    gsap.fromTo(
      Array.from(cards),
      { opacity: 0, scale: 0.85, x: (idx) => (idx % 2 === 0 ? -40 : 40) },
      {
        opacity: 1,
        scale: 1,
        x: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power4.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        },
      }
    );
  }, []);

  const openProject = (project: Project) => {
    setSelectedProject(project);

    // Glitch entrance on modal
    setTimeout(() => {
      if (modalRef.current) {
        gsap.fromTo(
          modalRef.current,
          { opacity: 0, scale: 0.9, y: 50 },
          { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: "back.out(1.5)" }
        );
      }
    }, 50);
  };

  const closeModal = () => {
    if (modalRef.current) {
      gsap.to(modalRef.current, {
        opacity: 0,
        scale: 0.9,
        y: 30,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => setSelectedProject(null),
      });
    } else {
      setSelectedProject(null);
    }
  };

  const getDifficultyColor = (diff: Project["difficulty"]) => {
    switch (diff) {
      case "Medium":
        return "text-green-500 border-green-500/40 bg-green-950/20";
      case "Hard":
        return "text-yellow-500 border-yellow-500/40 bg-yellow-950/20";
      case "Insane":
        return "text-orange-500 border-orange-500/40 bg-orange-950/20";
      case "Impossible":
        return "text-red-500 border-red-500/40 bg-red-950/20 text-neon-glow-red shadow-[0_0_8px_rgba(255,0,60,0.2)]";
    }
  };

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative w-full min-h-screen py-24 px-6 md:px-16 bg-[#0a0a0a] border-b border-gray-900 select-none overflow-hidden"
    >
      {/* Background grids */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          act="ACT III: LEVEL SELECT"
          title="Battle Arenas"
          subtitle="Choose an arena to enter combat and inspect projects"
        />

        {/* Project Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {PROJECTS.map((project) => (
            <Card
              key={project.name}
              onClick={() => openProject(project)}
              borderAccent={project.difficulty === "Impossible" ? "red" : "none"}
              className="flex flex-col justify-between min-h-[320px] p-8 group hover:border-[#ff003c]/40 hover:shadow-[0_15px_40px_rgba(0,0,0,0.9)] cursor-pointer bg-[#0f0f0f]/95"
            >
              {/* Header */}
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-bold text-gray-500 tracking-[0.2em] font-epic uppercase">
                    {project.level} • BOSS: {project.boss}
                  </span>
                  <h3 className="text-2xl font-extrabold text-white uppercase font-epic mt-1 tracking-wider group-hover:text-[#ff003c] transition-colors">
                    {project.name}
                  </h3>
                </div>
                <span className={`text-[9px] font-bold tracking-[0.2em] uppercase font-epic border px-2.5 py-1 rounded ${getDifficultyColor(project.difficulty)}`}>
                  {project.difficulty}
                </span>
              </div>

              {/* Stats Preview */}
              <div className="grid grid-cols-3 gap-2 my-6 py-4 border-y border-gray-900/60 font-epic">
                {project.stats.slice(0, 3).map((stat) => (
                  <div key={stat.label} className="flex flex-col text-center">
                    <span className="text-[8px] text-gray-500 tracking-wider font-bold">{stat.label}</span>
                    <span className="text-xs text-white mt-1 uppercase tracking-widest">{stat.value}</span>
                  </div>
                ))}
              </div>

              {/* Footer CTA */}
              <div className="flex justify-between items-center mt-4">
                <div className="flex gap-1.5 flex-wrap">
                  {project.tech.slice(0, 3).map((t) => (
                    <span key={t} className="text-[8px] font-bold text-gray-400 bg-white/5 border border-white/5 px-2 py-0.5 rounded uppercase tracking-wider font-epic">
                      {t}
                    </span>
                  ))}
                </div>
                <Button variant="outline" size="sm" leftIcon={<Swords className="w-3.5 h-3.5" />}>
                  BATTLE
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Gladiator Details Modal Popup */}
      {selectedProject && (
        <div
          onClick={closeModal}
          className="fixed inset-0 w-full h-full z-[999] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 cursor-pointer"
        >
          <div
            ref={modalRef}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#0f0f0f] border-2 border-[#ff003c] p-6 md:p-8 rounded relative overflow-hidden shadow-[0_0_50px_rgba(255,0,60,0.2)] cursor-default"
          >
            {/* Header Glitch bar */}
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#ff003c] via-[#9d00ff] to-[#ff003c] animate-pulse" />

            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-[10px] font-bold text-[#ff003c] tracking-[0.25em] font-epic uppercase">
                  {selectedProject.level} • COMBAT DATA
                </span>
                <h3 className="text-3xl font-extrabold text-white uppercase font-epic mt-1 text-neon-glow-red">
                  {selectedProject.name}
                </h3>
              </div>
              <button
                onClick={closeModal}
                className="text-gray-500 hover:text-white border border-gray-800 hover:border-gray-600 px-3 py-1 text-xs uppercase font-epic tracking-widest rounded"
              >
                RETREAT
              </button>
            </div>

            {/* Main scroll content */}
            <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
              {/* Level Arena stats */}
              <div className="bg-black/60 border border-gray-900 p-4 rounded grid grid-cols-3 gap-2 text-center font-epic">
                {selectedProject.stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col">
                    <span className="text-[8px] text-[#9d00ff] tracking-widest font-bold uppercase">{stat.label}</span>
                    <span className="text-sm text-white font-bold tracking-wider uppercase mt-0.5">{stat.value}</span>
                  </div>
                ))}
              </div>

              {/* Achievements / Conquest kills */}
              <div className="space-y-3 font-epic text-xs uppercase tracking-wide">
                <h4 className="text-sm font-bold text-[#ff003c] flex items-center gap-2 border-b border-gray-900 pb-2">
                  <Trophy className="w-4 h-4" /> BATTLE VICTORIES (KILLS)
                </h4>
                <ul className="space-y-2.5 text-gray-400">
                  {selectedProject.kills.map((kill, i) => (
                    <li key={i} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-[#ff003c] mt-0.5 font-bold">•</span>
                      <span>{kill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Reward */}
              <div className="bg-[#170404]/80 border border-[#ff003c]/20 p-4 rounded flex items-center justify-between font-epic text-xs">
                <span className="text-gray-400 tracking-wider font-bold flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#ff003c]" /> BOSS DEFEAT REWARD:
                </span>
                <span className="text-[#ff003c] font-bold text-neon-glow-red tracking-widest">
                  {selectedProject.reward}
                </span>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 pt-2">
                {selectedProject.tech.map((t) => (
                  <span key={t} className="text-[10px] font-bold text-white bg-[#9d00ff]/10 border border-[#9d00ff]/30 px-3 py-1 rounded uppercase tracking-widest font-epic">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Action buttons stacked on mobile, row on desktop */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 border-t border-gray-900 pt-6">
              <a href={selectedProject.liveLink} target="_blank" rel="noreferrer" className="w-full sm:flex-1">
                <Button variant="primary" fullWidth size="md" rightIcon={<ExternalLink className="w-4 h-4" />}>
                  ENTER ARENA (LIVE)
                </Button>
              </a>
              <a href={selectedProject.repoLink} target="_blank" rel="noreferrer" className="w-full sm:flex-1">
                <Button variant="outline" fullWidth size="md" leftIcon={<Code className="w-4 h-4" />}>
                  INSPECT CODE
                </Button>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
export default Projects;
