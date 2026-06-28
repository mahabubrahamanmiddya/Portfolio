import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTilt } from "../hooks/useTilt";
import { useMagnetic } from "../hooks/useMagnetic";
import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";

gsap.registerPlugin(ScrollTrigger);

const projectsData = [
  {
    title: "Aetherial Canvas",
    desc: "An interactive, web-based 3D landscape generator rendering real-time mesh terrains, particle clouds, and responsive audio visualizers using raw Three.js and custom GLSL shaders.",
    tech: ["Three.js", "WebGL", "GLSL", "React", "GSAP"],
    image: project1,
    github: "https://github.com",
    live: "https://google.com"
  },
  {
    title: "DevScribble IDE",
    desc: "A collaborative, sketchbook-styled online code editor supporting syntax highlighting, real-time sync via WebSockets, and a custom compiled canvas playground.",
    tech: ["React.js", "Node.js", "Socket.io", "Monaco Editor", "Tailwind CSS"],
    image: project2,
    github: "https://github.com",
    live: "https://google.com"
  },
  {
    title: "Nebula Chat",
    desc: "A next-generation social communication platform with decentralized message routing, custom encryption layers, and real-time audio rooms styled with dark space glassmorphism.",
    tech: ["Next.js", "WebRTC", "TypeScript", "Tailwind CSS", "MongoDB"],
    image: project3,
    github: "https://github.com",
    live: "https://google.com"
  }
];

