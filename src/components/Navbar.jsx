import React from "react";
import { useMagnetic } from "../hooks/useMagnetic";

export default function Navbar() {
  const logoRef = useMagnetic(0.3);

  const navItems = [
    { label: "About", target: "#about" },
    { label: "Skills", target: "#skills" },
    { label: "Projects", target: "#projects" },
    { label: "Editor", target: "#editor" },
    { label: "Services", target: "#services" },
    { label: "Contact", target: "#contact" },
  ];

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 100,
        padding: "20px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        pointerEvents: "none", // Allow clicks to pass through header box
      }}
    >
      {/* Brand logo */}
      <div
        ref={logoRef}
        className="interactive-hover"
        style={{
          fontFamily: "var(--font-handwritten)",
          fontSize: "1.8rem",
          color: "var(--color-accent)",
          fontWeight: "bold",
          pointerEvents: "auto",
          letterSpacing: "1px",
        }}
      >
        <a href="#hero" onClick={(e) => handleScroll(e, "#hero")} style={{ textDecoration: "none", color: "inherit" }}>
          MRM<span style={{ color: "var(--color-secondary)" }}>.</span>
        </a>
      </div>

      {/* Navigation tabs */}
      <nav
        style={{
          display: "flex",
          gap: "15px",
          pointerEvents: "auto",
        }}
      >
        {navItems.map((item, idx) => (
          <a
            key={idx}
            href={item.target}
            onClick={(e) => handleScroll(e, item.target)}
            className="interactive-hover nav-tab"
            style={{
              fontFamily: "var(--font-handwritten)",
              fontSize: "1rem",
              color: "white",
              textDecoration: "none",
              padding: "8px 16px",
              backgroundColor: "rgba(17, 24, 39, 0.7)",
              border: "1px solid rgba(255, 255, 255, 0.05)",
              borderTop: "none",
              borderRadius: "0 0 8px 8px",
              backdropFilter: "blur(5px)",
              transition: "transform 0.2s, background-color 0.2s, border-color 0.2s",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(5px)";
              e.target.style.backgroundColor = "rgba(56, 189, 248, 0.15)";
              e.target.style.borderColor = "var(--color-accent)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0px)";
              e.target.style.backgroundColor = "rgba(17, 24, 39, 0.7)";
              e.target.style.borderColor = "rgba(255, 255, 255, 0.05)";
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
