import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import avatarImg from "../assets/avatar.png";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef(null);
  const borderPathRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // SVG Line Drawing for the profile photo border
    const borderPath = borderPathRef.current;
    const pathLength = borderPath.getTotalLength();
    
    gsap.set(borderPath, {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength,
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top 75%", // Starts when top of section is 75% down the viewport
        toggleActions: "play none none none",
      },
    });

    // 1. Draw the sketchy border
    tl.to(borderPath, {
      strokeDashoffset: 0,
      duration: 1.5,
      ease: "power2.inOut",
    });

    // 2. Reveal profile photo inside frame
    tl.fromTo(
      ".about-photo-img",
      { scale: 0.9, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.2)" },
      "-=0.8"
    );

    // 3. Staggered reveal of text lines
    tl.fromTo(
      ".about-text-line",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power2.out", stagger: 0.25 },
      "-=0.5"
    );

    // 4. Highlight accent scribble under text
    tl.fromTo(
      ".about-highlight-doodle",
      { strokeDashoffset: 120, strokeDasharray: 120 },
      { strokeDashoffset: 0, duration: 0.6, ease: "sine.out" },
      "-=0.2"
    );

    return () => {
      if (tl.scrollTrigger) tl.scrollTrigger.kill();
      tl.kill();
    };
  }, []);

  return (
    <section
      id="about"
      ref={containerRef}
      className="notebook-paper"
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "120px 20px",
        position: "relative",
      }}
    >
      {/* Decorative top binder loops to reinforce the sketchbook theme */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "40px",
          zIndex: 5,
        }}
      >
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            style={{
              width: "12px",
              height: "40px",
              backgroundColor: "#1E293B",
              borderRadius: "6px",
              border: "2px solid #475569",
              boxShadow: "inset 0 3px 6px rgba(0,0,0,0.5)",
              transform: "translateY(-15px)",
            }}
          />
        ))}
      </div>

      <div
        style={{
          display: "flex",
          gap: "60px",
          width: "100%",
          maxWidth: "1100px",
          alignItems: "center",
          zIndex: 2,
        }}
        className="flex-col-mobile"
      >
        {/* Left Side: Photo inside hand-drawn frame */}
        <div
          style={{
            flex: 0.8,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
          }}
        >
          <div
            style={{
              width: "280px",
              height: "280px",
              position: "relative",
              padding: "12px",
            }}
          >
            {/* Self-drawing border (simulates pencil framing) */}
            <svg
              viewBox="0 0 100 100"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                zIndex: 3,
                pointerEvents: "none",
              }}
            >
              <rect
                ref={borderPathRef}
                x="2"
                y="2"
                width="96"
                height="96"
                rx="6"
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="400"
                strokeDashoffset="400"
              />
            </svg>

            {/* Photo inside */}
            <div
              className="about-photo-img"
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "8px",
                overflow: "hidden",
                opacity: 0,
                backgroundColor: "var(--color-card)",
              }}
            >
              <img
                src={avatarImg}
                alt="Profile Sketch"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  filter: "grayscale(30%) contrast(1.1)",
                }}
              />
            </div>
          </div>
        </div>

        {/* Right Side: Text description */}
        <div style={{ flex: 1.2 }}>
          <h2
            className="sketch-title about-text-line"
            style={{
              fontSize: "2.8rem",
              marginBottom: "25px",
              display: "inline-block",
              position: "relative",
            }}
          >
            About Me
            {/* Hand-drawn red/blue highlight line under about me */}
            <svg
              viewBox="0 0 150 10"
              style={{
                position: "absolute",
                bottom: "-10px",
                left: 0,
                width: "100%",
                height: "12px",
              }}
            >
              <path
                className="about-highlight-doodle"
                d="M 5 5 C 40 3, 90 2, 145 4 C 110 5, 60 4, 15 6"
                stroke="var(--color-secondary)"
                strokeWidth="2"
                fill="none"
                strokeDasharray="120"
                strokeDashoffset="120"
              />
            </svg>
          </h2>

          <div
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "1.2rem",
              lineHeight: 1.7,
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              color: "var(--color-text-muted)",
            }}
          >
            <p className="about-text-line" style={{ color: "white", fontSize: "1.4rem", fontWeight: "bold" }}>
              Hi, I'm Mahabub Rahaman Middya.
            </p>
            <p className="about-text-line">
              I build modern websites using React, Next.js, Three.js, and GSAP. My focus is on blending robust software architecture with premium digital motion.
            </p>
            <p className="about-text-line">
              I love creating immersive web experiences with crazy animations while maintaining high performance. Let's make something remarkable together.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
