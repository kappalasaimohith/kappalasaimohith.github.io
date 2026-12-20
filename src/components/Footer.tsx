import { ArrowUp, ArrowUpRight, Rss } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { email, socialLinks } from "@/components/data/data";
import { smoothScrollTo } from "@/lib/motion";
import BrandMonogram from "@/components/BrandMonogram";
import UbuntuSwitchButton from "@/components/UbuntuSwitchButton";

const footerSections = [
  { label: "Work", id: "projects" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Stack", id: "skills" },
  { label: "Contact", id: "contact" },
];

const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const jumpTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
      return;
    }
    smoothScrollTo(`#${id}`);
  };

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-top-row">
          <div className="footer-brand-block">
            <BrandMonogram variant="lockup" showDescriptor />
            <p className="footer-tagline">
              Full-Stack Developer &amp; Software Engineer crafting isolated runtimes, strict data
              boundaries, and fluid web interfaces.
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            <span className="footer-col-label">NAVIGATION</span>
            <ul>
              {footerSections.map((item) => (
                <li key={item.id}>
                  <a href={`/#${item.id}`} onClick={(e) => jumpTo(e, item.id)}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <Link to="/blog">Blog</Link>
              </li>
            </ul>
          </nav>

          <div className="footer-connect">
            <span className="footer-col-label">CHANNELS</span>
            <ul>
              <li>
                <a href={`mailto:${email}`}>
                  <span>Email</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </li>
              {socialLinks.slice(0, 3).map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer">
                    <span>{link.label}</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li>
                <a href="/rss.xml" target="_blank" rel="noreferrer">
                  <Rss size={12} aria-hidden="true" />
                  <span>RSS Feed</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom-row">
          <span>© 2026 SAI MOHITH KAPPALA · ALL RIGHTS RESERVED</span>
          <div className="footer-bottom-actions">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                smoothScrollTo(0);
              }}
              className="footer-top-link"
              data-magnetic="0.2"
              data-cursor="TOP"
            >
              <span>BACK TO TOP</span>
              <ArrowUp size={13} aria-hidden="true" />
            </a>
            <UbuntuSwitchButton />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
