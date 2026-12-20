import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Manifesto from "@/components/Manifesto";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Experience from "@/components/Experiences";
import Skills from "@/components/Skills";
import BlogPreview from "@/components/BlogPreview";
import ContactSection from "@/components/Contact";
import { smoothScrollTo } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const BelowFoldSections = () => {
  const { hash, state } = useLocation();

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      const scrollToId = (state as { scrollTo?: string } | null)?.scrollTo;
      if (scrollToId) {
        smoothScrollTo(`#${scrollToId}`);
      } else if (hash) {
        const el = document.getElementById(hash.slice(1));
        el?.scrollIntoView({ behavior: "auto" });
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, [hash, state]);

  return (
    <>
      <Manifesto />
      <Projects />
      <About />
      <Experience />
      <Skills />
      <BlogPreview />
      <ContactSection />
    </>
  );
};

export default BelowFoldSections;
