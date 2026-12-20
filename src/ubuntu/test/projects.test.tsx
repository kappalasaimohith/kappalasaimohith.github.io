import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectsSection } from "@/components/ubuntu/ProjectsSection";

describe("ProjectsSection", () => {
  it("wraps code snippets instead of allowing horizontal scrolling", () => {
    const { container } = render(<ProjectsSection />);

    fireEvent.click(screen.getAllByTitle("View code")[0]);

    const codeBlock = screen.getByText(/const handleVisitorCheck/).closest("pre");
    expect(codeBlock).toHaveClass("overflow-x-hidden", "whitespace-pre-wrap", "break-words");
    expect(codeBlock).toHaveClass("overflow-y-auto");
    expect(container.querySelector(".touch-pan-y")).not.toBeNull();
  });
});
