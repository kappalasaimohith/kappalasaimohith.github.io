import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import BlogPreview from "@/components/BlogPreview";
import ContactSection from "@/components/Contact";
import Footer from "@/components/Footer";
import Experience from "@/components/Experiences";
import { RoutePage, VelocityMarquee } from "@/components/MotionPrimitives";

interface IndexProps {
  onOpenCommand?: () => void;
}

const marqueeDisciplines = [
  "FULL-STACK ARCHITECTURE",
  "DOCKER SANDBOXES",
  "REAL-TIME WEBSOCKETS",
  "POSTGRESQL RLS",
  "REACT & TYPESCRIPT",
  "PRACTICAL AI SYSTEMS",
];

const marqueePrinciples = [
  "ISOLATED RUNTIMES",
  "DATABASE TRUST BOUNDARIES",
  "DETERMINISTIC STATE",
  "120FPS INTERFACES",
  "COMPETITIVE ALGORITHMS",
  "LINUX TOOLING",
];

const Index = ({ onOpenCommand }: IndexProps) => {
  return (
    <RoutePage>
      <div className="portfolio-root">
        <div className="grain-overlay" aria-hidden="true" />
        <NavBar onOpenCommand={onOpenCommand} />
        <main id="main-content">
          <Hero onOpenCommand={onOpenCommand} />
          <div className="marquee-stack">
            <VelocityMarquee items={marqueeDisciplines} baseVelocity={-3.4} variant="primary" />
            <VelocityMarquee items={marqueePrinciples} baseVelocity={2.4} variant="subtle" />
          </div>
          <Manifesto />
          <Projects />
          <About />
          <Experience />
          <Skills />
          <BlogPreview />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </RoutePage>
  );
};

export default Index;
