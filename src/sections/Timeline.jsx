import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const timelineData = [
  {
    year: "2024 - Present",
    role: "Senior Creative Developer",
    company: "Freelance / Global Clients",
    desc: "Architecting interactive web architectures for startups and agencies. Combining React/Next.js systems with GSAP ScrollTriggers and customized Three.js WebGL particle models."
  },
  {
    year: "2022 - 2024",
    role: "Lead Full Stack Developer",
    company: "NinjaTech Solutions",
    desc: "Led a team of frontend engineers building high-performance SaaS dashboards. Spearheaded migration from legacy stacks to Next.js, achieving 40% speed boosts."
  },
  {
    year: "2020 - 2022",
    role: "React.js Developer",
    company: "PixelCraft Corp",
    desc: "Developed immersive landing pages and portfolios. Implemented complex fluid layout states, micro-interactions, responsive views, and robust unit test coverages."
  },
  {
    year: "2019 - 2020",
    role: "UI Engineer Intern",
    company: "Startup Labs",
    desc: "Refactored user dashboards using React and styled components. Designed vector doodle icons and optimized image loading times for core products."
  }
];

export default function Timeline() {
  const containerRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const line = lineRef.current;
    if (!container || !line) return;

    // Animate central timeline line height on scroll
    const lineTween = gsap.fromTo(
      line,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top 30%",
          end: "bottom 80%",
          scrub: true,
        }
      }
    );

    // Staggered reveal of alternating timeline cards
    const cards = container.querySelectorAll(".timeline-card-wrapper");
    
    cards.forEach((card, idx) => {
      const isLeft = idx % 2 === 0;
      
      gsap.fromTo(
        card.querySelector(".timeline-card"),
        { 
          x: isLeft ? -100 : 100, 
          opacity: 0,
          rotation: isLeft ? -10 : 10,
          scale: 0.8
        },
        {
          x: 0,
          opacity: 1,
          rotation: isLeft ? -2 : 2, // organic slight rotation
          scale: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: card,
            start: "top 75%",
            toggleActions: "play none none none"
          }
        }
      );
    });

    return () => {
      if (lineTween.scrollTrigger) lineTween.scrollTrigger.kill();
      lineTween.kill();
    };
  }, []);

  return (
    <section
      id="timeline"
      ref={containerRef}
      className="notebook-paper"
      style={{
        minHeight: "100vh",
        padding: "120px 20px",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1000px", margin: "0 auto", position: "relative", zIndex: 2 }}>
        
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
            My Journey
            <svg
              viewBox="0 0 150 15"
              style={{
                position: "absolute",
                bottom: "-15px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "150px",
                height: "15px",
              }}
            >
              <path
                d="M 5 5 C 50 12, 100 12, 145 6 M 15 10 C 65 13, 115 11, 135 7"
                stroke="var(--color-accent)"
                strokeWidth="2.5"
                fill="none"
              />
            </svg>
          </h2>
        </div>

        {/* Central Vertical Timeline Line */}
        <div
          ref={lineRef}
          style={{
            position: "absolute",
            top: "160px",
            bottom: "40px",
            left: "50%",
            width: "4px",
            transform: "translateX(-50%)",
            backgroundImage: "linear-gradient(to bottom, var(--color-accent) 60%, transparent 40%)",
            backgroundSize: "4px 20px", // Dashed papercraft style
            transformOrigin: "top",
            willChange: "transform",
            zIndex: 1,
          }}
          className="timeline-center-line"
        />

        {/* Timeline Items */}
        <div style={{ display: "flex", flexDirection: "column", gap: "60px", position: "relative" }}>
          {timelineData.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div
                key={idx}
                className="timeline-card-wrapper"
                style={{
                  display: "flex",
                  justifyContent: isLeft ? "flex-start" : "flex-end",
                  alignItems: "center",
                  width: "100%",
                  position: "relative",
                }}
              >
                {/* Visual marker node on the center line */}
                <div
                  className="timeline-node"
                  style={{
                    position: "absolute",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "20px",
                    height: "20px",
                    borderRadius: "50%",
                    border: "3px solid var(--color-accent)",
                    backgroundColor: "var(--color-bg)",
                    boxShadow: "0 0 10px var(--color-accent)",
                    zIndex: 2,
                  }}
                />

                {/* Timeline Card */}
                <div
                  className="timeline-card glass-card"
                  style={{
                    width: "45%",
                    padding: "30px",
                    borderRadius: "12px",
                    willChange: "transform, opacity",
                    backgroundColor: "#111827",
                    border: "1px dashed rgba(255, 255, 255, 0.1)",
                    boxShadow: "5px 5px 0px rgba(56, 189, 248, 0.15)",
                  }}
                >
                  <span
                    className="code-text"
                    style={{
                      fontSize: "0.9rem",
                      color: "var(--color-secondary)",
                      fontWeight: "bold",
                    }}
                  >
                    {item.year}
                  </span>
                  
                  <h3
                    style={{
                      fontFamily: "var(--font-handwritten)",
                      fontSize: "1.8rem",
                      color: "white",
                      margin: "8px 0 4px",
                    }}
                  >
                    {item.role}
                  </h3>

                  <h4
                    style={{
                      fontSize: "1.05rem",
                      color: "var(--color-accent)",
                      marginBottom: "15px",
                    }}
                  >
                    {item.company}
                  </h4>

                  <p
                    style={{
                      fontSize: "0.95rem",
                      color: "var(--color-text-muted)",
                      lineHeight: 1.6,
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .timeline-center-line {
            left: 20px !important;
            transform: none !important;
          }
          .timeline-node {
            left: 20px !important;
            transform: translateX(-50%) !important;
          }
          .timeline-card-wrapper {
            justify-content: flex-start !important;
            padding-left: 45px;
          }
          .timeline-card {
            width: 100% !important;
            box-shadow: 4px 4px 0px rgba(56, 189, 248, 0.15) !important;
          }
        }
      `}</style>
    </section>
  );
}
