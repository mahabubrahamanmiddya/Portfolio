import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { useMouseParallax } from "../hooks/useMouseParallax";
import TextSplitter from "../components/TextSplitter";
import avatarImg from "../assets/avatar.png";

export default function Hero() {
  const heroRef = useRef(null);
  const faceSketchRef = useRef(null);
  const avatarRef = useRef(null);
  const contentRef = useRef(null);
  
  // Get mouse coordinates for parallax
  const parallax = useMouseParallax(0.08);

  useEffect(() => {
    // Page load animations
    const tl = gsap.timeline();

    // 1. Draw the face outline doodle
    tl.fromTo(
      ".face-outline",
      { strokeDashoffset: 600, strokeDasharray: 600 },
      { strokeDashoffset: 0, duration: 1.5, ease: "power2.out" }
    );

    // 2. Stagger letters of HELLO I'M MAHABUB
    tl.fromTo(
      ".hero-heading .split-char",
      { y: 80, opacity: 0, rotate: -10 },
      { y: 0, opacity: 1, rotate: 0, duration: 0.8, ease: "back.out(1.7)", stagger: 0.04 },
      "-=0.5"
    );

    // 3. Morph face sketch to avatar (fade out sketch, fade in avatar)
    tl.to(faceSketchRef.current, { opacity: 0, duration: 0.8, ease: "power2.inOut" }, "-=0.3")
      .fromTo(
        avatarRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2, ease: "elastic.out(1, 0.75)" },
        "<" // Starts at the same time
      );

    // 4. Reveal subheadings & float buttons
    tl.fromTo(
      ".hero-badge",
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power2.out", stagger: 0.15 },
      "-=0.6"
    );

    // 5. Draw and float pointer arrows
    tl.fromTo(
      ".hero-arrow",
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2)" },
      "-=0.3"
    );

    // Subtle infinite float animation on arrows
    gsap.to(".hero-arrow-1", {
      y: "+=15",
      x: "-=5",
      rotation: "+=5",
      duration: 2,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut"
    });
    gsap.to(".hero-arrow-2", {
      y: "-=12",
      x: "+=8",
      rotation: "-=6",
      duration: 2.2,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut"
    });

  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="notebook-paper"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        padding: "100px 20px 40px",
        overflow: "hidden",
      }}
    >
      {/* Parallax Container */}
      <div
        ref={contentRef}
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: "60px",
          width: "100%",
          maxWidth: "1200px",
          zIndex: 2,
          transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
          transition: "transform 0.1s ease-out",
        }}
        className="flex-col-mobile"
      >
        {/* Left Side: Large Headings */}
        <div style={{ flex: 1.2 }}>
          <h1
            className="hero-heading"
            style={{
              fontSize: "clamp(3.5rem, 8vw, 6.5rem)",
              fontWeight: 800,
              lineHeight: 0.95,
              textTransform: "uppercase",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span style={{ color: "var(--color-text)", fontFamily: "var(--font-sans)" }}>
              <TextSplitter text="HELLO" />
            </span>
            <span style={{ color: "var(--color-accent)", fontFamily: "var(--font-handwritten)" }}>
              <TextSplitter text="I'M" />
            </span>
            <span style={{ color: "var(--color-secondary)", fontFamily: "var(--font-sans)" }}>
              <TextSplitter text="MAHABUB" />
            </span>
          </h1>

          {/* Subheading Badges */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              marginTop: "30px",
            }}
          >
            {["Web Developer", "Creative Coder", "Freelancer"].map((badge, idx) => (
              <span
                key={idx}
                className="hero-badge code-text"
                style={{
                  padding: "8px 18px",
                  fontSize: "1rem",
                  color: "white",
                  backgroundColor: "rgba(34, 211, 238, 0.1)",
                  border: "1px dashed var(--color-secondary)",
                  borderRadius: "20px",
                  boxShadow: "0 0 10px rgba(34, 211, 238, 0.05)",
                }}
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

        {/* Right Side: Avatar / Face Morph */}
        <div
          style={{
            flex: 0.8,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
            width: "320px",
            height: "320px",
          }}
        >
          {/* SVG Doodle Face Outline (Animate stroke and morph out) */}
          <svg
            ref={faceSketchRef}
            viewBox="0 0 100 100"
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              top: 0,
              left: 0,
              zIndex: 3,
              pointerEvents: "none",
            }}
          >
            {/* Draw sketchy head circle */}
            <circle
              className="face-outline"
              cx="50"
              cy="50"
              r="40"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              fill="none"
              strokeDasharray="600"
              strokeDashoffset="600"
            />
            {/* Sketchy eyes */}
            <path
              className="face-outline"
              d="M 38 45 A 3 3 0 1 1 38 44.9 Z M 62 45 A 3 3 0 1 1 62 44.9 Z"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              fill="none"
            />
            {/* Sketchy smile */}
            <path
              className="face-outline"
              d="M 38 60 Q 50 72 62 60"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              fill="none"
            />
            {/* Sketchy hair */}
            <path
              className="face-outline"
              d="M 30 25 C 40 10, 50 15, 60 12 C 70 20, 68 30, 75 35"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              fill="none"
            />
          </svg>

          {/* Actual Avatar Photo (Fades in) */}
          <div
            ref={avatarRef}
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              overflow: "hidden",
              border: "4px solid var(--color-accent)",
              boxShadow: "0 0 30px rgba(56, 189, 248, 0.3)",
              opacity: 0,
              backgroundColor: "var(--color-bg)",
            }}
          >
            <img
              src={avatarImg}
              alt="Mahabub Rahaman Middya"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>

          {/* Doodle Arrows pointing at the avatar */}
          <div
            className="hero-arrow hero-arrow-1"
            style={{
              position: "absolute",
              top: "-50px",
              left: "-50px",
              width: "70px",
              height: "70px",
              transform: "rotate(-10deg)",
              opacity: 0,
            }}
          >
            <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%" }}>
              <path
                d="M 10 10 Q 50 15, 80 50 M 80 50 L 60 40 M 80 50 L 70 65"
                stroke="var(--color-accent)"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>

          <div
            className="hero-arrow hero-arrow-2"
            style={{
              position: "absolute",
              bottom: "-40px",
              right: "-40px",
              width: "75px",
              height: "75px",
              transform: "rotate(130deg)",
              opacity: 0,
            }}
          >
            <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%" }}>
              <path
                d="M 10 10 Q 50 15, 80 50 M 80 50 L 60 40 M 80 50 L 70 65"
                stroke="var(--color-secondary)"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* CSS Styles for Hero section */}
      <style>{`
        @media (max-width: 768px) {
          .flex-col-mobile {
            flex-direction: column !important;
            text-align: center;
            gap: 40px !important;
          }
          .hero-heading {
            align-items: center;
          }
          .hero-badge {
            font-size: 0.9rem !important;
          }
        }
      `}</style>
    </section>
  );
}
