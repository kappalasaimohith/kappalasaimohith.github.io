export interface BlogPostMeta {
  title: string;
  slug: string;
  date: string;
  category: string;
  tags: string[];
  summary: string;
  featured: boolean;
  coverPattern: "matrix" | "lattice" | "waves" | "orbit";
  projectRef?: string;
}

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export type MarkdownBlock =
  | { type: "h2" | "h3"; id: string; text: string }
  | { type: "paragraph"; text: string }
  | { type: "blockquote"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "code"; language: string; code: string };

export interface BlogPost extends BlogPostMeta {
  rawBody: string;
  readingMinutes: number;
  wordCount: number;
  toc: TocItem[];
  blocks: MarkdownBlock[];
}

const rawModules = import.meta.glob<string>("../content/blog/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function parseFrontmatter(raw: string): { meta: Record<string, unknown>; body: string } {
  const normalized = raw.replace(/\r\n/g, "\n").trim();
  if (!normalized.startsWith("---\n")) {
    return { meta: {}, body: normalized };
  }

  const endIdx = normalized.indexOf("\n---\n", 4);
  if (endIdx === -1) {
    return { meta: {}, body: normalized };
  }

  const yamlBlock = normalized.slice(4, endIdx);
  const body = normalized.slice(endIdx + 5).trim();

  const meta: Record<string, unknown> = {};
  let currentArrayKey: string | null = null;

  for (const line of yamlBlock.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    if (trimmed.startsWith("- ") && currentArrayKey) {
      const arr = (meta[currentArrayKey] as string[]) ?? [];
      arr.push(trimmed.slice(2).trim().replace(/^["']|["']$/g, ""));
      meta[currentArrayKey] = arr;
      continue;
    }

    currentArrayKey = null;
    const colonIdx = trimmed.indexOf(":");
    if (colonIdx === -1) continue;

    const key = trimmed.slice(0, colonIdx).trim();
    const rawVal = trimmed.slice(colonIdx + 1).trim();

    if (!rawVal) {
      meta[key] = [];
      currentArrayKey = key;
    } else if (rawVal === "true" || rawVal === "false") {
      meta[key] = rawVal === "true";
    } else {
      meta[key] = rawVal.replace(/^["']|["']$/g, "");
    }
  }

  return { meta, body };
}

function parseMarkdown(body: string): { blocks: MarkdownBlock[]; toc: TocItem[] } {
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  const blocks: MarkdownBlock[] = [];
  const toc: TocItem[] = [];

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith("```")) {
      const language = trimmed.slice(3).trim() || "text";
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // consume closing ```
      blocks.push({ type: "code", language, code: codeLines.join("\n") });
      continue;
    }

    // Headings
    if (trimmed.startsWith("## ")) {
      const text = trimmed.slice(3).trim();
      const id = slugifyHeading(text);
      blocks.push({ type: "h2", id, text });
      toc.push({ id, text, level: 2 });
      i++;
      continue;
    }

    if (trimmed.startsWith("### ")) {
      const text = trimmed.slice(4).trim();
      const id = slugifyHeading(text);
      blocks.push({ type: "h3", id, text });
      toc.push({ id, text, level: 3 });
      i++;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith("> ")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quoteLines.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push({ type: "blockquote", text: quoteLines.join(" ") });
      continue;
    }

    // Unordered or Ordered list
    if (trimmed.startsWith("- ") || /^\d+\.\s/.test(trimmed)) {
      const ordered = /^\d+\.\s/.test(trimmed);
      const items: string[] = [];
      while (i < lines.length) {
        const current = lines[i].trim();
        if (ordered && /^\d+\.\s/.test(current)) {
          items.push(current.replace(/^\d+\.\s/, ""));
          i++;
        } else if (!ordered && current.startsWith("- ")) {
          items.push(current.slice(2));
          i++;
        } else {
          break;
        }
      }
      blocks.push({ type: "list", ordered, items });
      continue;
    }

    // Paragraph
    const paraLines: string[] = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      if (
        !cur ||
        cur.startsWith("```") ||
        cur.startsWith("## ") ||
        cur.startsWith("### ") ||
        cur.startsWith("> ") ||
        cur.startsWith("- ") ||
        /^\d+\.\s/.test(cur)
      ) {
        break;
      }
      paraLines.push(cur);
      i++;
    }
    if (paraLines.length) {
      blocks.push({ type: "paragraph", text: paraLines.join(" ") });
    }
  }

  return { blocks, toc };
}

function parsePostDate(dateStr: string): Date {
  const ddmmyyyy = dateStr.match(/^(\d{2})-(\d{2})-(\d{4})$/);
  if (ddmmyyyy) {
    const [, day, month, year] = ddmmyyyy;
    return new Date(Number(year), Number(month) - 1, Number(day));
  }
  return new Date(dateStr);
}

export const allBlogPosts: BlogPost[] = Object.values(rawModules)
  .map((raw) => {
    const { meta, body } = parseFrontmatter(raw);
    const { blocks, toc } = parseMarkdown(body);
    const words = body.split(/\s+/).filter(Boolean).length;
    const readingMinutes = Math.max(1, Math.round(words / 185));

    return {
      title: String(meta.title ?? "Untitled Note"),
      slug: String(meta.slug ?? "untitled"),
      date: String(meta.date ?? "2026-01-01"),
      category: String(meta.category ?? "Engineering"),
      tags: Array.isArray(meta.tags) ? (meta.tags as string[]) : [],
      summary: String(meta.summary ?? ""),
      featured: Boolean(meta.featured),
      coverPattern: (meta.coverPattern as BlogPostMeta["coverPattern"]) ?? "matrix",
      projectRef: meta.projectRef ? String(meta.projectRef) : undefined,
      rawBody: body,
      readingMinutes,
      wordCount: words,
      toc,
      blocks,
    };
  })
  .sort((a, b) => parsePostDate(b.date).getTime() - parsePostDate(a.date).getTime());

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return allBlogPosts.find((post) => post.slug === slug);
}

export function formatPostDate(dateStr: string): string {
  const date = parsePostDate(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  }).format(date);
}
