"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Swords, ShieldAlert, Award } from "lucide-react";
import SectionHeading from "../UI/SectionHeading";
import Card from "../UI/Card";
import Button from "../UI/Button";

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const duelOverlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Reveal form on scroll
    gsap.fromTo(
      formRef.current,
      { opacity: 0, scale: 0.9, y: 50 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
      }
    );
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    // Trigger Duel Start visual animation
    const overlay = duelOverlayRef.current;
    if (!overlay) return;

    const banner = overlay.querySelector(".duel-banner");
    const slash = overlay.querySelector(".duel-slash");

    gsap.set(overlay, { display: "flex", opacity: 1 });
    gsap.set(banner, { scale: 0.5, opacity: 0 });
    gsap.set(slash, { scaleX: 0, rotate: (Math.random() - 0.5) * 40 });

    const tl = gsap.timeline({
      onComplete: () => {
        setIsSubmitting(false);
        setIsSuccess(true);
        // Fade out overlay after 2 seconds
        gsap.to(overlay, {
          opacity: 0,
          duration: 0.5,
          delay: 1.5,
          onComplete: () => {
            gsap.set(overlay, { display: "none" });
          },
        });
      },
    });

    // Duel Start Slash Animation
    tl.to(slash, {
      scaleX: 1.5,
      duration: 0.3,
      ease: "power3.in",
    })
      .to(banner, {
        scale: 1,
        opacity: 1,
        duration: 0.4,
        ease: "back.out(1.5)",
      })
      .to(banner, {
        scale: 1.1,
        duration: 1.0,
        yoyo: true,
        repeat: 1,
      });
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative w-full min-h-screen py-24 px-6 md:px-16 bg-[#050505] border-b border-gray-900 select-none overflow-hidden flex items-center justify-center"
    >
      {/* Visual Duel Overlay */}
      <div
        ref={duelOverlayRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-[999] hidden flex-col items-center justify-center bg-black/95"
      >
        <div className="duel-slash w-[150%] h-[20px] bg-[#ff003c] shadow-[0_0_50px_#ff003c] origin-center transform -rotate-12 pointer-events-none scale-x-0" />
        <div className="duel-banner text-center mt-8 pointer-events-none">
          <h2 className="text-5xl md:text-8xl font-black font-epic text-white tracking-[0.25em] text-neon-glow-red uppercase animate-pulse">
            DUEL START!
          </h2>
          <p className="text-[#ff003c] text-xs font-bold font-epic tracking-[0.4em] uppercase mt-4">
            CHALLENGING THE FRONTEND WARRIOR...
          </p>
        </div>
      </div>

      {/* Fog Background */}
      <div className="fog-container opacity-15">
        <div className="fog-layer animate-smoke" />
      </div>

      <div className="max-w-4xl w-full relative z-10 flex flex-col items-center">
        <SectionHeading
          act="FINAL ACT: THE CHALLENGE"
          title="Challenge Me"
          centered
          subtitle="Send your project coordinates and duel terms"
        />

        {/* Temple Arena Gate Form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="w-full max-w-2xl relative"
        >
          {/* Neon Temple Pillars Left/Right */}
          <div className="absolute left-[-20px] md:left-[-40px] top-0 bottom-0 w-[4px] bg-gradient-to-b from-[#ff003c] to-transparent shadow-[0_0_15px_#ff003c] rounded pointer-events-none hidden sm:block" />
          <div className="absolute right-[-20px] md:right-[-40px] top-0 bottom-0 w-[4px] bg-gradient-to-b from-[#9d00ff] to-transparent shadow-[0_0_15px_#9d00ff] rounded pointer-events-none hidden sm:block" />

          {/* Form Card */}
          <Card borderAccent="red" className="p-8 md:p-10 bg-[#0f0f0f]/95 relative w-full">
            {isSuccess ? (
              // Victory Success State
              <div className="flex flex-col items-center text-center py-10 font-epic">
                <div className="w-24 h-24 rounded-full border-4 border-[#ff003c] bg-black/60 flex items-center justify-center mb-6 shadow-[0_0_20px_#ff003c]">
                  <Award className="w-12 h-12 text-[#ff003c] animate-bounce" />
                </div>
                <h3 className="text-4xl md:text-6xl font-black text-white tracking-widest text-neon-glow-red uppercase">
                  VICTORY!
                </h3>
                <p className="text-gray-400 text-xs tracking-widest uppercase mt-4 max-w-md leading-relaxed">
                  Your challenge invitation has been recorded in the scrolls. The warrior will respond shortly to duel the scope of your proposal.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSuccess(false)}
                  className="mt-8 text-xs font-bold text-[#ff003c] hover:underline uppercase tracking-widest cursor-pointer"
                >
                  SEND ANOTHER CHALLENGE
                </button>
              </div>
            ) : (
              // Standard Form Inputs
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-gray-900 pb-3 mb-6">
                  <span className="text-[10px] font-bold text-gray-500 tracking-[0.25em] font-epic uppercase">
                    TEMPLE DUEL INVITE
                  </span>
                  <span className="text-[10px] font-bold text-[#ff003c] tracking-widest font-epic flex items-center gap-1.5 text-neon-glow-red">
                    <ShieldAlert className="w-3.5 h-3.5" /> BATTLE MODE: ON
                  </span>
                </div>

                {/* Name */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 font-epic uppercase tracking-widest block">
                    CHALLENGER NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="ENTER YOUR TITLE"
                    className="w-full bg-black/65 border border-gray-800 focus:border-[#ff003c] focus:shadow-[0_0_10px_rgba(255,0,60,0.15)] rounded px-4 py-3 text-sm font-epic tracking-widest text-white uppercase outline-none transition-all duration-300"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 font-epic uppercase tracking-widest block">
                    CHALLENGER EMAIL
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="ENTER COMMAND COORDINATES"
                    className="w-full bg-black/65 border border-gray-800 focus:border-[#9d00ff] focus:shadow-[0_0_10px_rgba(157,0,255,0.15)] rounded px-4 py-3 text-sm font-epic tracking-widest text-white outline-none transition-all duration-300"
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 font-epic uppercase tracking-widest block">
                    DUEL TERMS (MESSAGE)
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="INSCRIBE ARENA SPECS, SCOPE, AND BATTLE DETAILS"
                    className="w-full bg-black/65 border border-gray-800 focus:border-[#ff003c] focus:shadow-[0_0_10px_rgba(255,0,60,0.15)] rounded px-4 py-3 text-sm font-epic tracking-widest text-white uppercase outline-none transition-all duration-300 resize-none"
                  />
                </div>

                <div className="pt-4">
                  <Button
                    type="submit"
                    variant="primary"
                    fullWidth
                    size="lg"
                    disabled={isSubmitting}
                    leftIcon={<Swords className="w-4 h-4" />}
                  >
                    {isSubmitting ? "SLASHING CODES..." : "START DUEL (SUBMIT)"}
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </form>
      </div>
    </section>
  );
}
export default ContactSection;
