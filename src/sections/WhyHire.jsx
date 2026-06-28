import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Doodle from "../components/Doodle";

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  { title: "Fast Delivery", desc: "Optimized development workflows ensuring projects launch on time, without sacrificing code quality." },
  { title: "Pixel Perfect", desc: "Impeccable translation of design mockups into flawless, fully responsive React interfaces." },
  { title: "Responsive Layouts", desc: "Rigorous responsive testing across phones, tablets, notebooks, and ultrawide screens." },
  { title: "SEO Best Practices", desc: "Semantic HTML layouts, meta-tags structure, performance tweaks, and Google PageSpeed optimizations." },
  { title: "Modern UI Design", desc: "Clean color palettes, organic glassmorphisms, tailored layouts, and premium digital vibes." },
  { title: "Creative Animations", desc: "GSAP-driven storytelling scrolls, Three.js backgrounds, and micro-interaction visual rewards." }
];

export default function WhyHire() {
  const containerRef = useRef(null);
  const bigArrowRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Big arrow sketch draw
    const arrowPath = bigArrowRef.current?.querySelector("path");
    if (arrowPath) {
      const length = arrowPath.getTotalLength();
      gsap.set(arrowPath, { strokeDasharray: length, strokeDashoffset: length });

      gsap.to(arrowPath, {
        strokeDashoffset: 0,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: container,
          start: "top 70%",
          toggleActions: "play none none none"
        }
      });
    }

    // Staggered list items reveal
    gsap.fromTo(
      ".hire-reason-item",
      { x: -30, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: container,
          start: "top 65%",
          toggleActions: "play none none none"
        }
      }
    );
  }, []);

  return (
    <section
      id="whyhire"
      ref={containerRef}
      className="notebook-paper"
      style={{
        minHeight: "100vh",
        padding: "120px 20px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "60px",
          width: "100%",
          maxWidth: "1000px",
          alignItems: "center",
          zIndex: 2,
        }}
        className="flex-col-mobile"
      >
        {/* Left Side: Large self-drawing doodle arrow */}
        <div
          style={{
            flex: 0.9,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          <h2
            className="sketch-title"
            style={{
              fontSize: "3.5rem",
              lineHeight: 1.1,
              marginBottom: "30px",
            }}
          >
            Why
            <br />
            <span style={{ color: "var(--color-secondary)" }}>Hire Me?</span>
          </h2>

          {/* Large self-drawing Arrow pointing right (pointing down on mobile) */}
          <div
            ref={bigArrowRef}
            style={{
              width: "160px",
              height: "160px",
            }}
            className="whyhire-arrow-container"
          >
            <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%" }}>
              <path
                d="M 15 20 C 35 15, 65 35, 75 60 C 78 68, 62 65, 55 60 M 75 60 L 78 40"
                stroke="var(--color-accent)"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          </div>
        </div>

        {/* Right Side: List of Reasons with drawing checkmarks */}
        <div
          style={{
            flex: 1.1,
            display: "flex",
            flexDirection: "column",
            gap: "28px",
            width: "100%",
          }}
        >
          {reasons.map((r, idx) => (
            <div
              key={idx}
              className="hire-reason-item"
              style={{
                display: "flex",
                gap: "20px",
                alignItems: "flex-start",
                opacity: 0, // initially hidden
              }}
            >
              {/* Checkmark doodle wrapper */}
              <div
                style={{
                  width: "28px",
                  height: "28px",
                  flexShrink: 0,
                  marginTop: "3px",
                }}
              >
                <Doodle type="checkmark" color="var(--color-secondary)" strokeWidth="4" />
              </div>

              {/* Reason Content */}
              <div>
                <h3
                  style={{
                    fontFamily: "var(--font-handwritten)",
                    fontSize: "1.45rem",
                    color: "white",
                    marginBottom: "6px",
                  }}
                >
                  {r.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.95rem",
                    color: "var(--color-text-muted)",
                    lineHeight: 1.5,
                  }}
                >
                  {r.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .whyhire-arrow-container {
            transform: rotate(60deg) scale(0.85) !important;
            margin-bottom: 20px;
          }
        }
      `}</style>
    </section>
  );
}
