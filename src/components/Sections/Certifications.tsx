"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShieldAlert, Award, FileCode, CheckCircle2 } from "lucide-react";
import SectionHeading from "../UI/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

interface Medal {
  title: string;
  issuer: string;
  date: string;
  id: string;
  color: "red" | "purple";
  badgeIcon: React.ReactNode;
}

const MEDALS: Medal[] = [
  {
    title: "AWS SOLUTION ARCHITECT",
    issuer: "Amazon Web Services",
    date: "2025",
    id: "AWS-SEC-9912",
    color: "red",
    badgeIcon: <ShieldAlert className="w-8 h-8 text-[#ff003c]" />,
  },
  {
    title: "ADVANCED GSAP SPELLCASTER",
    issuer: "GreenSock Academy",
    date: "2024",
    id: "GSAP-MST-882",
    color: "purple",
    badgeIcon: <Award className="w-8 h-8 text-[#9d00ff]" />,
  },
  {
    title: "TERRAFORM CLOUD ENGINEER",
    issuer: "HashiCorp Dojo",
    date: "2024",
    id: "HC-TF-7721",
    color: "red",
    badgeIcon: <FileCode className="w-8 h-8 text-[#ff003c]" />,
  },
];

export function Certifications() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    // Staggered entrance for the shields
    gsap.fromTo(
      itemsRef.current,
      { opacity: 0, y: -80 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.25,
        ease: "bounce.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        },
      }
    );

    // Apply gentle swinging animation on each medal chain
    itemsRef.current.forEach((item, index) => {
      gsap.fromTo(
        item.querySelector(".hanging-element"),
        { rotate: -3 },
        {
          rotate: 3,
          duration: 3 + index * 0.5,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
        }
      );
    });
  }, []);

  const handleMedalHover = (el: HTMLDivElement | null) => {
    if (!el) return;
    const shield = el.querySelector(".shield-graphic");
    if (!shield) return;

    // 3D spin rotation
    gsap.to(shield, {
      rotateY: 360,
      duration: 0.8,
      ease: "power2.out",
      overwrite: "auto",
      onComplete: () => {
        gsap.set(shield, { rotateY: 0 });
      },
    });
  };

  return (
    <section
      id="certifications"
      ref={containerRef}
      className="relative w-full min-h-screen py-24 px-6 md:px-16 bg-[#050505] border-b border-gray-900 select-none overflow-hidden"
    >
      {/* Stone wall grid overlay background */}
      <div className="absolute inset-0 bg-[#0f0f0f] opacity-25 pointer-events-none" style={{ backgroundImage: "radial-gradient(#ff003c 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          act="ACT VI: VICTORY CRESTS"
          title="Victory Medals"
          subtitle="Battle certifications and accolades earned in the arenas of web dev"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-24">
          {MEDALS.map((medal, index) => {
            const isRed = medal.color === "red";
            return (
              <div
                key={index}
                ref={(el) => {
                  if (el) itemsRef.current[index] = el;
                }}
                onMouseEnter={(e) => handleMedalHover(e.currentTarget as HTMLDivElement)}
                className="flex flex-col items-center relative h-[450px]"
              >
                {/* Hanging iron chain links */}
                <div className="w-[3px] h-24 bg-gradient-to-b from-gray-700 to-gray-900 flex flex-col justify-between items-center relative z-0">
                  <div className="w-1.5 h-1.5 bg-[#050505] border border-gray-600 rounded-full" />
                  <div className="w-1.5 h-1.5 bg-[#050505] border border-gray-600 rounded-full" />
                  <div className="w-1.5 h-1.5 bg-[#050505] border border-gray-600 rounded-full" />
                </div>

                {/* Swaying Hanging Shield */}
                <div className="hanging-element origin-top relative z-10 w-full max-w-[280px]">
                  <div
                    className={`shield-graphic relative bg-[#0f0f0f]/95 border-2 p-6 rounded flex flex-col items-center justify-between text-center min-h-[300px] shadow-[0_15px_30px_rgba(0,0,0,0.95)] transition-all duration-300 ${
                      isRed
                        ? "border-[#ff003c]/40 hover:border-[#ff003c] hover:shadow-[0_0_20px_rgba(255,0,60,0.2)]"
                        : "border-[#9d00ff]/40 hover:border-[#9d00ff] hover:shadow-[0_0_20px_rgba(157,0,255,0.2)]"
                    }`}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {/* Top Crest cap */}
                    <div className={`absolute top-0 transform -translate-y-1/2 w-8 h-8 rounded-full border-2 bg-black flex items-center justify-center ${isRed ? "border-[#ff003c]" : "border-[#9d00ff]"}`}>
                      <CheckCircle2 className={`w-4 h-4 ${isRed ? "text-[#ff003c]" : "text-[#9d00ff]"}`} />
                    </div>

                    {/* Shield Emblem Graphic */}
                    <div className={`w-20 h-20 rounded-full bg-black/60 border flex items-center justify-center mb-6 mt-2 relative ${isRed ? "border-[#ff003c]/20" : "border-[#9d00ff]/20"}`}>
                      {medal.badgeIcon}
                      <div className={`absolute inset-0 rounded-full blur-[6px] opacity-20 animate-pulse ${isRed ? "bg-[#ff003c]" : "bg-[#9d00ff]"}`} />
                    </div>

                    {/* Shield details */}
                    <div className="font-epic w-full">
                      <h4 className="text-md font-extrabold text-white uppercase tracking-wider">
                        {medal.title}
                      </h4>
                      <p className={`text-[10px] font-bold tracking-widest mt-1 uppercase ${isRed ? "text-[#ff003c] text-neon-glow-red" : "text-[#9d00ff] text-neon-glow-purple"}`}>
                        {medal.issuer}
                      </p>
                      
                      <div className="border-t border-gray-900/60 my-4 pt-4 flex flex-col gap-1.5 text-[9px] font-bold uppercase tracking-wider text-gray-500">
                        <div className="flex justify-between">
                          <span>CREDENTIAL ID:</span>
                          <span className="text-white">{medal.id}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>ACQUIRED:</span>
                          <span className="text-white">{medal.date}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
export default Certifications;
