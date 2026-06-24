"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroller() {
  useEffect(() => {
    // 1. Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom easing for smooth inertial slide
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    // Cast window locally to interface to satisfy TS rules without modifying global scope
    const win = window as unknown as { lenis?: Lenis; introComplete?: boolean };

    // Save lenis instance globally for scroll triggering or external components
    win.lenis = lenis;

    // 2. Connect Lenis to GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    // 3. Stop scrolling initially if the intro loader is active
    const hasIntroCompleted = win.introComplete === true;
    if (!hasIntroCompleted) {
      lenis.stop();
    }

    const handleIntroComplete = () => {
      win.introComplete = true;
      lenis.start();
    };

    window.addEventListener("introComplete", handleIntroComplete);

    // 4. Intercept clicks on links pointing to internal hashes and scroll smoothly
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      // Intercept local hash anchors: "/#about", "#about", etc.
      const isHashLink = href.startsWith("#") || href.startsWith("/#");
      if (isHashLink) {
        const hash = href.includes("#") ? href.split("#")[1] : "";
        if (hash) {
          const targetElement = document.getElementById(hash);
          if (targetElement) {
            e.preventDefault();
            lenis.scrollTo(targetElement, {
              offset: 0,
              duration: 1.2,
              easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            });
            window.history.pushState(null, "", `#${hash}`);
          }
        }
      }
    };

    window.addEventListener("click", handleAnchorClick, { capture: true });

    // 5. Scroll to hash on page load if present
    if (window.location.hash) {
      const targetHash = window.location.hash.substring(1);
      const targetElement = document.getElementById(targetHash);
      if (targetElement) {
        setTimeout(() => {
          lenis.scrollTo(targetElement, { immediate: true });
        }, 150);
      }
    }

    // Clean up
    return () => {
      window.removeEventListener("introComplete", handleIntroComplete);
      window.removeEventListener("click", handleAnchorClick, { capture: true });
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      delete win.lenis;
    };
  }, []);

  return null;
}

export default SmoothScroller;
