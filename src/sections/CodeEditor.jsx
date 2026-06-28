import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const codeString = `import React from 'react';
import { CreativeDeveloper } from 'mahabub';

const PortfolioOwner = () => {
  const profile = {
    name: "Mahabub Rahaman Middya",
    role: "Creative Full Stack Developer",
    skills: ["React", "Next.js", "Three.js", "GSAP"],
    creativity: "Awwwards Standard",
    performance: "100/100 LightHouse",
    status: "Open for freelance projects"
  };

  const sayHello = () => {
    return "Let's build something awesome!";
  };

  return <Experience profile={profile} hello={sayHello()} />;
};

export default PortfolioOwner;`;

export default function CodeEditor() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const codeContentRef = useRef(null);
  const [typedCode, setTypedCode] = useState("");

  // 1. Matrix falling symbols background (Sketchbook code theme)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    // Sketchbook code-rain symbols
    const symbols = "{ } [ ] < > ( ) + - = / * & % $ # @ ! MRM DEV JS REACT NEXT".split(" ");
    const fontSize = 14;
    const columns = Math.floor(width / fontSize) + 1;
    const drops = Array(columns).fill(1);

    let animationId;
    const draw = () => {
      // Semi-transparent backdrop to create trail effect
      ctx.fillStyle = "rgba(15, 23, 42, 0.08)";
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = "rgba(56, 189, 248, 0.25)"; // glowing sky-blue sketch rain
      ctx.font = `${fontSize}px var(--font-code)`;

      for (let i = 0; i < drops.length; i++) {
        // Pick a random symbol
        const text = symbols[Math.floor(Math.random() * symbols.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillText(text, x, y);

        // Reset drop position randomly once offscreen
        if (y > height && Math.random() > 0.985) {
          drops[i] = 0;
        }
        drops[i]++;
      }
      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // 2. Typing animation inside editor triggered by scroll
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const obj = { charIndex: 0 };

    const anim = gsap.to(obj, {
      charIndex: codeString.length,
      duration: 5,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top 60%", // Starts typing when section top is 60% down the screen
        toggleActions: "play none none none",
      },
      onUpdate: () => {
        // Slice the original code string up to the current index
        const currentIndex = Math.floor(obj.charIndex);
        setTypedCode(codeString.slice(0, currentIndex));
      }
    });

    return () => {
      if (anim.scrollTrigger) anim.scrollTrigger.kill();
      anim.kill();
    };
  }, []);

  return (
    <section
      id="editor"
      ref={containerRef}
      className="notebook-paper"
      style={{
        minHeight: "100vh",
        padding: "120px 20px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Matrix Backdrop */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 1,
          opacity: 0.8,
          pointerEvents: "none",
        }}
      />

      {/* Code Editor Container */}
      <div
        className="glass-card"
        style={{
          width: "100%",
          maxWidth: "750px",
          borderRadius: "12px",
          overflow: "hidden",
          border: "2px solid rgba(56, 189, 248, 0.2)",
          zIndex: 2,
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.5)",
          backgroundColor: "rgba(17, 24, 39, 0.95)",
        }}
      >
        {/* Editor Title Bar */}
        <div
          style={{
            backgroundColor: "#0B0F19",
            padding: "12px 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
          }}
        >
          {/* OS Window Dots */}
          <div style={{ display: "flex", gap: "8px" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#EF4444" }} />
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#F59E0B" }} />
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#10B981" }} />
          </div>

          {/* Active File Tab */}
          <div
            className="code-text"
            style={{
              fontSize: "0.85rem",
              color: "var(--color-accent)",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <span style={{ color: "#38BDF8" }}>⚛️</span> Developer.jsx
          </div>

          <div style={{ width: "52px" }} /> {/* spacer */}
        </div>

        {/* Editor Code Body */}
        <div
          style={{
            padding: "30px",
            display: "flex",
            fontSize: "clamp(0.85rem, 2vw, 1.05rem)",
            lineHeight: 1.5,
            color: "#FFFFFF",
            minHeight: "450px",
            backgroundColor: "transparent",
            overflow: "auto",
          }}
        >
          {/* Line Numbers */}
          <div
            className="code-text"
            style={{
              color: "rgba(255, 255, 255, 0.15)",
              textAlign: "right",
              marginRight: "25px",
              userSelect: "none",
              display: "flex",
              flexDirection: "column",
              gap: "2px",
            }}
          >
            {[...Array(22)].map((_, i) => (
              <span key={i}>{i + 1}</span>
            ))}
          </div>

          {/* Code text content with custom caret */}
          <pre
            ref={codeContentRef}
            className="code-text"
            style={{
              flex: 1,
              whiteSpace: "pre-wrap",
              wordBreak: "break-all",
              color: "#E2E8F0",
            }}
          >
            {/* Simple highlighted styling by replacement on rendering */}
            {typedCode.split("\n").map((line, lIdx) => {
              // Perform a very basic syntax coloring for rendering lines
              let lineContent = line;
              const formattedLine = lineContent
                .replace(/(const|let|var|import|from|export|default|return)/g, '<span style="color: #EC4899;">$1</span>')
                .replace(/(profile|PortfolioOwner|sayHello)/g, '<span style="color: #38BDF8;">$1</span>')
                .replace(/(".*?")/g, '<span style="color: #EAB308;">$1</span>')
                .replace(/('.*?')/g, '<span style="color: #EAB308;">$1</span>')
                .replace(/([{}[\],():])/g, '<span style="color: #94A3B8;">$1</span>')
                .replace(/(true|false)/g, '<span style="color: #10B981;">$1</span>')
                .replace(/(<[A-Za-z0-9_]+\s*|\/>|<\/[A-Za-z0-9_]+>)/g, '<span style="color: #22D3EE;">$1</span>');

              return (
                <div
                  key={lIdx}
                  dangerouslySetInnerHTML={{ __html: formattedLine }}
                  style={{ minHeight: "1.5rem" }}
                />
              );
            })}
            
            {/* Blinking Cursor Caret */}
            <span
              style={{
                display: "inline-block",
                width: "8px",
                height: "18px",
                backgroundColor: "var(--color-secondary)",
                marginLeft: "2px",
                animation: "blink 1s step-end infinite",
                verticalAlign: "middle",
              }}
            />
          </pre>
        </div>
      </div>

      <style>{`
        @keyframes blink {
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
}
