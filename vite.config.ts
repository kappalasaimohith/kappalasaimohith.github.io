import { defineConfig } from "vite";
import type { Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "path";

const siteOrigin = "https://kappalasaimohith.vercel.app";

async function generateFeedAssets() {
  const postsDir = path.resolve(process.cwd(), "src/content/blog");
    const [existingSitemap, articleFiles] = await Promise.all([
      readFile(path.resolve(process.cwd(), "public/sitemap.xml"), "utf8"),
      readdir(postsDir),
    ]);
    const existingUrls = Array.from(existingSitemap.matchAll(/<loc>(.*?)<\/loc>/g), ([, url]) => url)
      .filter((url) => !url.startsWith(`${siteOrigin}/blog`));
    const mdFiles = articleFiles.filter((file) => file.endsWith(".md")).sort();
    const articleUrls = mdFiles.map((file) => `${siteOrigin}/blog/${file.slice(0, -3)}`);
    const urls = [...new Set([...existingUrls, `${siteOrigin}/blog`, ...articleUrls])];
    const entries = urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n");
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;

    // Build RSS feed from active blog markdown frontmatter
    const rssItems = (
      await Promise.all(
        mdFiles.map(async (file) => {
          const raw = await readFile(path.join(postsDir, file), "utf8");
          const match = /^---\s*\r?\n([\s\S]*?)\r?\n---/.exec(raw);
          const fm = match?.[1] ?? "";
          const getField = (key: string) => {
            const line = fm.split(/\r?\n/).find((l) => l.startsWith(`${key}:`));
            return line ? line.slice(key.length + 1).trim().replace(/^["']|["']$/g, "") : "";
          };
          const slug = getField("slug") || file.slice(0, -3);
          const title = getField("title") || slug;
          const summary = getField("summary") || "";
          const dateStr = getField("date") || "2026-01-01";
          const pubDate = new Date(dateStr);
          const safeXml = (s: string) =>
            s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
          return {
            ts: Number.isNaN(pubDate.getTime()) ? 0 : pubDate.getTime(),
            xml: `    <item>\n      <title>${safeXml(title)}</title>\n      <link>${siteOrigin}/blog/${slug}</link>\n      <guid>${siteOrigin}/blog/${slug}</guid>\n      <description>${safeXml(summary)}</description>\n      <pubDate>${Number.isNaN(pubDate.getTime()) ? new Date().toUTCString() : pubDate.toUTCString()}</pubDate>\n    </item>`,
          };
        }),
      )
    )
      .sort((a, b) => b.ts - a.ts)
      .map((item) => item.xml)
      .join("\n");

    const rss = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n  <channel>\n    <title>Sai Mohith Kappala — Engineering Journal</title>\n    <link>${siteOrigin}/blog</link>\n    <description>Architecture notes, interview learnings, and full-stack engineering reflections.</description>\n    <language>en-us</language>\n${rssItems}\n  </channel>\n</rss>\n`;

  return { sitemap, rss };
}

const blogSitemapPlugin = (): Plugin => ({
  name: "blog-sitemap",
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      if (req.url === "/rss.xml" || req.url === "/sitemap.xml") {
        try {
          const { sitemap, rss } = await generateFeedAssets();
          const isRss = req.url === "/rss.xml";
          res.statusCode = 200;
          res.setHeader(
            "Content-Type",
            isRss ? "application/rss+xml; charset=utf-8" : "application/xml; charset=utf-8",
          );
          res.end(isRss ? rss : sitemap);
          return;
        } catch {
          next();
          return;
        }
      }
      next();
    });
  },
  async closeBundle() {
    const { sitemap, rss } = await generateFeedAssets();
    await Promise.all([
      writeFile(path.resolve(process.cwd(), "dist/sitemap.xml"), sitemap, "utf8"),
      writeFile(path.resolve(process.cwd(), "dist/rss.xml"), rss, "utf8"),
    ]);
  },
});

// https://vitejs.dev/config/
export default defineConfig(() => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), blogSitemapPlugin()],
  resolve: {
    alias: [
      { find: "@ubuntu", replacement: path.resolve(__dirname, "./src/ubuntu") },
      {
        find: /^@\/(.*)/,
        replacement: "$1",
        customResolver(source, importer) {
          const isUbuntuImporter =
            Boolean(importer) && importer.replace(/\\/g, "/").includes("/src/ubuntu/");
          const baseDir = isUbuntuImporter
            ? path.resolve(__dirname, "./src/ubuntu")
            : path.resolve(__dirname, "./src");
          return this.resolve(path.resolve(baseDir, source), importer, { skipSelf: true });
        },
      },
    ],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          motion: ["framer-motion", "gsap", "lenis"],
          vendor: ["react", "react-dom", "react-router-dom"],
        },
      },
    },
  },
  base: "/",
}));
