import { Children, isValidElement, useState } from "react";
import type { ComponentProps, ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { Check, Copy, Link2 } from "lucide-react";

const textFromNode = (node: ReactNode): string => {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textFromNode).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return textFromNode(node.props.children);
  }
  return Children.toArray(node).map(textFromNode).join("");
};

const extractLanguage = (node: ReactNode): string => {
  if (isValidElement<{ className?: string }>(node)) {
    const match = /language-([a-z0-9_+-]+)/i.exec(node.props.className ?? "");
    if (match) return match[1].toUpperCase();
  }
  return "CODE";
};

const CodeBlock = ({ children, ...props }: ComponentProps<"pre">) => {
  const [copied, setCopied] = useState(false);
  const code = textFromNode(children).replace(/\n$/, "");
  const lang = extractLanguage(children);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="md-code-wrap">
      <div className="md-code-header">
        <span className="md-code-lang">{lang}</span>
        <button
          type="button"
          className="md-code-copy"
          onClick={handleCopy}
          aria-label={copied ? "Code copied" : "Copy code snippet"}
        >
          {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre className="md-code-pre" {...props}>
        {children}
      </pre>
    </div>
  );
};

const HeadingWithAnchor = ({
  level,
  id,
  children,
}: {
  level: 2 | 3;
  id?: string;
  children?: ReactNode;
}) => {
  const Tag = level === 2 ? "h2" : "h3";
  return (
    <Tag id={id} className={level === 2 ? "md-h2 md-heading-anchor" : "md-h3 md-heading-anchor"}>
      <span>{children}</span>
      {id && (
        <a
          href={`#${id}`}
          className="heading-anchor-link"
          aria-label={`Copy link to section ${textFromNode(children)}`}
        >
          <Link2 size={14} aria-hidden="true" />
        </a>
      )}
    </Tag>
  );
};

const components: Components = {
  pre: CodeBlock,
  h2: ({ id, children }) => (
    <HeadingWithAnchor level={2} id={id}>
      {children}
    </HeadingWithAnchor>
  ),
  h3: ({ id, children }) => (
    <HeadingWithAnchor level={3} id={id}>
      {children}
    </HeadingWithAnchor>
  ),
  blockquote: ({ children }) => <blockquote className="md-blockquote">{children}</blockquote>,
  ul: ({ children }) => <ul className="md-ul">{children}</ul>,
  ol: ({ children }) => <ol className="md-ol">{children}</ol>,
  p: ({ children }) => {
    const raw = textFromNode(children).trim();
    if (/^(#[A-Za-z0-9_]+\s*)+$/.test(raw)) {
      const tags = raw.split(/\s+/);
      return (
        <div className="md-inline-hashtags">
          {tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      );
    }
    return <p className="md-p">{children}</p>;
  },
  a: ({ href, children, ...props }) => (
    <a
      href={href}
      {...props}
      className="md-link"
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noreferrer" : undefined}
    >
      {children}
    </a>
  ),
  table: ({ children, ...props }) => (
    <div className="md-table-wrap">
      <table {...props}>{children}</table>
    </div>
  ),
  code: ({ className, children, ...props }) => {
    const isBlock = Boolean(className?.includes("language-") || className?.includes("hljs"));
    return (
      <code className={isBlock ? className : "inline-code"} {...props}>
        {children}
      </code>
    );
  },
};

interface MarkdownRendererProps {
  content: string;
}

const MarkdownRenderer = ({ content }: MarkdownRendererProps) => (
  <div className="md-prose">
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeSlug, rehypeHighlight]}
      components={components}
    >
      {content}
    </ReactMarkdown>
  </div>
);

export default MarkdownRenderer;
