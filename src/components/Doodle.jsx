import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const shapes = {
  arrow: {
    viewBox: "0 0 100 100",
    path: "M 20 20 C 50 20, 80 50, 80 80 M 80 80 L 60 70 M 80 80 L 70 60",
  },
  underline: {
    viewBox: "0 0 200 20",
    path: "M 5 15 C 50 12, 100 8, 195 10 C 150 13, 80 14, 20 15",
  },
  circle: {
    viewBox: "0 0 120 120",
    path: "M 60 10 C 90 10, 110 30, 110 60 C 110 90, 90 110, 60 110 C 30 110, 10 90, 10 60 C 10 30, 30 15, 75 12 C 90 11, 105 18, 105 30",
  },
  star: {
    viewBox: "0 0 60 60",
    path: "M 30 5 L 38 20 L 55 22 L 42 34 L 46 50 L 30 42 L 14 50 L 18 34 L 5 22 L 22 20 Z",
  },
  heart: {
    viewBox: "0 0 60 60",
    path: "M 30 15 C 30 10, 15 5, 10 15 C 5 25, 20 45, 30 52 C 40 45, 55 25, 50 15 C 45 5, 30 10, 30 15 Z",
  },
  checkmark: {
    viewBox: "0 0 40 40",
    path: "M 8 20 L 18 30 L 32 10",
  },
  cross: {
    viewBox: "0 0 40 40",
    path: "M 10 10 L 30 30 M 30 10 L 10 30",
  }
};

export default function Doodle({ 
  type = "arrow", 
  className = "", 
  color = "var(--color-accent)", 
  strokeWidth = 3,
  delay = 0,
  triggerOnce = true,
  scale = 1
}) {
  const svgRef = useRef(null);
  const pathRef = useRef(null);
  const shape = shapes[type] || shapes.arrow;

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    // Get the length of the SVG path
    const length = path.getTotalLength();
    
    // Set initial dasharray & dashoffset to hide the line
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
      stroke: color,
      strokeWidth: strokeWidth,
    });

    const anim = gsap.to(path, {
      strokeDashoffset: 0,
      duration: 1.2,
      ease: "power2.out",
      delay: delay,
      scrollTrigger: {
        trigger: svgRef.current,
        start: "top 85%", // Starts drawing when top of SVGs is 85% from top of window
        toggleActions: triggerOnce ? "play none none none" : "play none none reset",
      }
    });

    return () => {
      if (anim.scrollTrigger) anim.scrollTrigger.kill();
      anim.kill();
    };
  }, [type, color, strokeWidth, delay, triggerOnce]);

  return (
    <svg
      ref={svgRef}
      className={`doodle-svg ${className}`}
      viewBox={shape.viewBox}
      style={{
        display: "inline-block",
        transform: `scale(${scale})`,
        width: "100%",
        height: "100%",
      }}
    >
      <path
        ref={pathRef}
        d={shape.path}
        fill="none"
      />
    </svg>
  );
}
