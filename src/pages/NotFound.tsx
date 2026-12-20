import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { RoutePage } from "@/components/MotionPrimitives";

interface NotFoundProps {
  onOpenCommand?: () => void;
}

const NotFound = ({ onOpenCommand }: NotFoundProps) => {
  const location = useLocation();

  return (
    <RoutePage>
      <div className="portfolio-root">
        <div className="grain-overlay" aria-hidden="true" />
        <NavBar onOpenCommand={onOpenCommand} />
        <main id="main-content" className="not-found-page">
          <span className="not-found-kicker">ROUTE ERROR / 404</span>
          <h1>
            Out of <em className="editorial-italic">bounds.</em>
          </h1>
          <p>
            <code>{location.pathname}</code> does not exist in this portfolio workspace.
          </p>
          <Link to="/" className="btn-primary" data-cursor="HOME">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Return to entrance</span>
          </Link>
        </main>
        <Footer />
      </div>
    </RoutePage>
  );
};

export default NotFound;
