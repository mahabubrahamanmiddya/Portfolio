import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const techData = [
  { name: "React", desc: "UI Library", icon: "⚛️" },
  { name: "Next.js", desc: "Framework", icon: "▲" },
  { name: "GSAP", desc: "Animation Engine", icon: "🟢" },
  { name: "Three.js", desc: "3D WebGL", icon: "📐" },
  { name: "Node.js", desc: "Server Runtime", icon: "🟢" },
  { name: "MongoDB", desc: "NoSQL DB", icon: "🍃" },
  { name: "Express", desc: "Web API", icon: "🚂" },
  { name: "Tailwind", desc: "CSS Styling", icon: "🌊" },
  { name: "Vercel", desc: "Hosting / Cloud", icon: "▲" },
  { name: "GitHub", desc: "Version Control", icon: "🐙" }
];

export default function TechStack() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Define random initial displacements for the "explode" effect
    const cards = container.querySelectorAll(".tech-card");
    
    cards.forEach((card) => {
      // Clustered initial state (displaced outwards from center)
      const randomX = (Math.random() - 0.5) * 600;
      const randomY = (Math.random() - 0.5) * 400;
      const randomRotation = (Math.random() - 0.5) * 120;
      
      gsap.set(card, {
        x: randomX,
        y: randomY,
        rotation: randomRotation,
        opacity: 0,
        scale: 0.2
      });
    });

    // Explode into place ScrollTrigger animation
    gsap.to(cards, {
      x: 0,
      y: 0,
      rotation: () => (Math.random() - 0.5) * 8, // slight organic rotation in place
      opacity: 1,
      scale: 1,
      duration: 1.5,
      ease: "power4.out",
      stagger: {
        amount: 0.6,
        from: "center"
      },
      scrollTrigger: {
        trigger: container,
        start: "top 70%",
        end: "bottom 90%",
        scrub: 1.2, // Links animation progress directly to scroll distance
      }
    });

  }, []);

  return (
    <section
      id="tech"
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
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: "1100px", width: "100%", zIndex: 2 }}>
        {/* Section Heading */}
        <div style={{ textAlign: "center", marginBottom: "80px" }}>
          <h2
            className="sketch-title"
            style={{
              fontSize: "3rem",
              display: "inline-block",
              position: "relative",
            }}
          >
            Tech Stack
            <svg
              viewBox="0 0 150 15"
              style={{
                position: "absolute",
                bottom: "-15px",
                left: "0",
                width: "100%",
                height: "15px",
              }}
            >
              <path
                d="M 5 5 Q 75 12, 145 5 M 10 9 C 50 12, 100 12, 140 8"
                stroke="var(--color-secondary)"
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
            *Scroll down to explode the stack into place*
          </p>
        </div>

        {/* Tech Grid */}
        <div
          className="tech-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "24px",
            width: "100%",
            perspective: "1000px",
          }}
        >
          {techData.map((tech, idx) => (
            <div
              key={idx}
              className="tech-card glass-card interactive-hover"
              style={{
                padding: "30px 20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                transformStyle: "preserve-3d",
                willChange: "transform, opacity",
              }}
            >
              {/* Giant Icon */}
              <div
                style={{
                  fontSize: "3rem",
                  marginBottom: "15px",
                  transition: "transform 0.3s ease",
                }}
                className="tech-icon"
              >
                {tech.icon}
              </div>

              {/* Text info */}
              <h3
                style={{
                  fontSize: "1.4rem",
                  color: "white",
                  marginBottom: "6px",
                  fontWeight: "600",
                }}
              >
                {tech.name}
              </h3>
              <p
                className="code-text"
                style={{
                  fontSize: "0.85rem",
                  color: "var(--color-accent)",
                }}
              >
                {tech.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .tech-card:hover .tech-icon {
          transform: scale(1.2) rotate(15deg);
        }
        @media (max-width: 600px) {
          .tech-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 16px !important;
          }
        }
      `}</style>
    </section>
  );
}
