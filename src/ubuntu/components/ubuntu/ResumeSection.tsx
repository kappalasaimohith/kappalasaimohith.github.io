import { useContext } from "react";
import { UbuntuWindow } from "./UbuntuWindow";
import { ExternalLink } from "lucide-react";
import { WindowDragContext } from "@/contexts/window";

interface ResumeSectionProps {
  onNavigate?: (s: string) => void;
  resumeUrl?: string;
}

export const ResumeSection = ({
  onNavigate,
  resumeUrl = "/Sai_Mohith_Kappala_Resume.pdf",
}: ResumeSectionProps) => {
  const dragControls = useContext(WindowDragContext);

  return (
    <div className="h-full flex flex-col gap-2 md:gap-4 p-2 md:p-0 bg-background rounded-lg ">
      <div
        onPointerDown={(event) => dragControls?.start(event)}
        style={{ touchAction: "none" }}
        className="flex items-center justify-between gap-2 md:gap-4 select-none cursor-grab active:cursor-grabbing"
      >
        <h2 className="text-xl md:text-2xl font-bold text-foreground p-2">
          Resume
        </h2>
        <a
          href={resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          onPointerDown={(event) => event.stopPropagation()}
          className="flex items-center justify-center gap-2 px-3 md:px-4 py-2 rounded-lg bg-muted text-foreground font-medium hover:bg-muted/80 transition-all text-xs md:text-sm cursor-pointer"
        >
          <ExternalLink className="w-3 md:w-4 h-3 md:h-4" />
          Open
        </a>
      </div>

      <UbuntuWindow
        title="Sai_Mohith_Kappala_Resume.pdf"
        windowId="resume"
        className="flex-1 min-h-0"
      >
        <div className="h-full w-full min-h-[300px] md:min-h-[500px]">
          {resumeUrl && resumeUrl !== "#" ? (
            <iframe
              src={`${resumeUrl}#toolbar=1&navpanes=0`}
              className="w-full h-full min-h-[300px] md:min-h-[500px] rounded-lg border border-border"
              title="Resume PDF"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              <div className="text-center space-y-2">
                <p className="text-lg font-medium">Unable to load resume</p>
              </div>
            </div>
          )}
        </div>
      </UbuntuWindow>
    </div>
  );
};