import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Sparkles } from "lucide-react";
import { useTheme } from "@/components/useTheme";
import { usePortfolioEnvironment } from "@/integrations/ubuntu/usePortfolioEnvironment";
import UbuntuDesktopIndex from "@ubuntu/pages/Index";
import "./ubuntu-bridge.css";

const ubuntuQueryClient = new QueryClient();

/**
 * Isolated Ubuntu Desktop Portfolio host (`src/ubuntu/`).
 * Mounts inside the root Router without creating a nested BrowserRouter,
 * isolates CSS variables to `.ubuntu-ui-root`, and restores the Editorial theme on exit.
 */
const UbuntuShell = () => {
  const { theme } = useTheme();
  const { switchEnvironment } = usePortfolioEnvironment();

  useEffect(() => {
    const fontLinkId = "ubuntu-fonts-stylesheet";
    if (!document.getElementById(fontLinkId)) {
      const link = document.createElement("link");
      link.id = fontLinkId;
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Ubuntu+Mono:wght@400;700&family=Ubuntu:wght@400;500;700&display=swap";
      document.head.appendChild(link);
    }

    return () => {
      document.documentElement.classList.remove("dark");
      document.documentElement.dataset.theme = theme;
      document.documentElement.style.colorScheme = theme;
      document.documentElement.style.backgroundColor = theme === "dark" ? "#090a0c" : "#f4f1e8";
    };
  }, [theme]);

  return (
    <div className="ubuntu-ui-root">
      <QueryClientProvider client={ubuntuQueryClient}>
        <UbuntuDesktopIndex />
      </QueryClientProvider>

      <div className="ubuntu-return-wrap">
        <button
          type="button"
          className="ubuntu-return-btn"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            switchEnvironment("editorial", {
              x: rect.left + rect.width / 2,
              y: rect.top + rect.height / 2,
            });
          }}
          aria-label="Switch back to Editorial Studio UI"
        >
          <span className="ubuntu-return-dot" aria-hidden="true" />
          <Sparkles size={13} aria-hidden="true" />
          <span>Editorial UI</span>
        </button>
      </div>
    </div>
  );
};

export default UbuntuShell;
