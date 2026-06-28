import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CursorFollower() {
  const followerRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const follower = followerRef.current;
    const dot = dotRef.current;
    if (!follower || !dot) return;

    // Set initial offscreen positions
    gsap.set([follower, dot], { xPercent: -50, yPercent: -50, x: -100, y: -100 });

    // GSAP quickTo for ultra-smooth movement
    const xToFollower = gsap.quickTo(follower, "x", { duration: 0.4, ease: "power3.out" });
    const yToFollower = gsap.quickTo(follower, "y", { duration: 0.4, ease: "power3.out" });
    
    const xToDot = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3.out" });
    const yToDot = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3.out" });

    const handleMouseMove = (e) => {
      xToFollower(e.clientX);
      yToFollower(e.clientY);
      xToDot(e.clientX);
      yToDot(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Mouse hover states (buttons, cards, links)
    const handleMouseOver = (e) => {
      const target = e.target;
      // Check if mouse is over an interactive element
      const isInteractive = 
        target.closest("button") || 
        target.closest("a") || 
        target.closest(".interactive-hover") ||
        target.closest(".sticky-note") ||
        target.closest(".glass-card");

      if (isInteractive) {
        follower.classList.add("hovering");
      } else {
        follower.classList.remove("hovering");
      }
    };

    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <>
      <div ref={followerRef} className="cursor-follower" />
      <div ref={dotRef} className="cursor-dot" />
    </>
  );
}
