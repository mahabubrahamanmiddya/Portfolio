import React from "react";
import Hero from "@/components/Sections/Hero";
import About from "@/components/Sections/About";
import Skills from "@/components/Sections/Skills";
import Projects from "@/components/Sections/Projects";
import Experience from "@/components/Sections/Experience";
import Testimonials from "@/components/Sections/Testimonials";
import Certifications from "@/components/Sections/Certifications";
import Blog from "@/components/Sections/Blog";
import Tools from "@/components/Sections/Tools";
import GithubStats from "@/components/Sections/GithubStats";
import ContactSection from "@/components/Sections/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Testimonials />
      <Certifications />
      <Blog />
      <Tools />
      <GithubStats />
      <ContactSection />
    </>
  );
}
