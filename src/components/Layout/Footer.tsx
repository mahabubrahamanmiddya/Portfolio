"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Swords, Shield } from "lucide-react";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const swordRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    // Sway the scroll-to-top sword button gently
    gsap.fromTo(
      swordRef.current,
      { rotate: -4 },
      {
        rotate: 4,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      }
    );
  }, []);

  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    
    // Play synthetic sword sound
    const target = document.querySelector("#hero");
    if (target) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="relative bg-[#050505] border-t border-gray-900 py-16 px-6 md:px-16 overflow-hidden select-none">
      {/* Fog Background */}
      <div className="fog-container opacity-[0.05]">
        <div className="fog-layer animate-smoke" />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col items-center justify-between gap-10 relative z-10">
        
        {/* Scroll To Top Sword Hilt */}
        <button
          ref={swordRef}
          onClick={handleScrollToTop}
          className="flex flex-col items-center group cursor-pointer"
          aria-label="Scroll to Top"
        >
          <div className="h-10 w-[2px] bg-gradient-to-b from-[#ff003c] to-[#9d00ff] shadow-[0_0_10px_#ff003c] rounded relative z-10" />
          <div className="w-8 h-8 rounded-full border-2 border-[#ff003c]/60 bg-black/85 flex items-center justify-center -mt-1 group-hover:border-[#ff003c] shadow-[0_0_10px_rgba(255,0,60,0.2)] transition-all">
            <Swords className="w-4 h-4 text-[#ff003c] group-hover:scale-110 transition-transform" />
          </div>
          <span className="text-[8px] font-bold text-gray-500 tracking-[0.25em] font-epic uppercase mt-2 group-hover:text-white transition-colors">
            RETURN TO DOJO
          </span>
        </button>

        {/* Social / Alliance Links */}
        <div className="flex items-center gap-8 font-epic">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center group"
          >
            {/* Tiny hanging chain link */}
            <div className="w-[1.5px] h-4 bg-gray-800" />
            <div className="w-10 h-10 rounded border border-gray-800 bg-black/60 flex items-center justify-center text-gray-500 group-hover:text-white group-hover:border-[#ff003c] group-hover:shadow-[0_0_12px_rgba(255,0,60,0.3)] transition-all duration-300">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </div>
            <span className="text-[7px] text-gray-600 font-bold uppercase tracking-widest mt-1.5 group-hover:text-[#ff003c] transition-colors">
              GITHUB
            </span>
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center group"
          >
            <div className="w-[1.5px] h-4 bg-gray-800" />
            <div className="w-10 h-10 rounded border border-gray-800 bg-black/60 flex items-center justify-center text-gray-500 group-hover:text-white group-hover:border-[#9d00ff] group-hover:shadow-[0_0_12px_rgba(157,0,255,0.3)] transition-all duration-300">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </div>
            <span className="text-[7px] text-gray-600 font-bold uppercase tracking-widest mt-1.5 group-hover:text-[#9d00ff] transition-colors">
              LINKEDIN
            </span>
          </a>

          <a
            href="https://twitter.com"
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center group"
          >
            <div className="w-[1.5px] h-4 bg-gray-800" />
            <div className="w-10 h-10 rounded border border-gray-800 bg-black/60 flex items-center justify-center text-gray-500 group-hover:text-white group-hover:border-[#ff003c] group-hover:shadow-[0_0_12px_rgba(255,0,60,0.3)] transition-all duration-300">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
              </svg>
            </div>
            <span className="text-[7px] text-gray-600 font-bold uppercase tracking-widest mt-1.5 group-hover:text-[#ff003c] transition-colors">
              TWITTER
            </span>
          </a>
        </div>

        {/* Brand Signoff & Copyright */}
        <div className="text-center font-epic">
          <div className="flex items-center justify-center gap-2 text-xs text-gray-500 tracking-[0.2em] font-bold uppercase mb-2">
            <Shield className="w-4 h-4 text-[#ff003c]" /> ALL ARENAS CONQUERED
          </div>
          <p className="text-[9px] text-gray-600 tracking-wider">
            &copy; {currentYear} MAHABUB RAHAMAN MIDDYA. CODE CRAFTED UNDER THE BLADE.
          </p>
        </div>

      </div>
    </footer>
  );
};
export default Footer;
