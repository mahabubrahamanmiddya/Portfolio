"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Swords } from "lucide-react";

export function IntroLoader() {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const topPanelRef = useRef<HTMLDivElement | null>(null);
  const bottomPanelRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const slashRef = useRef<HTMLDivElement | null>(null);
  const statusRef = useRef<HTMLDivElement | null>(null);

  const [statusText, setStatusText] = useState("SHARPENING KANJI BLADE...");

  // Rotate loading text logs
  useEffect(() => {
    if (isLoaded) {
      setStatusText("READY FOR COMBAT!");
      return;
    }

    const logs = [
      "SHARPENING KANJI BLADE...",
      "SUMMONING SHADOW WARRIORS...",
      "CALIBRATING GEAR...",
      "HARNESSING FIRE EMBERS...",
      "PREPARING BATTLE ARENA...",
      "IGNITING SHADOW ENERGY...",
    ];

    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % logs.length;
      setStatusText(logs[index]);
    }, 800);

    return () => clearInterval(interval);
  }, [isLoaded]);

  useEffect(() => {
    // 1. Canvas Embers Animation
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

    interface Ember {
      x: number;
      y: number;
      size: number;
      vx: number;
      vy: number;
      alpha: number;
      life: number;
      maxLife: number;
      color: string;
    }
    const embers: Ember[] = [];

    const spawnEmber = () => {
      const size = Math.random() * 2.5 + 0.5;
      const color = Math.random() > 0.4 ? "#ff003c" : "#9d00ff";
      embers.push({
        x: Math.random() * width,
        y: height + 20,
        size,
        vx: (Math.random() - 0.5) * 1.2,
        vy: -(Math.random() * 2.5 + 1),
        alpha: 1,
        life: 0,
        maxLife: Math.random() * 120 + 80,
        color,
      });
    };

    const render = () => {
      ctx.fillStyle = "rgba(5, 5, 5, 0.15)";
      ctx.fillRect(0, 0, width, height);

      if (embers.length < 100 && Math.random() < 0.5) {
        spawnEmber();
      }

      embers.forEach((e, index) => {
        e.x += e.vx;
        e.y += e.vy;
        e.life++;
        e.alpha = 1 - e.life / e.maxLife;

        ctx.save();
        ctx.globalAlpha = Math.max(0, e.alpha);
        ctx.shadowBlur = 6;
        ctx.shadowColor = e.color;
        ctx.fillStyle = e.color;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (e.y < -10 || e.life >= e.maxLife) {
          embers.splice(index, 1);
        }
      });

      animFrame = requestAnimationFrame(render);
    };
    render();

    // 2. GSAP Loading Progress Animation
    const progressObj = { value: 0 };
    const tl = gsap.timeline();

    tl.to(progressObj, {
      value: 100,
      duration: 3.5,
      ease: "power2.out",
      onUpdate: () => {
        setProgress(Math.floor(progressObj.value));
      },
      onComplete: () => {
        setIsLoaded(true);
      },
    });

    // 3. Lock scroll during loading
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animFrame);
    };
  }, []);

  const handleStrike = () => {
    if (!isLoaded || isFinished) return;
    setIsFinished(true);

    // Play visual slash animation and door split
    const tl = gsap.timeline({
      onComplete: () => {
        // Unlock scroll
        document.documentElement.style.overflow = "";
        document.body.style.overflow = "";
        // Hide loader completely
        if (containerRef.current) {
          containerRef.current.style.display = "none";
        }
      },
    });

    // Dispatch global event for SoundController and Hero
    window.dispatchEvent(new CustomEvent("introComplete"));

    // Add screen shake effect to document body
    document.body.classList.add("screen-shake");
    setTimeout(() => {
      document.body.classList.remove("screen-shake");
    }, 400);

    // Initial slash flash line
    gsap.set(slashRef.current, { scaleX: 0, opacity: 1 });

    tl.to(slashRef.current, {
      scaleX: 1.5,
      duration: 0.25,
      ease: "power4.out",
    })
      .to(slashRef.current, {
        opacity: 0,
        duration: 0.15,
        ease: "power2.inOut",
      })
      .to(
        contentRef.current,
        {
          opacity: 0,
          scale: 0.7,
          duration: 0.3,
          ease: "power2.in",
        },
        "-=0.3"
      )
      .to(
        topPanelRef.current,
        {
          yPercent: -100,
          duration: 1.0,
          ease: "power4.inOut",
        },
        "-=0.1"
      )
      .to(
        bottomPanelRef.current,
        {
          yPercent: 100,
          duration: 1.0,
          ease: "power4.inOut",
        },
        "<"
      );
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9990] flex items-center justify-center select-none"
    >
      {/* Top half dojo gate panel */}
      <div
        ref={topPanelRef}
        className="absolute top-0 left-0 w-full h-[50vh] bg-[#050505] border-b border-[#ff003c]/20 z-10 flex items-end justify-center"
      >
        {/* Glow border separator line */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#ff003c]/40 to-transparent blur-[1px]" />
      </div>

      {/* Bottom half dojo gate panel */}
      <div
        ref={bottomPanelRef}
        className="absolute bottom-0 left-0 w-full h-[50vh] bg-[#050505] border-t border-[#ff003c]/20 z-10 flex items-start justify-center"
      >
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#9d00ff]/40 to-transparent blur-[1px]" />
      </div>

      {/* Embedded 60fps Embers Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-20"
      />

      {/* Central content layer */}
      <div
        ref={contentRef}
        className="relative z-30 flex flex-col items-center justify-center text-center px-4 max-w-lg"
      >
        {/* Top medieval style arena badge */}
        <div className="mb-6 scale-90 md:scale-100">
          <span className="text-[10px] md:text-xs font-bold tracking-[0.4em] text-[#ff003c] font-epic uppercase bg-[#170404] px-4 py-2 border border-[#ff003c]/20 text-neon-glow-red rounded-sm">
            ARENA INITIALIZING
          </span>
        </div>

        {/* Dojo Logo Title */}
        <h2 className="text-3xl md:text-5xl font-black tracking-[0.2em] text-white leading-tight uppercase font-epic mb-2 text-neon-glow-red">
          SHADOW<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff003c] to-[#9d00ff]">DOJO</span>
        </h2>

        <p className="text-[10px] md:text-xs tracking-[0.1em] text-gray-500 uppercase font-medium mb-8">
          MAHABUB RAHAMAN MIDDYA PORTFOLIO
        </p>

        {/* Dynamic Loading Status text */}
        <div
          ref={statusRef}
          className="text-[10px] md:text-xs font-semibold font-epic tracking-[0.2em] text-gray-400 h-6 mb-4 uppercase transition-all duration-300"
        >
          {statusText}
        </div>

        {/* RPG-style charging progress bar */}
        <div className="relative w-64 md:w-80 h-[10px] bg-black border border-gray-900 rounded p-[1px] shadow-[0_0_10px_rgba(0,0,0,0.8)] mb-4 overflow-hidden">
          {/* Inner loading gradient */}
          <div
            className="h-full bg-gradient-to-r from-[#ff003c] to-[#9d00ff] rounded-xs shadow-[0_0_8px_#ff003c]"
            style={{ width: `${progress}%`, transition: "width 0.1s ease-out" }}
          />
        </div>

        {/* Progress percent display */}
        <div className="text-xl md:text-2xl font-black font-epic tracking-[0.15em] text-[#ff003c] text-neon-glow-red mb-8">
          {progress}%
        </div>

        {/* Interactive CTA to trigger slash */}
        <div className="h-16 flex items-center justify-center">
          {isLoaded && (
            <button
              onClick={handleStrike}
              className="px-8 py-3.5 bg-black bg-[linear-gradient(45deg,#150404_25%,transparent_25%),linear-gradient(-45deg,#150404_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#150404_75%),linear-gradient(-45deg,transparent_75%,#150404_75%)] bg-[size:10px_10px] border-x-2 border-y border-[#ff003c]/40 hover:border-[#ff003c] text-white text-[10px] md:text-xs font-bold tracking-[0.25em] font-epic uppercase rounded cursor-pointer select-none active:scale-[0.96] shadow-[0_0_20px_rgba(255,0,60,0.3)] animate-pulse hover:shadow-[0_0_25px_rgba(255,0,60,0.6)] flex items-center gap-3 group transition-all duration-300"
            >
              <Swords className="w-4 h-4 text-[#ff003c] group-hover:rotate-12 transition-transform duration-300" />
              Click to Strike
            </button>
          )}
        </div>
      </div>

      {/* Screen slash line flash element */}
      <div
        ref={slashRef}
        className="absolute w-[150%] h-[8px] bg-white pointer-events-none opacity-0 rotate-[-15deg] z-[9995] shadow-[0_0_25px_10px_rgba(255,255,255,1),0_0_40px_15px_#ff003c]"
      />
    </div>
  );
}
export default IntroLoader;
