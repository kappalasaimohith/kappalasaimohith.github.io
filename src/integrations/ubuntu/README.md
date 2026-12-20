# `src/ubuntu/` Integration Architecture

The **Ubuntu Desktop Portfolio UI** (`src/ubuntu/`) is connected with the **Editorial Studio Portfolio** through an isolated, lazy-loaded host boundary:

- **`src/integrations/ubuntu/EnvironmentContext.tsx`**: Holds the active `PortfolioEnvironment` (`"editorial" | "ubuntu"`), persisted in `localStorage` (`portfolio-environment`).
- **`src/integrations/ubuntu/interfaceSwitcher.ts`**: Executes a seamless radial + scale crossfade via the View Transitions API (`document.startViewTransition`) when switching environments.
- **`src/integrations/ubuntu/UbuntuShell.tsx`**: Lazy-loads `src/ubuntu/pages/Index.tsx` inside an isolated `.ubuntu-ui-root` CSS boundary, mounts Ubuntu's providers without nesting `<BrowserRouter>`, restores Editorial theme classes cleanly on exit, and renders a bottom-right `Editorial UI` switch button.
- **`src/components/UbuntuSwitchButton.tsx`**: Anchored in `Footer.tsx` (right-bottom) to launch the Ubuntu Desktop UI on click (and also accessible via `Cmd+K` / `Ctrl+K`).
- **`vite.config.ts`**: Uses `ubuntuScopedAliasPlugin` so `@/*` imports inside `src/ubuntu/` resolve to `src/ubuntu/*` while the Editorial portfolio keeps `@/*` mapped to `src/*`.
