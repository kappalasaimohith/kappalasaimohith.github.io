import { UbuntuWindow } from "./UbuntuWindow";
import { Award, Briefcase, GraduationCap, User, MapPin, Sparkles } from "lucide-react";
import { timeline as defaultTimeline, personalInfo } from "../data/data";
export interface ExperienceItem {
  year: string;
  icon: typeof Award | typeof Briefcase | typeof GraduationCap;
  title: string;
  desc: string;
  points?: string[];
}

interface AboutSectionProps {
  onNavigate?: (s: string) => void;
  timeline?: ExperienceItem[];
}

export const AboutSection = ({ onNavigate, timeline = defaultTimeline }: AboutSectionProps) => {
  return (
    <div className="animate-fade-up h-full space-y-4 overflow-y-auto scrollbar-hide">
      <UbuntuWindow title="About Me — Profile" windowId="about">
        <div className="relative">
          <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-primary/10 blur-[80px]" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-start">
            <div className="flex-shrink-0">
              <div className="relative h-32 w-32 overflow-hidden rounded-2xl border-2 border-primary/25 bg-card shadow-xl md:h-36 md:w-36">
                <img src="/images/profile.png" alt={personalInfo.name} className="h-full w-full object-cover" />
              </div>
              <div className="mt-3 flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground">
                <MapPin className="h-3 w-3 text-primary" />
                {personalInfo.location}
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
                <Sparkles className="h-3 w-3" />
                About Me
              </div>
              <h2 className="text-2xl font-bold text-foreground">{personalInfo.name}</h2>
              <p className="mt-1 text-sm font-medium text-primary">{personalInfo.role}</p>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                {personalInfo.bio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {personalInfo.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-primary/10 bg-primary/10 px-3 py-1.5 text-[10px] font-medium text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </UbuntuWindow>

      <UbuntuWindow title="Experience — Timeline" windowId="experience">
        <div>
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Career Path</p>
              <h2 className="mt-1 text-xl font-bold text-foreground">Experience & Education</h2>
            </div>
            <span className="rounded-lg border border-border/60 bg-card/50 px-3 py-1.5 font-mono text-[10px] text-muted-foreground">
              {timeline.length} entries
            </span>
          </div>

          <div className="relative space-y-3">
            <div className="absolute bottom-5 left-[21px] top-5 w-px bg-border/60" />
            {timeline.map((item, i) => (
              <div key={`${item.title}-${i}`} className="relative flex gap-4 rounded-xl border border-transparent p-2 transition-colors hover:border-border/50 hover:bg-card/40">
                <div className="z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-primary/15">
                  <item.icon className="h-4 w-4 text-primary" />
                </div>
                <div className="min-w-0 flex-1 pb-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                    <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                    <span className="shrink-0 rounded-md bg-muted/60 px-2 py-1 font-mono text-[9px] text-muted-foreground">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
                  {item.points && (
                    <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                      {item.points.map((point, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </UbuntuWindow>
    </div>
  );
};