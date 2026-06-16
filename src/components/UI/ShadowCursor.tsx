"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
}

export function ShadowCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, lastX: 0, lastY: 0, speed: 0 });
  const cursorRef = useRef({ x: 0, y: 0 }); // Interpolated position
  const angleRef = useRef(0);
  const slashAngleRef = useRef(0);
  const particlesRef = useRef<Particle[]>([]);
  const isClickingRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas dimensions
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Track mouse coordinates
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    // Slash and screen shake on click
    const handleMouseDown = () => {
      isClickingRef.current = true;
      
      // Perform GSAP sword swing rotation
      gsap.fromTo(
        slashAngleRef,
        { current: 0 },
        {
          current: Math.PI * 1.5,
          duration: 0.25,
          ease: "power2.out",
          onComplete: () => {
            isClickingRef.current = false;
            slashAngleRef.current = 0;
          },
        }
      );

      // Spawn extra sparks
      const colors = ["#ff003c", "#9d00ff", "#ffffff"];
      for (let i = 0; i < 20; i++) {
        particlesRef.current.push({
          x: cursorRef.current.x,
          y: cursorRef.current.y,
          vx: (Math.random() - 0.5) * 8,
          vy: (Math.random() - 0.5) * 8,
          size: Math.random() * 4 + 2,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 1,
          life: Math.random() * 20 + 20,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);

    // Render loop
    let animationFrameId: number;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mouse = mouseRef.current;
      const cursor = cursorRef.current;

      // Calculate speed
      const dx = mouse.x - mouse.lastX;
      const dy = mouse.y - mouse.lastY;
      mouse.speed = Math.sqrt(dx * dx + dy * dy);
      mouse.lastX = mouse.x;
      mouse.lastY = mouse.y;

      // Smooth cursor follow (lerp)
      cursor.x += (mouse.x - cursor.x) * 0.15;
      cursor.y += (mouse.y - cursor.y) * 0.15;

      // Calculate base rotation angle based on movement vector
      if (mouse.speed > 1) {
        const targetAngle = Math.atan2(dy, dx);
        // Smooth angle transition
        let diff = targetAngle - angleRef.current;
        while (diff < -Math.PI) diff += Math.PI * 2;
        while (diff > Math.PI) diff -= Math.PI * 2;
        angleRef.current += diff * 0.2;
      }

      // 1. Emit trail particles based on mouse movement
      if (mouse.speed > 1 && Math.random() < 0.6) {
        particlesRef.current.push({
          x: cursor.x,
          y: cursor.y,
          vx: -dx * 0.15 + (Math.random() - 0.5) * 2,
          vy: -dy * 0.15 + (Math.random() - 0.5) * 2,
          size: Math.random() * 3 + 1,
          color: Math.random() > 0.4 ? "#ff003c" : "#9d00ff",
          alpha: 1,
          life: Math.random() * 30 + 10,
        });
      }

      // 2. Update and draw particles
      particlesRef.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life--;
        p.alpha = Math.max(0, p.life / 40);

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Filter out dead particles
      particlesRef.current = particlesRef.current.filter((p) => p.life > 0);

      // 3. Removed drawing of custom sword to preserve the default browser cursor, 
      // leaving a trailing particle effect for a subtle ninja theme.

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9999] hidden md:block"
    />
  );
}
