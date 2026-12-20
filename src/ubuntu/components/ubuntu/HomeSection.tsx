import { TerminalMockup } from "./TerminalMockup";
import { UbuntuWindow } from "./UbuntuWindow";
import { MapPin, Briefcase, ArrowRight, Mail, Github, Linkedin } from "lucide-react";
import { terminalLines, personalInfo } from "../data/data";

export const HomeSection = ({ onNavigate }: { onNavigate?: (s: string) => void }) => {
  return (
    <UbuntuWindow title="kappalasaimohith@portfolio: ~" windowId="home" variant="terminal" className="h-full">
      <div className="relative min-h-[520px] overflow-hidden p-5 md:p-8">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-[110px]" />
        <div className="absolute -bottom-32 -left-20 h-64 w-64 rounded-full bg-purple-500/10 blur-[100px]" />

        <div className="relative flex min-h-[360px] flex-col items-center justify-center gap-8 md:flex-row md:gap-12">
          <div className="relative flex-shrink-0">
            <div className="absolute -inset-4 rounded-[2rem] border border-primary/10 bg-primary/5 blur-sm" />
            <div className="relative h-36 w-36 overflow-hidden rounded-[1.75rem] border-2 border-primary/30 bg-card shadow-2xl shadow-primary/10 md:h-44 md:w-44">
              <img src="/images/profile.png" alt={personalInfo.name} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
            </div>
            <div className="absolute -bottom-3 -right-3 flex h-9 w-9 items-center justify-center rounded-full border-4 border-background bg-green-500 text-white">
              <Briefcase className="h-3.5 w-3.5" />
            </div>
          </div>

          <div className="max-w-xl text-center md:text-left">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
              Available for opportunities
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
              {personalInfo.name.split(" ")[0]}
              <span className="block text-primary">{personalInfo.name.split(" ").slice(1).join(" ")}</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              {personalInfo.role} building scalable applications, real-time systems, and AI-powered experiences.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <span className="flex items-center gap-2 rounded-lg border border-border/60 bg-card/50 px-3 py-2 text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                {personalInfo.location}
              </span>
              <span className="flex items-center gap-2 rounded-lg border border-border/60 bg-card/50 px-3 py-2 text-xs text-muted-foreground">
                <Briefcase className="h-3.5 w-3.5 text-primary" />
                {personalInfo.experience}
              </span>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
              <button
                onClick={() => onNavigate?.("projects")}
                className="flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:brightness-110"
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => onNavigate?.("contact")}
                className="flex items-center gap-2 rounded-xl border border-border/70 bg-card/60 px-5 py-3 text-sm font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40"
              >
                <Mail className="h-4 w-4 text-primary" />
                Get in Touch
              </button>
            </div>

            <div className="mt-5 flex justify-center gap-2 md:justify-start">
              <a href="https://github.com/kappalasaimohith" target="_blank" rel="noreferrer" className="rounded-lg border border-border/60 p-2.5 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary" aria-label="GitHub">
                <Github className="h-4 w-4" />
              </a>
              <a href="https://linkedin.com/in/kappalasaimohith" target="_blank" rel="noreferrer" className="rounded-lg border border-border/60 p-2.5 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary" aria-label="LinkedIn">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="relative mt-2">
          <TerminalMockup
            lines={terminalLines}
            title="kappalasaimohith@portfolio: ~"
            onNavigate={onNavigate}
          />
        </div>
      </div>
    </UbuntuWindow>
  );
};