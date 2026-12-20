import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import BelowFoldSections from "@/pages/BelowFoldSections";
import Footer from "@/components/Footer";
import { RoutePage, VelocityMarquee } from "@/components/MotionPrimitives";

interface IndexProps {
  onOpenCommand?: () => void;
  onOpenTerminal?: () => void;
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

const Index = ({ onOpenCommand, onOpenTerminal }: IndexProps) => {
  return (
    <RoutePage>
      <div className="portfolio-root">
        <div className="grain-overlay" aria-hidden="true" />
        <NavBar onOpenCommand={onOpenCommand} onOpenTerminal={onOpenTerminal} />
        <main id="main-content">
          <Hero onOpenCommand={onOpenCommand} onOpenTerminal={onOpenTerminal} />
          <div className="marquee-stack">
            <VelocityMarquee items={marqueeDisciplines} baseVelocity={-3.4} variant="primary" />
            <VelocityMarquee items={marqueePrinciples} baseVelocity={2.4} variant="subtle" />
          </div>
          <BelowFoldSections />
        </main>
        <Footer />
      </div>
    </RoutePage>
  );
};

export default Index;