function ProjectCard({ project }) {
  // Apply 3D Tilt hook to the card container
  const cardRef = useTilt({ max: 8, perspective: 1200, scale: 1.02 });

  // Apply Magnetic hook to the buttons
  const githubBtnRef = useMagnetic(0.2);
  const liveBtnRef = useMagnetic(0.2);

  return (
    <div
      ref={cardRef}
      className="project-card-container glass-card interactive-hover"
      style={{
        width: "min(90vw, 850px)",
        height: "500px",
        display: "flex",
        flexDirection: "row",
        borderRadius: "20px",
        overflow: "hidden",
        flexShrink: 0,
        margin: "0 50px",
        position: "relative",
      }}
    >
      {/* Left side: Project Image */}
      <div
        style={{
          flex: 1.1,
          height: "100%",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          className="project-image-zoom-wrapper"
          style={{
            width: "100%",
            height: "100%",
            transition: "transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)",
          }}
        >
          <img
            src={project.image}
            alt={project.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>
        {/* Sky-blue sketchbook paper lining on overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            boxShadow: "inset -15px 0 30px rgba(15, 23, 42, 0.9)",
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Right side: Project Details */}
      <div
        style={{
          flex: 0.9,
          padding: "40px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#111827",
        }}
      >
        <div>
          {/* Tech tags */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginBottom: "15px",
            }}
          >
            {project.tech.map((t, idx) => (
              <span
                key={idx}
                className="code-text"
                style={{
                  fontSize: "0.8rem",
                  color: "var(--color-secondary)",
                  backgroundColor: "rgba(34, 211, 238, 0.08)",
                  padding: "4px 10px",
                  borderRadius: "4px",
                  border: "1px solid rgba(34, 211, 238, 0.15)",
                }}
              >
                {t}
              </span>
            ))}
          </div>

          {/* Heading */}
          <h3
            style={{
              fontFamily: "var(--font-handwritten)",
              fontSize: "2.2rem",
              color: "var(--color-accent)",
              marginBottom: "15px",
            }}
          >
            {project.title}
          </h3>

          {/* Description */}
          <p
            style={{
              fontSize: "1rem",
              lineHeight: 1.6,
              color: "var(--color-text-muted)",
              marginBottom: "20px",
            }}
          >
            {project.desc}
          </p>
        </div>

        {/* Buttons */}
        <div
          style={{
            display: "flex",
            gap: "16px",
          }}
        >
          <a
            ref={githubBtnRef}
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-hover"
            style={{
              textDecoration: "none",
              padding: "12px 24px",
              backgroundColor: "transparent",
              color: "white",
              border: "1px dashed var(--color-accent)",
              borderRadius: "8px",
              fontFamily: "var(--font-handwritten)",
              fontWeight: "bold",
              fontSize: "1rem",
              display: "inline-block",
              boxShadow: "0 0 10px rgba(56, 189, 248, 0.1)",
              transition: "color 0.2s, background-color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "var(--color-accent)";
              e.target.style.color = "var(--color-bg)";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "transparent";
              e.target.style.color = "white";
            }}
          >
            GitHub
          </a>
          <a
            ref={liveBtnRef}
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-hover"
            style={{
              textDecoration: "none",
              padding: "12px 24px",
              backgroundColor: "var(--color-secondary)",
              color: "var(--color-bg)",
              borderRadius: "8px",
              fontFamily: "var(--font-handwritten)",
              fontWeight: "bold",
              fontSize: "1rem",
              display: "inline-block",
              boxShadow: "0 0 15px rgba(34, 211, 238, 0.2)",
              transition: "transform 0.2s, opacity 0.2s",
            }}
            onMouseEnter={(e) => {
              e.target.style.opacity = 0.9;
            }}
            onMouseLeave={(e) => {
              e.target.style.opacity = 1;
            }}
          >
            Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const triggerRef = useRef(null);
  const sectionsRef = useRef(null);

  useEffect(() => {
    const trigger = triggerRef.current;
    const sections = sectionsRef.current;
    if (!trigger || !sections) return;

    // Horizontal Scroll Trigger
    const scrollTween = gsap.to(sections, {
      x: () => -(sections.scrollWidth - window.innerWidth),
      ease: "none",
      scrollTrigger: {
        trigger: trigger,
        pin: true,
        scrub: 0.8,
        start: "top top",
        end: () => `+=${sections.scrollWidth - window.innerWidth}`,
        invalidateOnRefresh: true,
      }
    });

    // Reveal project cards as they slide in
    gsap.fromTo(
      ".project-card-container",
      { scale: 0.9, opacity: 0.5 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        stagger: 0.1,
        scrollTrigger: {
          trigger: trigger,
          start: "top 50%",
          end: "bottom top",
          scrub: true,
        }
      }
    );

    return () => {
      if (scrollTween.scrollTrigger) scrollTween.scrollTrigger.kill();
      scrollTween.kill();
    };
  }, []);

  return (
    <div ref={triggerRef} id="projects" style={{ overflow: "hidden" }}>
      <section
        ref={sectionsRef}
        style={{
          height: "100vh",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          width: "max-content",
          backgroundColor: "#0F172A",
          backgroundSize: "40px 40px",
          backgroundImage: `
            linear-gradient(rgba(34, 211, 238, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 211, 238, 0.03) 1px, transparent 1px)
          `,
          position: "relative",
        }}
      >
        {/* Horizontal Scroll Header Card */}
        <div
          style={{
            width: "80vw",
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 10vw",
            flexShrink: 0,
            borderRight: "2px dashed rgba(255, 255, 255, 0.1)",
          }}
        >
          <h2
            className="sketch-title"
            style={{
              fontSize: "clamp(3rem, 7vw, 5.5rem)",
              marginBottom: "30px",
              lineHeight: 1,
            }}
          >
            Featured
            <br />
            <span style={{ color: "var(--color-secondary)" }}>Projects</span>
          </h2>
          <div
            style={{
              fontFamily: "var(--font-handwritten)",
              fontSize: "1.6rem",
              color: "var(--color-text-muted)",
              display: "flex",
              alignItems: "center",
              gap: "15px",
            }}
          >
            <span>Scroll vertically to scroll horizontal</span>
            <svg
              viewBox="0 0 100 40"
              style={{ width: "80px", height: "40px", transform: "rotate(-10deg)" }}
            >
              <path
                d="M 10 20 L 80 20 M 60 10 L 80 20 L 60 30"
                stroke="var(--color-accent)"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>
        </div>

        {/* Project Cards mapping */}
        {projectsData.map((project, idx) => (
          <ProjectCard key={idx} project={project} />
        ))}

        {/* Horizontal Scroll Ending Card */}
        <div
          style={{
            width: "60vw",
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 10vw",
            flexShrink: 0,
            borderLeft: "2px dashed rgba(255, 255, 255, 0.1)",
          }}
        >
          <h3
            className="sketch-title"
            style={{
              fontSize: "3rem",
              color: "var(--color-accent)",
              marginBottom: "20px",
            }}
          >
            Want to see
            <br />
            More?
          </h3>
          <p
            style={{
              fontFamily: "var(--font-handwritten)",
              fontSize: "1.4rem",
              color: "var(--color-text-muted)",
              marginBottom: "30px",
            }}
          >
            I have 20+ more projects on GitHub containing creative experiments, games, and web apps.
          </p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-hover"
            style={{
              alignSelf: "flex-start",
              textDecoration: "none",
              padding: "14px 28px",
              backgroundColor: "rgba(34, 211, 238, 0.1)",
              color: "var(--color-secondary)",
              border: "1px dashed var(--color-secondary)",
              borderRadius: "8px",
              fontFamily: "var(--font-handwritten)",
              fontWeight: "bold",
              fontSize: "1.2rem",
              boxShadow: "0 0 10px rgba(34, 211, 238, 0.1)",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
          >
            Browse My GitHub
          </a>
        </div>
      </section>

      <style>{`
        .project-card-container:hover .project-image-zoom-wrapper {
          transform: scale(1.08);
        }
        @media (max-width: 768px) {
          .project-card-container {
            flex-direction: column !important;
            height: auto !important;
            width: min(90vw, 420px) !important;
            margin: 0 20px !important;
          }
          .project-image-zoom-wrapper {
            height: 220px !important;
          }
          .project-card-container > div {
            flex: none !important;
            width: 100% !important;
          }
        }
      `}</style>
    </div>
  );
}
