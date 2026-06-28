import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const testimonials = [
  {
    name: "Johnathan Miller",
    role: "CEO, TechLaunch",
    text: "Mahabub did an amazing job with our Next.js architecture. The website is extremely fast and the custom GSAP animations blew our investors away!"
  },
  {
    name: "Sarah Jenkins",
    role: "Creative Director, ArtPulse",
    text: "The sketchbook-style portfolio Mahabub built was incredibly creative and captured our brand perfectly. Working with him was pure professional bliss."
  },
  {
    name: "Carlos Mendez",
    role: "Founder, SaaSFlow",
    text: "Outstanding communication and Awwwards-quality interactive design. Mahabub is our go-to expert for high-end React and animations."
  },
  {
    name: "Emily Watson",
    role: "Product Manager, PixelLabs",
    text: "Super fast delivery, clean code, and perfect responsiveness. The custom Three.js particles render flawlessly on mobile web browsers."
  }
];

export default function Testimonials() {
  const marqueeRef = useRef(null);
  const tweenRef = useRef(null);

  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    // Calculate total horizontal width of one set of testimonials
    const firstSet = marquee.querySelector(".marquee-group");
    const shiftValue = firstSet.offsetWidth;

    // Infinite marquee tween using GSAP
    const tween = gsap.to(marquee, {
      x: -shiftValue,
      duration: 25,
      ease: "none",
      repeat: -1,
      overwrite: "auto",
    });

    tweenRef.current = tween;

    return () => {
      if (tween) tween.kill();
    };
  }, []);

  const handleMouseEnter = () => {
    if (tweenRef.current) {
      // Slow down instead of stopping completely for a smoother feel
      gsap.to(tweenRef.current, { timeScale: 0.15, duration: 0.5 });
    }
  };

  const handleMouseLeave = () => {
    if (tweenRef.current) {
      gsap.to(tweenRef.current, { timeScale: 1, duration: 0.5 });
    }
  };

  // Duplicate list to achieve seamless infinite marquee loop
  const duplicatedList = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section
      id="testimonials"
      className="notebook-paper"
      style={{
        minHeight: "80vh",
        padding: "120px 0",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: "1100px", width: "100%", zIndex: 2, padding: "0 20px" }}>
        
        {/* Section Heading */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <h2
            className="sketch-title"
            style={{
              fontSize: "3rem",
              display: "inline-block",
              position: "relative",
            }}
          >
            Client Reviews
            <svg
              viewBox="0 0 150 15"
              style={{
                position: "absolute",
                bottom: "-15px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "170px",
                height: "15px",
              }}
            >
              <path
                d="M 5 5 C 50 10, 100 12, 145 7 C 95 10, 45 6, 10 12"
                stroke="var(--color-accent)"
                strokeWidth="2.5"
                fill="none"
              />
            </svg>
          </h2>
        </div>
      </div>

      {/* Marquee Wrapper Box */}
      <div
        style={{
          width: "100%",
          overflow: "hidden",
          position: "relative",
          cursor: "grab",
        }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Marquee Moving Row */}
        <div
          ref={marqueeRef}
          style={{
            display: "flex",
            width: "max-content",
          }}
        >
          {/* Two matching groups to allow seamless translation jumping */}
          <div className="marquee-group" style={{ display: "flex", gap: "30px", paddingRight: "30px" }}>
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="glass-card testimonial-card"
                style={{
                  width: "380px",
                  padding: "35px 30px",
                  borderRadius: "16px",
                  backgroundColor: "rgba(17, 24, 39, 0.75)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  // Slight rotation variables for organic note styling
                  transform: `rotate(${idx % 2 === 0 ? -1.5 : 1.5}deg)`,
                  transition: "transform 0.3s ease, border-color 0.3s ease",
                }}
              >
                <div style={{ fontSize: "3rem", color: "rgba(56, 189, 248, 0.15)", lineHeight: 0.1 }}>“</div>
                
                <p
                  style={{
                    fontSize: "1rem",
                    color: "var(--color-text-muted)",
                    lineHeight: 1.6,
                    fontStyle: "italic",
                    marginBottom: "20px",
                  }}
                >
                  {t.text}
                </p>

                <div>
                  <h4
                    style={{
                      fontFamily: "var(--font-handwritten)",
                      fontSize: "1.25rem",
                      color: "var(--color-accent)",
                    }}
                  >
                    {t.name}
                  </h4>
                  <span
                    className="code-text"
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--color-secondary)",
                    }}
                  >
                    {t.role}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="marquee-group" style={{ display: "flex", gap: "30px", paddingRight: "30px" }}>
            {testimonials.map((t, idx) => (
              <div
                key={`dup-${idx}`}
                className="glass-card testimonial-card"
                style={{
                  width: "380px",
                  padding: "35px 30px",
                  borderRadius: "16px",
                  backgroundColor: "rgba(17, 24, 39, 0.75)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transform: `rotate(${idx % 2 === 0 ? -1.5 : 1.5}deg)`,
                  transition: "transform 0.3s ease, border-color 0.3s ease",
                }}
              >
                <div style={{ fontSize: "3rem", color: "rgba(56, 189, 248, 0.15)", lineHeight: 0.1 }}>“</div>
                
                <p
                  style={{
                    fontSize: "1rem",
                    color: "var(--color-text-muted)",
                    lineHeight: 1.6,
                    fontStyle: "italic",
                    marginBottom: "20px",
                  }}
                >
                  {t.text}
                </p>

                <div>
                  <h4
                    style={{
                      fontFamily: "var(--font-handwritten)",
                      fontSize: "1.25rem",
                      color: "var(--color-accent)",
                    }}
                  >
                    {t.name}
                  </h4>
                  <span
                    className="code-text"
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--color-secondary)",
                    }}
                  >
                    {t.role}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .testimonial-card:hover {
          transform: scale(1.03) rotate(0deg) !important;
          border-color: var(--color-secondary) !important;
        }
      `}</style>
    </section>
  );
}
