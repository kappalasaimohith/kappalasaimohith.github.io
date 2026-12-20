import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  FileText,
  Search,
  Tag,
  X,
} from "lucide-react";
import { UbuntuWindow } from "./UbuntuWindow";
import {
  blogPosts as posts,
  type BlogContentBlock,
  type BlogPostData,
} from "../data/data";

export const BlogSection = ({ onNavigate }: { onNavigate?: (s: string) => void }) => {
  const [search, setSearch] = useState("");
  const [selectedPost, setSelectedPost] = useState<BlogPostData | null>(null);

  const filteredPosts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return posts;
    return posts.filter((post) =>
      [post.title, post.excerpt, ...post.tags].join(" ").toLowerCase().includes(query)
    );
  }, [search]);

  return (
    <UbuntuWindow title="Blog — Posts" windowId="blog" className="h-full">
      <div className="relative space-y-6 overflow-x-hidden touch-pan-y animate-fade-up">
        <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-primary/10 blur-[90px] pointer-events-none" />

        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
              <BookOpen className="h-3 w-3" />
              Notes & Articles
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              Blog<span className="text-primary">.</span>
            </h2>
            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              Tutorials, experiments, and lessons learned from building software.
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search articles..."
              className="w-full rounded-xl border border-border/70 bg-background/60 py-2.5 pl-9 pr-3 text-xs outline-none transition-all focus:border-primary/60 focus:ring-2 focus:ring-primary/10"
            />
          </div>
        </div>

        {selectedPost && (
          <section className="overflow-hidden rounded-2xl border border-border/60 bg-[#100d16] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3">
              <div className="flex items-center gap-2 text-xs text-white/60">
                <FileText className="h-4 w-4 text-primary" />
                <span className="font-mono">{selectedPost.slug}.md</span>
              </div>
              <button
                onClick={() => setSelectedPost(null)}
                className="rounded-md p-1 text-white/40 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close article preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-5 md:p-6">
              <h3 className="text-xl font-bold text-foreground">{selectedPost.title}</h3>
              <p className="mt-2 text-[10px] text-muted-foreground">
                {selectedPost.date && `${selectedPost.date} · `}
                {selectedPost.readTime} read
              </p>
              <div className="mt-4 max-w-2xl space-y-4 text-sm leading-relaxed text-muted-foreground">
                {(selectedPost.content ?? [selectedPost.excerpt]).map((block, index) => (
                  typeof block === "string" ? (
                    <p key={index}>{block}</p>
                  ) : (
                    <div key={index}>
                      <p className="mb-2 text-xs font-medium text-foreground/80">{block.label}</p>
                      <pre className="overflow-x-hidden whitespace-pre-wrap break-words rounded-lg border border-white/10 bg-black/30 p-4 text-xs leading-relaxed text-emerald-200">
                        <code>{block.code}</code>
                      </pre>
                    </div>
                  )
                ))}
              </div>
              <div className="mt-5 border-t border-white/10 pt-4 font-mono text-xs text-primary/80">
                <span className="text-white/40">$ </span>article preview
              </div>
            </div>
          </section>
        )}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredPosts.map((post, i) => (
            <article
              key={post.slug}
              className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-card hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="relative flex h-full flex-col">
                <div className="mb-4 flex items-start justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/5 bg-primary/10 text-primary">
                    <FileText className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[9px] text-muted-foreground/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center gap-1 rounded-md border border-primary/10 bg-primary/10 px-2 py-1 text-[9px] font-medium text-primary"
                    >
                      <Tag className="h-2.5 w-2.5" /> {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-border/40 pt-4">
                  <div className="flex items-center gap-3 text-[9px] text-muted-foreground">
                    {post.date && (
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {post.date}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {post.readTime}
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedPost(selectedPost?.slug === post.slug ? null : post)}
                    className="flex items-center gap-1 text-[10px] font-medium text-primary transition-all hover:gap-2"
                  >
                    Read more <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-border py-12 text-center">
            <Search className="mb-3 h-6 w-6 text-muted-foreground" />
            <p className="text-sm font-medium text-foreground">No articles found</p>
            <button onClick={() => setSearch("")} className="mt-3 text-xs text-primary hover:underline">
              Clear search
            </button>
          </div>
        )}
      </div>
    </UbuntuWindow>
  );
};
