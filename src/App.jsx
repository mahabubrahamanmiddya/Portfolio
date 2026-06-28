import React, { useState, useEffect } from "react";
import Lenis from "lenis";
import ThreeBackground from "./components/ThreeBackground";
import CursorFollower from "./components/CursorFollower";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";

// Sections
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import TechStack from "./sections/TechStack";
import Projects from "./sections/Projects";
import CodeEditor from "./sections/CodeEditor";
import Timeline from "./sections/Timeline";
import Services from "./sections/Services";
import Testimonials from "./sections/Testimonials";
import FunFacts from "./sections/FunFacts";
import WhyHire from "./sections/WhyHire";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

export default function App() {
  const [loading, setLoading] = useState(true);

  // Initialize Lenis smooth scroll on mount
  useEffect(() => {
    if (loading) return; // Wait until loader finishes to initialize scroll

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      smoothTouch: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [loading]);

  return (
    <>
      {loading ? (
        <Loader onComplete={() => setLoading(false)} />
      ) : (
        <div style={{ position: "relative", width: "100%", overflow: "hidden" }}>
          {/* Custom Cursors */}
          <CursorFollower />

          {/* Interactive WebGL Particles Background */}
          <ThreeBackground />

          {/* Sketchbook Navigation Bar */}
          <Navbar />

          {/* Content Pages */}
          <main>
            <Hero />
            <About />
            <Skills />
            <TechStack />
            <Projects />
            <CodeEditor />
            <Timeline />
            <Services />
            <Testimonials />
            <FunFacts />
            <WhyHire />
            <Contact />
          </main>

          {/* Footer Signature */}
          <Footer />
        </div>
      )}
    </>
  );
}
