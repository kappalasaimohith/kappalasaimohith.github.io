import { useEffect } from "react";

export const SITE_ORIGIN = "https://kappalasaimohith.vercel.app";
export const AUTHOR_NAME = "Sai Mohith Kappala";

interface SeoOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  published?: string;
  updated?: string;
}

export function usePageSeo({
  title,
  description,
  path,
  image = "/logo.png",
  type = "website",
  published,
  updated,
}: SeoOptions) {
  useEffect(() => {
    const previousTitle = document.title;
    const originalMeta = new Map<string, { element: HTMLMetaElement | null; content: string | null }>();
    const originalCanonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const canonicalHref = originalCanonical?.getAttribute("href") ?? null;

    const setMeta = (selector: string, key: "name" | "property", value: string) => {
      if (!originalMeta.has(selector)) {
        const element = document.querySelector<HTMLMetaElement>(selector);
        originalMeta.set(selector, { element, content: element?.getAttribute("content") ?? null });
      }
      let element = document.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(
          key,
          selector.slice(selector.indexOf('"') + 1, selector.lastIndexOf('"')),
        );
        document.head.appendChild(element);
      }
      element.setAttribute("content", value);
    };

    const canonical = `${SITE_ORIGIN}${path}`;
    const absoluteImage = image.startsWith("http") ? image : `${SITE_ORIGIN}${image}`;

    document.title = title;
    setMeta('meta[name="description"]', "name", description);
    setMeta('meta[property="og:title"]', "property", title);
    setMeta('meta[property="og:description"]', "property", description);
    setMeta('meta[property="og:type"]', "property", type);
    setMeta('meta[property="og:url"]', "property", canonical);
    setMeta('meta[property="og:image"]', "property", absoluteImage);
    setMeta('meta[name="twitter:card"]', "name", "summary_large_image");
    setMeta('meta[name="twitter:title"]', "name", title);
    setMeta('meta[name="twitter:description"]', "name", description);
    setMeta('meta[name="twitter:image"]', "name", absoluteImage);

    if (published) setMeta('meta[property="article:published_time"]', "property", published);
    if (updated) setMeta('meta[property="article:modified_time"]', "property", updated);

    const canonicalElement = originalCanonical ?? document.createElement("link");
    canonicalElement.rel = "canonical";
    canonicalElement.href = canonical;
    if (!originalCanonical) document.head.appendChild(canonicalElement);

    return () => {
      document.title = previousTitle;
      originalMeta.forEach(({ element, content }, selector) => {
        const current = document.querySelector<HTMLMetaElement>(selector);
        if (element && content !== null) element.setAttribute("content", content);
        else current?.remove();
      });
      if (originalCanonical && canonicalHref !== null) originalCanonical.href = canonicalHref;
      else canonicalElement.remove();
    };
  }, [description, image, path, published, title, type, updated]);
}
