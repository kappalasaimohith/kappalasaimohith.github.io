# Fluid Interface Motion Architecture

Centralized spring-driven motion system combining **Framer Motion** (interruptible UI springs, layout transitions, drag physics) and **GSAP ScrollTrigger + Lenis** (scroll-scrubbed pipelines on desktop).

---

## Core Design Principles

1. **Springs over fixed durations** — Interactive UI elements use Framer Motion spring presets (`snappy`, `smooth`, `gentle`, `bouncy`) in `src/motion/springs.ts` so gestures remain interruptible and preserve pointer/scroll velocity.
2. **GPU-only transforms & opacity** — Animations target `transform` and `opacity` rather than layout geometry (`top`, `left`, `width`, `height`) or heavy per-frame CSS filter paints.
3. **Single animation loop** — Desktop smooth scrolling (`Lenis`) drives updates in sync with `gsap.ticker` inside `src/components/CinematicSystem.tsx` (`syncTouch: false`, `>= 900px` desktop only).
4. **Accessible & hardware-aware fallbacks** — Both OS `prefers-reduced-motion` and the persistent localStorage `Reduce motion` / `Simple view` toggles in `src/motion/PreferencesContext.tsx` collapse springs to `REDUCED_TRANSITION` and disable parallax, pin, drag, and pointer effects.

---

## Motion Module Structure

| File | Exports | Role |
| :--- | :--- | :--- |
| `src/motion/springs.ts` | `SPRINGS`, `SpringPreset`, `FLUID_CSS_EASE`, `REDUCED_TRANSITION`, `FLUID_STAGGER`, `pickSpring` | Canonical Framer Motion spring presets & reduced-motion selector |
| `src/motion/tokens.ts` | `MOTION_DURATION`, `MOTION_EASING`, `EDITORIAL_EASE`, `SNAPPY_EASE`, `CINEMATIC_EXIT`, `MOTION_SPRING`, `MOTION_ACCENT`, `MOTION_STAGGER`, `maskRevealVariants`, `zoomRevealVariants` | Shared GSAP/CSS curve constants and Framer variant presets |
| `src/motion/hooks.ts` | `useReducedMotion`, `useHardwareCapabilities`, `useSplitText`, `useMagnetic`, `usePointerDepth`, `useTilt`, `useScrollProgress`, `usePortfolioPreferences` | Reusable MotionValue-driven hooks (zero per-frame React re-renders) |
| `src/motion/PreferencesContext.tsx` | `PortfolioPreferencesProvider`, `PortfolioPreferencesContext` | Persistent accessibility & complexity preferences (`reduceMotion`, `simpleView`) |
| `src/motion/index.ts` | Barrel re-exports | Unified `@/motion` import surface |
| `src/lib/motion.ts` | `smoothScrollTo`, `navigateWithSharedElement` | Lenis/anchor smooth scrolling & View Transitions API shared-element handoff |
| `src/ubuntu/motion.ts` | `UBUNTU_SPRINGS`, `UBUNTU_REDUCED_TRANSITION`, `useUbuntuReducedMotion` | Isolated motion tokens for the lazy-loaded Ubuntu Desktop environment |

---

## Animation Inventory, Cost & Fallbacks

| Effect | Location | Engine | Perf Cost | Mobile / Reduced-Motion Fallback |
| :--- | :--- | :--- | :--- | :--- |
| Preloader curtain & exit | `src/components/Preloader.tsx` | CSS + Framer Motion | Low | Skips on repeat session visits and renders immediately when `reduceMotion` is on |
| Floating pill navbar & `layoutId` active pill | `src/components/NavBar.tsx` | Framer Motion | Low | Scroll-compact pill + instant tab swap / native tap sheet (`drag="y"` dismiss on touch) under `reduceMotion` |
| Hero staged mask reveal & pointer parallax depth | `src/components/Hero.tsx` | Framer Motion (`usePointerDepth`, `gentle` spring) | Low | Static immediate layout on compact viewports (`< 768px`) and when `reduceMotion` is active |
| Magnetic buttons & morphing theme icon | `src/components/FluidControls.tsx` (`FluidButton`, `FluidAnchor`, `ThemeMorphIcon`) | Framer Motion (`MotionValue` + `snappy` spring) | Low | Disables magnetic pull on coarse pointers / compact viewports / low-power devices |
| Radial theme switch & CRT/depth mode switch | `src/components/ThemeProvider.tsx`, `src/integrations/ubuntu/interfaceSwitcher.ts` | View Transitions API | Low–Medium | Instant attribute swap without transitional clip/scale when unsupported or `reduceMotion` is enabled |
| Scroll-scrubbed image aperture & parallax | `src/components/Manifesto.tsx`, `src/components/MotionPrimitives.tsx` (`ParallaxMedia`, `ZoomReveal`, `ClipReveal`) | GSAP ScrollTrigger + Framer Motion | Low–Medium | `ZoomReveal` & `ParallaxMedia` simplify on `< 768px` and statically reveal when `reduceMotion` is enabled |
| Pinned horizontal project stage + velocity drag & rubber-band edge | `src/components/Projects.tsx` | GSAP ScrollTrigger + Framer Motion (`useMotionValue`, `useSpring`) | Medium | Vertical editorial stack on `< 900px` viewports; static snap without pin/drag when `reduceMotion` is on |
| Shared-element card -> Case Study transition & pull-down dismiss | `src/components/Projects.tsx`, `src/pages/ProjectDetail.tsx`, `src/lib/motion.ts` | View Transitions API (`viewTransitionName`) + Framer Motion (`drag="y"`) | Low | Direct React Router navigation and static back button when `reduceMotion` or unsupported |
| SVG architectural flow & container isolation diagrams | `src/components/ProjectCanvas.tsx`, `src/components/ProjectMiniChallenges.tsx` | SVG + CSS / Framer Motion (`smooth` / `snappy`) | Low | Lazy-loaded interactive probes; hidden under `Simple view` with zero initial bundle cost |
| Timeline role switcher & alternating skill modes (`List` / `Graph` / `Matrix`) | `src/components/Experiences.tsx`, `src/components/Skills.tsx` | Framer Motion (`layoutId="skills-view-pill"`, `AnimatePresence`) + GSAP | Low | Direct panel switch & compact vertical lists under `reduceMotion` |
| Editorial blog reading progress rail & active TOC indicator | `src/pages/BlogPost.tsx`, `src/pages/Blog.tsx` | Framer Motion (`useScroll`, `useSpring`) + IntersectionObserver | Low | Static TOC links and non-animated scale bar under `reduceMotion` |
| Form field focus/validation springs & morphing submit button | `src/components/Contact.tsx` | Framer Motion (`AnimatePresence`, `snappy` spring) | Low | Instant error & status swap under `reduceMotion` |
| Command Palette (`Ctrl+K`) & Global Terminal (`` ` ``) trigger modals | `src/components/CommandPalette.tsx`, `src/components/GlobalTerminal.tsx`, `src/App.tsx` | Framer Motion + `[data-modal-open]` main dim (`opacity`) | Low | Opacity-only fade with zero background scaling |
| Ubuntu dock magnification, genie windows, edge snap & virtual workspaces | `src/ubuntu/components/ubuntu/Dock.tsx`, `src/ubuntu/pages/Index.tsx`, `src/ubuntu/components/ubuntu/TopPanel.tsx` | Framer Motion (`MotionValue` magnification, drag momentum, `UBUNTU_SPRINGS`) | Low–Medium (isolated lazy chunk) | Fixed-size dock icons and static window state transitions under `reduceMotion` |
