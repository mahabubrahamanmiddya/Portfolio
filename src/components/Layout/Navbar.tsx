"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/#hero", hash: "hero" },
  { label: "Profile", href: "/#about", hash: "about" },
  { label: "Weapons", href: "/#skills", hash: "skills" },
  { label: "Levels", href: "/#projects", hash: "projects" },
  { label: "Experience", href: "/#experience", hash: "experience" },
  { label: "Alliance", href: "/#testimonials", hash: "testimonials" },
  { label: "Medals", href: "/#certifications", hash: "certifications" },
  { label: "Journal", href: "/#blog", hash: "blog" },
  { label: "Gear", href: "/#tools", hash: "tools" },
  { label: "Stats", href: "/#github", hash: "github" },
  { label: "Duel", href: "/#contact", hash: "contact" },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = NAV_LINKS.map((link) => link.hash);

    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -60% 0px",
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, [pathname]);

  const isLinkActive = (link: typeof NAV_LINKS[0]) => {
    if (pathname === "/") {
      return activeSection === link.hash;
    }
    return pathname === link.href.split("#")[0];
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <nav
        className={`transition-all duration-500 border-b ${
          isScrolled
            ? "bg-[#050505]/90 backdrop-blur-md border-[#ff003c]/20 py-3 shadow-[0_5px_30px_rgba(0,0,0,0.8)]"
            : "bg-transparent border-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center">
          {/* Logo / Title */}
          <div className="flex items-center select-none">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#ff003c]/15 to-[#9d00ff]/15 border border-[#ff003c]/35 flex items-center justify-center text-white shadow-[0_0_15px_rgba(255,0,60,0.3)] hover:scale-105 transition-all duration-300">
              <svg viewBox="0 0 100 100" className="w-6 h-6 filter drop-shadow-[0_0_6px_rgba(255,0,60,0.5)]" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="leftLegGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ff003c" />
                    <stop offset="100%" stopColor="#ff5a00" />
                  </linearGradient>
                  <linearGradient id="rightLegGrad" x1="100%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#9d00ff" />
                    <stop offset="100%" stopColor="#3700ff" />
                  </linearGradient>
                  <linearGradient id="centerKunaiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="50%" stopColor="#e2e8f0" />
                    <stop offset="100%" stopColor="#94a3b8" />
                  </linearGradient>
                  <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ff003c" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#9d00ff" stopOpacity="0.4" />
                  </linearGradient>
                </defs>
                <circle cx="50" cy="50" r="44" stroke="url(#ringGrad)" strokeWidth="1.5" strokeDasharray="28 10 12 10" strokeLinecap="round" />
                <path d="M12 12 L22 15 L15 22 Z" fill="#ff003c" opacity="0.6" />
                <path d="M88 12 L78 15 L85 22 Z" fill="#9d00ff" opacity="0.6" />
                <path d="M12 88 L22 85 L15 78 Z" fill="#ff003c" opacity="0.6" />
                <path d="M88 88 L78 85 L85 78 Z" fill="#9d00ff" opacity="0.6" />
                <path d="M 16 78 L 32 16 L 41 46 L 27 78 Z" fill="url(#leftLegGrad)" />
                <path d="M 84 78 L 68 16 L 59 46 L 73 78 Z" fill="url(#rightLegGrad)" />
                <path d="M 40 48 L 50 80 L 60 48 L 50 54 Z" fill="url(#centerKunaiGrad)" />
                <line x1="50" y1="54" x2="50" y2="80" stroke="#050505" strokeWidth="1" opacity="0.5" />
              </svg>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-xs font-semibold tracking-[0.15em] font-epic uppercase transition-all duration-300 relative py-1.5 px-2.5 rounded hover:text-[#ff003c] ${
                  isLinkActive(link)
                    ? "text-[#ff003c] bg-[#170404] border border-[#ff003c]/35 shadow-[0_0_10px_rgba(255,0,60,0.15)]"
                    : "text-gray-400 hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-gray-400 hover:text-white p-2 rounded-lg border border-gray-800 hover:border-gray-600 transition-colors"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar Navigation */}
      <div
        className={`fixed inset-y-0 right-0 w-full max-w-[280px] bg-[#0a0a0a] border-l border-[#ff003c]/20 z-50 p-6 flex flex-col justify-between transform transition-transform duration-300 lg:hidden shadow-[0_0_50px_rgba(0,0,0,0.9)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div>
          <div className="flex justify-between items-center mb-10">
            <div className="flex items-center gap-2 select-none">
              <svg viewBox="0 0 100 100" className="w-6 h-6 filter drop-shadow-[0_0_5px_rgba(255,0,60,0.5)]" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="leftLegGradMob" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ff003c" />
                    <stop offset="100%" stopColor="#ff5a00" />
                  </linearGradient>
                  <linearGradient id="rightLegGradMob" x1="100%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#9d00ff" />
                    <stop offset="100%" stopColor="#3700ff" />
                  </linearGradient>
                  <linearGradient id="centerKunaiGradMob" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="50%" stopColor="#e2e8f0" />
                    <stop offset="100%" stopColor="#94a3b8" />
                  </linearGradient>
                  <linearGradient id="ringGradMob" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ff003c" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#9d00ff" stopOpacity="0.4" />
                  </linearGradient>
                </defs>
                <circle cx="50" cy="50" r="44" stroke="url(#ringGradMob)" strokeWidth="1.5" strokeDasharray="28 10 12 10" strokeLinecap="round" />
                <path d="M12 12 L22 15 L15 22 Z" fill="#ff003c" opacity="0.6" />
                <path d="M88 12 L78 15 L85 22 Z" fill="#9d00ff" opacity="0.6" />
                <path d="M12 88 L22 85 L15 78 Z" fill="#ff003c" opacity="0.6" />
                <path d="M88 88 L78 85 L85 78 Z" fill="#9d00ff" opacity="0.6" />
                <path d="M 16 78 L 32 16 L 41 46 L 27 78 Z" fill="url(#leftLegGradMob)" />
                <path d="M 84 78 L 68 16 L 59 46 L 73 78 Z" fill="url(#rightLegGradMob)" />
                <path d="M 40 48 L 50 80 L 60 48 L 50 54 Z" fill="url(#centerKunaiGradMob)" />
                <line x1="50" y1="54" x2="50" y2="80" stroke="#050505" strokeWidth="1" opacity="0.5" />
              </svg>
              <span className="font-extrabold text-md tracking-wider font-epic text-white">MENU</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white p-1 rounded-full border border-gray-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-xs font-semibold tracking-widest font-epic uppercase py-3 px-4 rounded-lg transition-all ${
                  isLinkActive(link)
                    ? "bg-[#170404] text-[#ff003c] border border-[#ff003c]/30 shadow-[0_0_10px_rgba(255,0,60,0.1)]"
                    : "text-gray-400 hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-gray-800 text-center">
          <p className="text-[10px] text-gray-500 font-epic tracking-widest">
            SHADOW FIGHT II STYLE
          </p>
        </div>
      </div>

      {/* Overlay backdrop */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 lg:hidden"
        />
      )}
    </header>
  );
};
export default Navbar;
