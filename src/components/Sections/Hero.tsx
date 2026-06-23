"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Swords } from "lucide-react";
import Button from "../UI/Button";
import { useRouter } from "next/navigation";

export function Hero() {
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const slashLineRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const warriorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // 1. Canvas Smoke & Ember Particle Animation
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    // Embers
    interface Ember {
      x: number;
      y: number;
      size: number;
      vx: number;
      vy: number;
      alpha: number;
      life: number;
      maxLife: number;
    }
    const embers: Ember[] = [];

    const spawnEmber = () => {
      const size = Math.random() * 3 + 1;
      embers.push({
        x: Math.random() * width,
        y: height + 20,
        size,
        vx: (Math.random() - 0.5) * 1.5,
        vy: -(Math.random() * 2 + 1),
        alpha: 1,
        life: 0,
        maxLife: Math.random() * 150 + 100,
      });
    };

    // Draw loops
    const render = () => {
      // Semi-transparent clearing to create fog trail
      ctx.fillStyle = "rgba(5, 5, 5, 0.08)";
      ctx.fillRect(0, 0, width, height);

      // Render & update embers
      if (embers.length < 80 && Math.random() < 0.4) {
        spawnEmber();
      }

      embers.forEach((e, index) => {
        e.x += e.vx;
        e.y += e.vy;
        e.life++;
        e.alpha = 1 - e.life / e.maxLife;

        // Draw ember
        ctx.save();
        ctx.globalAlpha = Math.max(0, e.alpha);
        ctx.shadowBlur = 8;
        ctx.shadowColor = Math.random() > 0.3 ? "#ff003c" : "#9d00ff";
        ctx.fillStyle = Math.random() > 0.3 ? "#ff003c" : "#9d00ff";
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (e.y < -10 || e.life >= e.maxLife) {
          embers.splice(index, 1);
        }
      });

      // Draw faint background smoke rings
      ctx.save();
      ctx.globalAlpha = 0.03;
      ctx.fillStyle = "#170404";
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        const pulse = Math.sin(Date.now() * 0.0005 + i) * 80;
        ctx.arc(width / 2 + Math.cos(Date.now() * 0.0002 + i) * 150, height / 2, 300 + pulse, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      animFrame = requestAnimationFrame(render);
    };
    render();

    // 2. GSAP Entrance Animation
    const runEntranceAnimation = () => {
      const tl = gsap.timeline();

      // Reset initial states
      gsap.set(slashLineRef.current, { scaleX: 0, opacity: 0 });
      gsap.set(titleRef.current, { clipPath: "inset(0 100% 0 0)" });
      gsap.set(subtitleRef.current, { opacity: 0, y: 30 });
      gsap.set(ctaRef.current, { opacity: 0, scale: 0.8 });
      gsap.set(warriorRef.current, { opacity: 0, scale: 0.9, x: 100 });

      tl.to(warriorRef.current, {
        opacity: 1,
        scale: 1,
        x: 0,
        duration: 1.5,
        ease: "power3.out",
      })
        .to(
          slashLineRef.current,
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.4,
            ease: "power2.inOut",
          },
          "-=0.8"
        )
        .to(slashLineRef.current, {
          x: "100%",
          duration: 0.6,
          ease: "power3.inOut",
        })
        .to(
          titleRef.current,
          {
            clipPath: "inset(0 0% 0 0)",
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .to(
          subtitleRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.4"
        )
        .to(
          ctaRef.current,
          {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: "back.out(1.7)",
          },
          "-=0.3"
        );
    };

    // Check if intro is complete
    const isIntroComplete = (window as typeof window & { introComplete?: boolean }).introComplete;
    
    if (isIntroComplete) {
      runEntranceAnimation();
    } else {
      // Set initial states hidden
      gsap.set(slashLineRef.current, { scaleX: 0, opacity: 0 });
      gsap.set(titleRef.current, { clipPath: "inset(0 100% 0 0)" });
      gsap.set(subtitleRef.current, { opacity: 0, y: 30 });
      gsap.set(ctaRef.current, { opacity: 0, scale: 0.8 });
      gsap.set(warriorRef.current, { opacity: 0, scale: 0.9, x: 100 });

      const handleIntroComplete = () => {
        runEntranceAnimation();
        window.removeEventListener("introComplete", handleIntroComplete);
      };
      window.addEventListener("introComplete", handleIntroComplete);
    }

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animFrame);
    };
  }, []);

  const handleEnterBattle = () => {
    router.push("/profile");
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full min-h-screen flex items-center justify-between px-6 md:px-16 overflow-hidden bg-[#050505] pt-20 border-b border-gray-900 select-none"
    >
      {/* 60fps Fog/Ember Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(transparent_50%,rgba(5,5,5,0.8)_100%)] z-10 pointer-events-none" />

      {/* Content Area */}
      <div className="relative z-20 max-w-4xl text-left flex flex-col justify-center h-full">
        <div className="mb-4 flex flex-wrap gap-3">
          <span className="text-[10px] md:text-xs font-bold tracking-[0.4em] text-[#ff003c] font-epic uppercase bg-[#170404] px-4 py-2 border border-[#ff003c]/20 text-neon-glow-red rounded">
            LEVEL 1: MAHABUB RAHAMAN MIDDYA
          </span>
          <span className="text-[10px] md:text-xs font-bold tracking-[0.3em] text-gray-400 font-epic uppercase bg-black/60 px-4 py-2 border border-gray-900 rounded">
            FRONTEND ARCHITECT
          </span>
        </div>

        {/* Katana Slice Title */}
        <div className="relative mb-6">
          <h1
            ref={titleRef}
            className="text-4xl sm:text-6xl md:text-8xl font-black tracking-wider text-white leading-tight uppercase font-epic select-none"
          >
            I Code <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff003c] to-[#9d00ff]">Like I Fight</span>
          </h1>

          {/* Katana Sword Slash Indicator */}
          <div
            ref={slashLineRef}
            className="absolute top-[40%] md:top-[45%] left-0 w-full h-12 origin-left pointer-events-none flex items-center z-30"
          >
            <svg
              viewBox="0 0 1000 50"
              className="w-full h-full"
              style={{ filter: "drop-shadow(0 0 12px #ff003c)" }}
            >
              {/* Black Blade with thin Red Border */}
              <path d="M 50 24 L 920 24 Q 940 23 950 25 Q 940 27 920 26 L 50 26 Z" fill="#050505" stroke="#ff003c" strokeWidth="1.2" />
              {/* Blade core glowing red center line */}
              <path d="M 50 24.5 L 920 24.5 C 930 24.5 935 25 940 25 C 935 25 930 25.5 920 25.5 L 50 25.5 Z" fill="#ff003c" />
              {/* Tsuba (guard) */}
              <rect x="44" y="15" width="6" height="20" rx="1" fill="#050505" stroke="#ff003c" strokeWidth="1" />
              {/* Tsuka (hilt/handle) */}
              <rect x="0" y="18" width="44" height="14" rx="2" fill="#050505" stroke="#ff003c" strokeWidth="1.2" />
              {/* Red wrap details on hilt */}
              <line x1="8" y1="18" x2="14" y2="32" stroke="#ff003c" strokeWidth="1.5" />
              <line x1="16" y1="18" x2="22" y2="32" stroke="#ff003c" strokeWidth="1.5" />
              <line x1="24" y1="18" x2="30" y2="32" stroke="#ff003c" strokeWidth="1.5" />
              <line x1="32" y1="18" x2="38" y2="32" stroke="#ff003c" strokeWidth="1.5" />
            </svg>
          </div>
        </div>

        <p
          ref={subtitleRef}
          className="text-gray-400 text-sm sm:text-lg md:text-xl font-medium tracking-[0.1em] uppercase font-epic max-w-2xl mb-10 leading-relaxed"
        >
          Senior Frontend Developer & UI/UX Architect based in Kolkata. Crafting battle-ready web interfaces, conquering arenas with pixel-perfect design and high-performance GSAP animations.
        </p>

        {/* CTA triggers scroll-to-battle */}
        <div ref={ctaRef}>
          <Button
            onClick={handleEnterBattle}
            variant="primary"
            size="lg"
            leftIcon={<Swords className="w-5 h-5 animate-pulse" />}
          >
            Enter the Battle
          </Button>
        </div>
      </div>

      {/* Silhouette Warrior */}
      <div
        ref={warriorRef}
        className="relative z-20 hidden lg:flex flex-col items-center justify-center w-[450px] h-[550px] mr-10 group cursor-crosshair select-none"
      >
        {/* Glow Shadow behind silhouette */}
        <div className="absolute inset-0 bg-radial-gradient from-[#ff003c]/10 to-transparent blur-[80px] rounded-full group-hover:bg-[#ff003c]/15 transition-all duration-700" />
        
        {/* Ninja Samurai SVG Silhouette */}
        <svg
          viewBox="0 0 512 512"
          className="w-full h-full drop-shadow-[0_0_30px_rgba(255,0,60,0.35)] transition-all duration-500 shadow-silhouette group-hover:scale-105 group-hover:drop-shadow-[0_0_40px_rgba(157,0,255,0.5)]"
        >
          {/* Stylized Samurai Warrior Silhouette */}
          <path
            fill="currentColor"
            d="M256,40c-6,0-15,4-18,9c-8,14-16,33-16,51c0,6,1,13,3,19c-16,5-28,19-30,36c-2,15,6,30,19,37c-3,10-6,21-6,32 c0,57,37,105,88,118c0,2,0,4,0,6v91h40v-91c0-2,0-4,0-6c51-13,88-61,88-118c0-11-3-22-6-32c13-7,21-22,19-37c-2-17-14-31-30-36 c2-6,3-13,3-19c0-18-8-37-16-51c-3-5-12-9-18-9H256z M256,128c11,0,20,9,20,20s-9,20-20,20s-20-9-20-20S245,128,256,128z M192,208 c10,0,16,11,12,20c-7,15-10,31-10,48c0,29,10,56,26,78c2,3,2,8,0,11l-34,34c-6,6-16,6-22,0l-68-68c-6-6-6-16,0-22l56-56 c5-5,12-7,19-5C182,204,187,208,192,208z M320,208c5,0,10-4,11-9c6-14,11-29,13-44c1-2,1-5,0-7c-2-9,4-20,14-20c5,0,10,4,11,9 c-5,32-17,62-35,88c-3,4-8,6-12,4L320,208z"
          />
        </svg>
      </div>
    </section>
  );
}
export default Hero;
