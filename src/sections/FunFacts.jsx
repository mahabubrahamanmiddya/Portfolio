import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const factsData = [
  { label: "Projects Completed", value: 45, suffix: "+" },
  { label: "Happy Clients", value: 30, suffix: "+" },
  { label: "Hours Coding", value: 5000, suffix: "+" },
  { label: "Coffee Cups", value: 1200, suffix: "" },
  { label: "Countries Worked", value: 12, suffix: "+" }
];

function CounterCard({ fact, index }) {
  const [count, setCount] = useState(0);
  const triggerRef = useRef(null);

  useEffect(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const obj = { val: 0 };

    const tween = gsap.to(obj, {
      val: fact.value,
      duration: 2.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: trigger,
        start: "top 85%", // Starts count animation when card top is 85% down screen
        toggleActions: "play none none none",
      },
      onUpdate: () => {
        setCount(Math.floor(obj.val));
      }
    });

    return () => {
      if (tween.scrollTrigger) tween.scrollTrigger.kill();
      tween.kill();
    };
  }, [fact.value]);

  return (
    <div
      ref={triggerRef}
      className="glass-card fact-card"
      style={{
        padding: "35px 20px",
        borderRadius: "16px",
        backgroundColor: "rgba(17, 24, 39, 0.75)",
        border: "1px dashed rgba(255, 255, 255, 0.1)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
        transition: "transform 0.3s ease, border-color 0.3s ease",
        transform: `rotate(${index % 2 === 0 ? -2 : 2}deg)`,
      }}
    >
      {/* Big Animated Count */}
      <div
        className="code-text"
        style={{
          fontSize: "3.5rem",
          fontWeight: "800",
          color: "var(--color-accent)",
          marginBottom: "10px",
          textShadow: "0 0 15px rgba(56, 189, 248, 0.2)",
        }}
      >
        {count}
        <span style={{ color: "var(--color-secondary)" }}>{fact.suffix}</span>
      </div>

      {/* Label */}
      <div
        style={{
          fontFamily: "var(--font-handwritten)",
          fontSize: "1.3rem",
          color: "white",
        }}
      >
        {fact.label}
      </div>

      {/* Small design doodle dot */}
      <div
        style={{
          width: "6px",
          height: "6px",
          borderRadius: "50%",
          backgroundColor: "rgba(255, 255, 255, 0.2)",
          marginTop: "15px",
        }}
      />
    </div>
  );
}

export default function FunFacts() {
  const sectionRef = useRef(null);

  return (
    <section
      id="funfacts"
      ref={sectionRef}
      className="notebook-paper"
      style={{
        minHeight: "70vh",
        padding: "120px 20px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1000px", width: "100%", zIndex: 2 }}>
        
        {/* Section Heading */}
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
          <h2
            className="sketch-title"
            style={{
              fontSize: "3rem",
              display: "inline-block",
              position: "relative",
            }}
          >
            Some Fun Facts
            <svg
              viewBox="0 0 150 15"
              style={{
                position: "absolute",
                bottom: "-15px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "180px",
                height: "15px",
              }}
            >
              <path
                d="M 5 5 C 50 12, 100 12, 145 6 M 10 10 C 60 12, 110 12, 130 8"
                stroke="var(--color-secondary)"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </h2>
        </div>

        {/* Fact Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "24px",
            width: "100%",
          }}
        >
          {factsData.map((fact, idx) => (
            <CounterCard key={idx} fact={fact} index={idx} />
          ))}
        </div>
      </div>

      <style>{`
        .fact-card:hover {
          transform: scale(1.05) rotate(0deg) !important;
          border-color: var(--color-accent) !important;
        }
      `}</style>
    </section>
  );
}
