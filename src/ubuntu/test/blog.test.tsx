import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useDragControls, type DragControls } from "framer-motion";
import { BlogSection } from "@/components/ubuntu/BlogSection";
import { blogPosts } from "@/components/data/data";
import { WindowDragContext } from "@/contexts/window";

describe("BlogSection", () => {
  it("provides complete article content for every blog post", () => {
    expect(
      blogPosts.every(
        ({ content }) =>
          content !== undefined &&
          content.length >= 3 &&
          content.every((block) =>
            typeof block === "string"
              ? block.trim().length > 0
              : block.label.trim().length > 0 && block.code.trim().length > 0
          )
      )
    ).toBe(true);
  });

  it("shows the full Amazon interview story when its post is opened", () => {
    render(<BlogSection />);

    fireEvent.click(screen.getAllByRole("button", { name: /read more/i })[0]);

    expect(
      screen.getByText(/designing a data structure that supports O\(1\) lookups/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/I got close, but ran out of time before I could finish the implementation/i)
    ).toBeInTheDocument();
    expect(screen.getByText("April–May · 2 min read")).toBeInTheDocument();
  });

  it("shows resume-based project and internship posts without invented dates", () => {
    render(<BlogSection />);

    const postTitle = screen.getByRole("heading", {
      name: "A Practical Lead-Scoring Pipeline with Apify and DeepSeek",
    });
    const postCard = postTitle.closest("article");

    if (!postCard) {
      throw new Error("Lead-scoring post card was not rendered");
    }
    fireEvent.click(within(postCard).getByRole("button", { name: /read more/i }));

    expect(
      screen.getByText(/automating lead data extraction and an AI-driven lead-scoring system/i)
    ).toBeInTheDocument();
    expect(screen.getByText("2 min read")).toBeInTheDocument();
    expect(screen.queryByText("Undated")).not.toBeInTheDocument();
  });

  it("allows dragging the blog window from its header", () => {
    let dragControls!: DragControls;
    const BlogWithDragControls = () => {
      dragControls = useDragControls();
      return (
        <WindowDragContext.Provider value={dragControls}>
          <BlogSection />
        </WindowDragContext.Provider>
      );
    };

    render(<BlogWithDragControls />);
    const startDrag = vi.spyOn(dragControls, "start");

    fireEvent.pointerDown(screen.getByText("Blog — Posts"));

    expect(startDrag).toHaveBeenCalled();
  });

  it("shows copyable setup commands in the Neovim and Docker articles", () => {
    render(<BlogSection />);

    const openPost = (title: string) => {
      const postTitle = screen.getByRole("heading", { name: title });
      const postCard = postTitle.closest("article");
      if (!postCard) throw new Error(`${title} card was not rendered`);
      fireEvent.click(within(postCard).getByRole("button", { name: /read more/i }));
    };

    openPost("Neovim on Ubuntu: A Minimal Setup");
    expect(screen.getByText(/sudo apt install -y neovim git/)).toBeInTheDocument();
    expect(screen.getByText(/vim\.keymap\.set\("n", "<leader>w"/)).toBeInTheDocument();
    expect(screen.getByText(/sudo apt install -y neovim git/).closest("pre")).toHaveClass(
      "overflow-x-hidden",
      "whitespace-pre-wrap"
    );

    fireEvent.click(screen.getByRole("button", { name: "Close article preview" }));
    openPost("Docker and Compose on Ubuntu: Setup and First Service");
    expect(screen.getByText(/docker-compose-plugin/)).toBeInTheDocument();
    expect(screen.getByText(/sudo docker compose up -d/)).toBeInTheDocument();
  });
});
