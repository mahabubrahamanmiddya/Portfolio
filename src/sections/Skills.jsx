import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMagnetic } from "../hooks/useMagnetic";

gsap.registerPlugin(ScrollTrigger);

const skillsData = [
  { name: "React", color: "#38BDF8", rotation: -4, border: "solid" },
  { name: "Next.js", color: "#FFFFFF", rotation: 3, border: "dashed" },
  { name: "JavaScript", color: "#FBBF24", rotation: -2, border: "solid" },
  { name: "TypeScript", color: "#2563EB", rotation: 5, border: "solid" },
  { name: "Node.js", color: "#22C55E", rotation: -3, border: "dashed" },
  { name: "MongoDB", color: "#10B981", rotation: 4, border: "solid" },
  { name: "Tailwind CSS", color: "#06B6D4", rotation: -5, border: "solid" },
  { name: "GSAP", color: "#84CC16", rotation: 2, border: "dashed" },
  { name: "Three.js", color: "#EC4899", rotation: -2, border: "solid" },
  { name: "Git", color: "#F97316", rotation: 3, border: "solid" },
  { name: "GitHub", color: "#F3F4F6", rotation: -4, border: "dashed" },
  { name: "Firebase", color: "#EF4444", rotation: 4, border: "solid" },
  { name: "Vercel", color: "#FFFFFF", rotation: -3, border: "solid" }
];

export default function Skills() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scroll trigger reveal animation on notes
    gsap.fromTo(
      ".skill-note-card",
      { opacity: 0, scale: 0.7, y: 50 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "back.out(1.5)",
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      }
    );
  }, []);

  return (
    <section
      id="skills"
      ref={containerRef}
      className="notebook-paper"
      style={{
        minHeight: "100vh",
        padding: "120px 20px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
      }}
    >
      {/* Decorative notebook left-side spiral wire to reinforce theme */}
      <div
        style={{
          position: "absolute",
          left: "20px",
          top: "10%",
          bottom: "10%",
          width: "20px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          zIndex: 5,
        }}
        className="hide-mobile"
      >
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            style={{
              width: "35px",
              height: "25px",
              border: "3px solid #64748B",
              borderRadius: "15px 0 0 15px",
              borderRight: "none",
              backgroundColor: "transparent",
              boxShadow: "-3px 4px 6px rgba(0,0,0,0.3)"
            }}
          />
        ))}
      </div>

      <div style={{ maxWidth: "1000px", width: "100%", zIndex: 2 }}>
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <h2
            className="sketch-title"
            style={{
              fontSize: "3rem",
              display: "inline-block",
              position: "relative",
            }}
          >
            My Skills
            <svg
              viewBox="0 0 150 15"
              style={{
                position: "absolute",
                bottom: "-15px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "140px",
                height: "15px",
              }}
            >
              <path
                d="M 5 10 C 50 5, 100 2, 145 7 C 95 10, 45 6, 10 12"
                stroke="var(--color-accent)"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </h2>
          <p
            style={{
              fontFamily: "var(--font-handwritten)",
              fontSize: "1.4rem",
              color: "var(--color-text-muted)",
              marginTop: "20px",
            }}
          >
            *Hover sticky notes to view details & physics*
          </p>
        </div>

        {/* Scattered notes flex wrapper */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "24px",
            justifyContent: "center",
            alignItems: "center",
            marginTop: "20px",
          }}
        >
          {skillsData.map((skill, index) => {
            return (
              <div
                key={index}
                className="skill-note-card sticky-note interactive-hover"
                style={{
                  "--rotation": skill.rotation,
                  padding: "20px 25px",
                  borderRadius: "2px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  minWidth: "140px",
                  height: "100px",
                  borderStyle: skill.border,
                  position: "relative",
                }}
              >
                {/* Simulated sticker binder tape on top */}
                <div
                  style={{
                    position: "absolute",
                    top: "-10px",
                    left: "50%",
                    transform: "translateX(-50%) rotate(-3deg)",
                    width: "60px",
                    height: "18px",
                    backgroundColor: "rgba(255, 255, 255, 0.08)",
                    border: "1px dashed rgba(255,255,255,0.2)",
                    zIndex: 2,
                  }}
                />

                <span
                  style={{
                    fontSize: "1.3rem",
                    fontWeight: "bold",
                    color: "white",
                    fontFamily: "var(--font-sans)",
                    textAlign: "center",
                  }}
                >
                  {skill.name}
                </span>

                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    backgroundColor: skill.color,
                    marginTop: "8px",
                    boxShadow: `0 0 10px ${skill.color}`,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hide-mobile {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
