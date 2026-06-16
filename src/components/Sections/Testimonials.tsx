"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShieldCheck, UserCheck, Flame } from "lucide-react";
import SectionHeading from "../UI/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

interface AllianceMessage {
  ally: string;
  role: string;
  alliance: string;
  message: string;
  runes: string;
}

const MESSAGES: AllianceMessage[] = [
  {
    ally: "Takahiro Sato",
    role: "PRODUCT SENSEI (Product Manager)",
    alliance: "Sovereign Web Syndicate",
    message:
      "Mahabub Rahaman Middya coded our entire enterprise stack with unrivaled speed. A frontend strategist who delivers victory in every code sprint.",
    runes: "陰 術 戰",
  },
  {
    ally: "Evelyn Sterling",
    role: "SHIELD CHIEF (CTO)",
    alliance: "Apex Vaults FinTech",
    message:
      "The performance gains achieved under his command were legendary. Our core dashboards load 60% faster, running with zero framework lag.",
    runes: "速 攻 守",
  },
  {
    ally: "Vikram Chatterjee",
    role: "CREATIVE SHOGUN (Design Director)",
    alliance: "Pixel Katana Studio",
    message:
      "His GSAP animations are pure art. He translates complex UI/UX designs into fluid, responsive motion that wows our audience.",
    runes: "魂 画 美",
  },
];

export function Testimonials() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Fade in scrolls on scroll
    const scrolls = scrollContainerRef.current?.children;
    if (!scrolls) return;

    gsap.fromTo(
      Array.from(scrolls),
      { opacity: 0, y: 60, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        },
      }
    );
  }, []);

  return (
    <section
      id="testimonials"
      ref={containerRef}
      className="relative w-full min-h-screen py-24 px-6 md:px-16 bg-[#0a0a0a] border-b border-gray-900 select-none overflow-hidden"
    >
      {/* Runes Background Elements */}
      <div className="absolute inset-0 flex items-center justify-around pointer-events-none opacity-[0.02] text-white font-epic select-none">
        <span className="text-9xl">陰</span>
        <span className="text-9xl">魂</span>
        <span className="text-9xl">戰</span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          act="ACT V: ALLIANCE MESSAGES"
          title="Alliance Messages"
          subtitle="Commendations received from battlefield allies and tech clan members"
        />

        {/* Scroll Container Grid */}
        <div
          ref={scrollContainerRef}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12"
        >
          {MESSAGES.map((msg, index) => (
            <div
              key={index}
              className="relative flex flex-col items-center group cursor-pointer"
            >
              {/* Testimonial Ancient Scroll Mockup */}
              <div className="w-full flex flex-col relative select-none">
                {/* Scroll Top Roller Bar */}
                <div className="h-4 w-full bg-[#1c1c1c] border border-gray-900 rounded-t relative flex justify-between items-center px-4 shadow-[0_4px_10px_black] group-hover:border-[#ff003c]/40 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-[#ff003c]/60 shadow-[0_0_5px_#ff003c] animate-pulse" />
                  <div className="w-16 h-1 bg-[#ff003c]/20 rounded" />
                  <div className="w-2 h-2 rounded-full bg-[#ff003c]/60 shadow-[0_0_5px_#ff003c] animate-pulse" />
                </div>

                {/* Inner Scroll Body - Collapses/Expands */}
                <div className="bg-[#0f0f0f] border-x border-gray-900 px-6 py-8 flex flex-col justify-between min-h-[280px] shadow-inner relative group-hover:border-[#ff003c]/40 transition-colors">
                  {/* Watermark Runes */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] text-red-500 font-epic">
                    <span className="text-6xl tracking-widest">{msg.runes}</span>
                  </div>

                  {/* Message Quote */}
                  <div className="relative z-10">
                    <span className="text-4xl text-[#ff003c]/20 font-epic select-none">“</span>
                    <p className="text-gray-300 text-sm italic font-epic tracking-wider uppercase leading-relaxed text-center -mt-2">
                      {msg.message}
                    </p>
                    <div className="text-right">
                      <span className="text-4xl text-[#ff003c]/20 font-epic select-none">”</span>
                    </div>
                  </div>

                  {/* Ally Meta details */}
                  <div className="border-t border-gray-900/60 pt-4 mt-6 text-center relative z-10 font-epic">
                    <h4 className="text-sm font-extrabold text-white uppercase tracking-wider">
                      {msg.ally}
                    </h4>
                    <p className="text-[9px] text-[#ff003c] font-bold tracking-widest mt-0.5 uppercase text-neon-glow-red">
                      {msg.role}
                    </p>
                    <p className="text-[8px] text-gray-500 font-bold tracking-widest uppercase mt-1 flex items-center justify-center gap-1">
                      {index % 2 === 0 ? (
                        <UserCheck className="w-3 h-3 text-[#9d00ff]" />
                      ) : (
                        <ShieldCheck className="w-3 h-3 text-[#ff003c]" />
                      )}{" "}
                      {msg.alliance}
                    </p>
                  </div>
                </div>

                {/* Scroll Bottom Roller Bar */}
                <div className="h-4 w-full bg-[#1c1c1c] border border-gray-900 rounded-b relative flex justify-between items-center px-4 shadow-[0_-4px_10px_black] group-hover:border-[#ff003c]/40 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-[#9d00ff]/60 shadow-[0_0_5px_#9d00ff] animate-pulse" />
                  <div className="w-16 h-1 bg-[#9d00ff]/20 rounded" />
                  <div className="w-2 h-2 rounded-full bg-[#9d00ff]/60 shadow-[0_0_5px_#9d00ff] animate-pulse" />
                </div>
              </div>

              {/* Hover Floating Fire Sparks overlay */}
              <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Flame className="w-4 h-4 text-[#ff003c] animate-bounce" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Testimonials;
