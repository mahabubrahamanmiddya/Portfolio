"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookOpen, FileText, ArrowRight } from "lucide-react";
import SectionHeading from "../UI/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

interface JournalEntry {
  title: string;
  category: string;
  date: string;
  excerpt: string;
  readTime: string;
}

const ENTRIES: JournalEntry[] = [
  {
    title: "Conquering Canvas Lag: Achieving 60fps in Complex Animations",
    category: "ANIMATION TECHNIQUES",
    date: "JUNE 12, 2026",
    excerpt: "A deep dive into optimizing canvas loops, caching vector shapes, and preventing layout thrashing during heavy scroll sweeps.",
    readTime: "5 Min Read",
  },
  {
    title: "Slaying the Memory Leak Beast in Next.js Server Actions",
    category: "BACKEND STRATEGIES",
    date: "MAY 28, 2026",
    excerpt: "How we identified, hunted, and resolved memory leaks in webhooks and database listener routines inside Vercel deployments.",
    readTime: "7 Min Read",
  },
  {
    title: "The Samurai Way of Styling: Micro-Animations with Tailwind v4",
    category: "STYLE GUIDE",
    date: "APRIL 15, 2026",
    excerpt: "Utilizing utility-first properties to build highly interactive gaming portfolios and clean fluid responsive transitions.",
    readTime: "4 Min Read",
  },
];

export function Blog() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Journal entries slide in on scroll
    const items = gridRef.current?.children;
    if (!items) return;

    gsap.fromTo(
      Array.from(items),
      { opacity: 0, scale: 0.9, y: 50 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        },
      }
    );
  }, []);

  const handleJournalHover = (el: HTMLDivElement | null) => {
    if (!el) return;
    const cover = el.querySelector(".journal-cover");
    if (!cover) return;

    // Flip the cover book flap open
    gsap.to(cover, {
      rotateY: -110,
      transformOrigin: "left center",
      duration: 0.6,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleJournalLeave = (el: HTMLDivElement | null) => {
    if (!el) return;
    const cover = el.querySelector(".journal-cover");
    if (!cover) return;

    // Close the cover book flap
    gsap.to(cover, {
      rotateY: 0,
      transformOrigin: "left center",
      duration: 0.5,
      ease: "power2.inOut",
      overwrite: "auto",
    });
  };

  return (
    <section
      id="blog"
      ref={containerRef}
      className="relative w-full min-h-screen py-24 px-6 md:px-16 bg-[#0a0a0a] border-b border-gray-900 select-none overflow-hidden"
    >
      {/* Fog Background */}
      <div className="fog-container opacity-10">
        <div className="fog-layer animate-smoke" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          act="ACT VII: WARRIOR'S JOURNAL"
          title="Warrior's Journal"
          subtitle="Battle journals documenting tactical dev knowledge and code strategies"
        />

        {/* Journal grids */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-12"
        >
          {ENTRIES.map((entry, index) => (
            <div
              key={index}
              onMouseEnter={(e) => handleJournalHover(e.currentTarget as HTMLDivElement)}
              onMouseLeave={(e) => handleJournalLeave(e.currentTarget as HTMLDivElement)}
              className="relative min-h-[380px] rounded cursor-pointer perspective-[1000px] flex"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Underlying Page (Journal Writing) */}
              <div className="absolute inset-0 bg-[#0f0f0f] border border-gray-800 rounded p-6 flex flex-col justify-between shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] z-0">
                <div className="space-y-4 font-epic">
                  <span className="text-[9px] text-[#9d00ff] font-bold tracking-widest uppercase">
                    {entry.category}
                  </span>
                  <p className="text-gray-300 text-xs uppercase leading-relaxed tracking-wider">
                    {entry.excerpt}
                  </p>
                </div>

                <div className="border-t border-gray-900/60 pt-4 flex justify-between items-center text-[10px] font-bold text-[#ff003c] uppercase tracking-wider font-epic text-neon-glow-red mt-4">
                  <span>READ JOURNAL ENTRY</span>
                  <ArrowRight className="w-4 h-4 animate-pulse" />
                </div>
              </div>

              {/* Journal Book Cover (Flips Open on Hover) */}
              <div className="journal-cover absolute inset-0 bg-gradient-to-br from-[#170404] to-[#0a0a0a] border border-[#ff003c]/30 rounded p-6 flex flex-col justify-between shadow-[0_15px_35px_black] z-10 backface-hidden">
                {/* Book spine left border */}
                <div className="absolute left-0 top-0 bottom-0 w-[6px] bg-gradient-to-r from-[#ff003c]/40 to-transparent border-r border-[#ff003c]/10" />

                <div className="flex justify-between items-start font-epic">
                  <span className="text-[10px] text-[#ff003c] tracking-[0.2em] font-bold uppercase text-neon-glow-red">
                    LOG ENTRY {index + 1}
                  </span>
                  <BookOpen className="w-4 h-4 text-gray-500" />
                </div>

                <div className="my-6 flex-grow flex items-center">
                  <h3 className="text-lg md:text-xl font-extrabold text-white uppercase tracking-wider font-epic leading-snug group-hover:text-[#ff003c] transition-colors">
                    {entry.title}
                  </h3>
                </div>

                <div className="flex justify-between items-center text-[9px] font-bold uppercase tracking-wider font-epic text-gray-500 border-t border-gray-900/60 pt-4">
                  <span className="flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5" /> {entry.date}
                  </span>
                  <span>{entry.readTime}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Blog;
