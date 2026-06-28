import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const servicesData = [
  { title: "Web Development", desc: "Building full-featured, scalable, and responsive custom web applications with clean, organized codebases.", icon: "🌐" },
  { title: "Landing Pages", desc: "Designing high-conversion marketing sales funnels styled with responsive elements and call-to-actions.", icon: "📄" },
  { title: "Portfolio Websites", desc: "Crafting highly personalized developer, artist, or designer portfolios with modern motion effects.", icon: "🎨" },
  { title: "Business Websites", desc: "Creating sleek, digital representations for companies and startups to showcase services and drive leads.", icon: "🏢" },
  { title: "React Development", desc: "Writing highly modular, performant single-page applications using hooks, state management, and reusable widgets.", icon: "⚛️" },
  { title: "Next.js Development", desc: "Implementing server-side rendering, static site generation, and optimized image/SEO architectures.", icon: "▲" },
  { title: "Animation Websites", desc: "Producing cinematic, award-winning interactive landing pages using GSAP, ScrollTrigger, and 3D particles.", icon: "✨" }
];

export default function Services() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Grid entrance animation on scroll
    gsap.fromTo(
      ".service-sketch-card",
      { opacity: 0, scale: 0.8, rotation: () => (Math.random() - 0.5) * 20 },
      {
        opacity: 1,
        scale: 1,
        rotation: () => (Math.random() - 0.5) * 8, // slight persistent organic rotation
        duration: 0.8,
        stagger: 0.1,
        ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: container,
          start: "top 75%",
          toggleActions: "play none none none"
        }
      }
    );
  }, []);

  return (
    <section
      id="services"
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
            My Services
            <svg
              viewBox="0 0 150 15"
              style={{
                position: "absolute",
                bottom: "-15px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "160px",
                height: "15px",
              }}
            >
              <path
                d="M 5 8 C 45 4, 95 3, 145 10 C 100 12, 50 12, 10 5"
                stroke="var(--color-secondary)"
                strokeWidth="2.5"
                fill="none"
              />
            </svg>
          </h2>
        </div>

        {/* Services Cards Container */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "35px",
            width: "100%",
          }}
        >
          {servicesData.map((service, idx) => (
            <div
              key={idx}
              className="service-sketch-card interactive-hover"
              style={{
                backgroundColor: "#111827",
                border: "2px solid #1E293B",
                borderRadius: "16px",
                padding: "35px 25px",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                justifyContent: "space-between",
                boxShadow: "4px 4px 0px rgba(34, 211, 238, 0.1)",
                transition: "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                willChange: "transform, opacity",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.06) rotate(0deg) translateY(-5px)";
                e.currentTarget.style.borderColor = "var(--color-accent)";
                e.currentTarget.style.boxShadow = "8px 12px 0px rgba(56, 189, 248, 0.3)";
              }}
              onMouseLeave={(e) => {
                const rot = (Math.random() - 0.5) * 8;
                e.currentTarget.style.transform = `scale(1) rotate(${rot}deg) translateY(0px)`;
                e.currentTarget.style.borderColor = "#1E293B";
                e.currentTarget.style.boxShadow = "4px 4px 0px rgba(34, 211, 238, 0.1)";
              }}
            >
              {/* Graphic Icon */}
              <div
                style={{
                  fontSize: "2.8rem",
                  marginBottom: "20px",
                  backgroundColor: "rgba(56, 189, 248, 0.08)",
                  width: "60px",
                  height: "60px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "1px dashed var(--color-accent)",
                }}
              >
                {service.icon}
              </div>

              {/* Service Info */}
              <h3
                style={{
                  fontFamily: "var(--font-handwritten)",
                  fontSize: "1.6rem",
                  color: "white",
                  marginBottom: "12px",
                }}
              >
                {service.title}
              </h3>
              
              <p
                style={{
                  fontSize: "0.95rem",
                  color: "var(--color-text-muted)",
                  lineHeight: 1.6,
                }}
              >
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
