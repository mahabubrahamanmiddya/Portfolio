import React, { useEffect, useState } from "react";
import gsap from "gsap";

const loadingPhrases = [
  "Sharpening pencils...",
  "Sketching the layout...",
  "Binding notebook pages...",
  "Drying the digital ink...",
  "Making things smooth...",
];

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    // Progress counter logic
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Speed up near the end
        const step = prev > 80 ? 3 : 5;
        return Math.min(prev + step, 100);
      });
    }, 80);

    // Phrases transition loop
    const phraseInterval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % loadingPhrases.length);
    }, 1200);

    return () => {
      clearInterval(interval);
      clearInterval(phraseInterval);
    };
  }, []);

  useEffect(() => {
    if (progress === 100) {
      // Exit animation timeline
      const tl = gsap.timeline({
        onComplete: onComplete,
      });

      // Slide up the top half, slide down the bottom half, or slide the whole notebook page to the left
      tl.to(".loader-content", {
        opacity: 0,
        y: -50,
        duration: 0.5,
        ease: "power2.inOut",
      })
      .to(".loader-panel-left", {
        xPercent: -100,
        duration: 0.8,
        ease: "power3.inOut",
      }, "-=0.2")
      .to(".loader-panel-right", {
        xPercent: 100,
        duration: 0.8,
        ease: "power3.inOut",
      }, "<"); // Starts at the same time
    }
  }, [progress, onComplete]);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 99999,
        display: "flex",
        overflow: "hidden",
      }}
    >
      {/* Split notebook covers sliding open */}
      <div
        className="loader-panel-left"
        style={{
          flex: 1,
          height: "100%",
          backgroundColor: "#0F172A",
          borderRight: "1px dashed rgba(56, 189, 248, 0.2)",
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          willChange: "transform",
        }}
      />
      <div
        className="loader-panel-right"
        style={{
          flex: 1,
          height: "100%",
          backgroundColor: "#0F172A",
          borderLeft: "1px dashed rgba(56, 189, 248, 0.2)",
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
          willChange: "transform",
        }}
      />

      {/* Center content */}
      <div
        className="loader-content"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          width: "90%",
          maxWidth: "500px",
          color: "white",
          zIndex: 10,
          pointerEvents: "none",
        }}
      >
        {/* Sketchy Circle Graphic */}
        <div style={{ position: "relative", width: "120px", height: "120px", margin: "0 auto 30px" }}>
          <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%" }}>
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="var(--color-accent)"
              strokeWidth="2"
              fill="none"
              strokeDasharray="250"
              strokeDashoffset={250 - (250 * progress) / 100}
              style={{
                transform: "rotate(-90deg)",
                transformOrigin: "50px 50px",
                transition: "stroke-dashoffset 0.1s ease",
              }}
            />
            {/* Inner sketchy spinner */}
            <circle
              cx="50"
              cy="50"
              r="34"
              stroke="var(--color-secondary)"
              strokeWidth="1"
              strokeDasharray="10, 15"
              fill="none"
              style={{
                transform: `rotate(${progress * 3.6}deg)`,
                transformOrigin: "50px 50px",
              }}
            />
          </svg>
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              fontFamily: "var(--font-handwritten)",
              fontSize: "1.5rem",
              color: "white",
            }}
          >
            {progress}%
          </div>
        </div>

        {/* Loading text with handwriting styling */}
        <h2
          style={{
            fontFamily: "var(--font-handwritten)",
            fontSize: "2.2rem",
            color: "var(--color-accent)",
            marginBottom: "10px",
            letterSpacing: "1px",
            textTransform: "uppercase",
          }}
        >
          MAHABUB.DEV
        </h2>

        <p
          style={{
            fontFamily: "var(--font-signature)",
            fontSize: "1.8rem",
            color: "var(--color-text-muted)",
            height: "40px",
            transition: "all 0.3s ease",
          }}
        >
          {loadingPhrases[phraseIndex]}
        </p>
      </div>
    </div>
  );
}
