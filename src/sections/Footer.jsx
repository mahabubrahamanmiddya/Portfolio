import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef(null);
  const signaturePathRef = useRef(null);

  useEffect(() => {
    const signature = signaturePathRef.current;
    if (!signature) return;

    // Signature path animation length calculation
    const pathLength = signature.getTotalLength();

    gsap.set(signature, {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength,
    });

    const tween = gsap.to(signature, {
      strokeDashoffset: 0,
      duration: 2.2,
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: footerRef.current,
        start: "top 80%", // Starts signing when footer is 80% down the screen
        toggleActions: "play none none none",
      }
    });

    return () => {
      if (tween.scrollTrigger) tween.scrollTrigger.kill();
      tween.kill();
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      style={{
        backgroundColor: "#0B0F19",
        padding: "100px 20px 40px",
        position: "relative",
        overflow: "hidden",
        borderTop: "1px dashed rgba(255, 255, 255, 0.05)",
      }}
    >
      {/* Sparkle background stars in Footer */}
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", opacity: 0.15, pointerEvents: "none" }}>
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: "4px",
              height: "4px",
              backgroundColor: "white",
              borderRadius: "50%",
              boxShadow: "0 0 10px white",
              animation: `blink ${1.5 + Math.random() * 2}s infinite alternate`
            }}
          />
        ))}
      </div>

      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Massive SVG Signature of Mahabub */}
        <div style={{ width: "320px", height: "120px", marginBottom: "40px" }}>
          <svg
            viewBox="0 0 150 60"
            style={{ width: "100%", height: "100%" }}
          >
            {/* Hand-drawn signature flow path coordinates */}
            <path
              ref={signaturePathRef}
              d="M 12 35 C 18 10, 20 8, 25 35 C 28 35, 32 25, 35 35 C 38 25, 41 35, 43 35 C 48 30, 52 35, 54 35 C 58 20, 60 10, 60 35 C 63 35, 68 25, 70 35 C 75 18, 77 10, 77 35 C 82 35, 85 28, 88 33 M 8 32 L 95 33"
              fill="none"
              stroke="var(--color-secondary)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Copywrite and developer tags */}
        <p
          className="code-text"
          style={{
            color: "var(--color-text-muted)",
            fontSize: "0.9rem",
            marginBottom: "10px",
          }}
        >
          Designed & Coded with React & GSAP
        </p>

        <p
          style={{
            fontFamily: "var(--font-handwritten)",
            fontSize: "1.1rem",
            color: "var(--color-accent)",
          }}
        >
          © {new Date().getFullYear()} Mahabub Rahaman Middya. All Rights Reserved.
        </p>
      </div>

      <style>{`
        @keyframes blink {
          0% { opacity: 0.2; }
          100% { opacity: 1; }
        }
      `}</style>
    </footer>
  );
}
