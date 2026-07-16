"use client";

// Simple Markdown renderer without external dependencies
// Handles: headings, bold, italic, links, lists, code, horizontal rules

interface MarkdownProps {
  content: string;
  className?: string;
}

function parseMarkdown(md: string): string {
  return md
    // Code blocks
    .replace(/```[\w]*\n([\s\S]*?)```/g, "<pre><code>$1</code></pre>")
    // Inline code
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    // H2
    .replace(/^## (.+)$/gm, "<h2>$1</h2>")
    // H3
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    // H4
    .replace(/^#### (.+)$/gm, "<h4>$1</h4>")
    // Bold
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    // Italic
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    // Links
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    // Unordered list items
    .replace(/^- (.+)$/gm, "<li>$1</li>")
    // Wrap consecutive <li> in <ul>
    .replace(/(<li>.*<\/li>\n?)+/g, (match) => `<ul>${match}</ul>`)
    // Horizontal rule
    .replace(/^---$/gm, "<hr />")
    // Paragraphs: blank line separated blocks that are not headings/lists/pre
    .replace(/^(?!<[huplHUPL]|<hr|<pre)(.+)$/gm, (line) =>
      line.trim() ? `<p>${line}</p>` : ""
    )
    // Clean up excess blank lines
    .replace(/\n{3,}/g, "\n\n");
}

export default function MarkdownRenderer({ content, className = "" }: MarkdownProps) {
  const html = parseMarkdown(content);

  return (
    <div
      className={`
        prose prose-slate dark:prose-invert max-w-none
        prose-headings:font-display prose-headings:font-bold
        prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4
        prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-3
        prose-p:text-surface-700 dark:prose-p:text-surface-300 prose-p:leading-relaxed
        prose-a:text-brand-600 dark:prose-a:text-brand-400 prose-a:no-underline hover:prose-a:underline
        prose-strong:text-surface-900 dark:prose-strong:text-white
        prose-code:bg-surface-100 dark:prose-code:bg-surface-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-brand-600 dark:prose-code:text-brand-300 prose-code:before:content-none prose-code:after:content-none
        prose-pre:bg-surface-900 dark:prose-pre:bg-surface-950 prose-pre:rounded-xl
        prose-li:text-surface-700 dark:prose-li:text-surface-300
        prose-ul:my-4
        prose-hr:border-surface-200 dark:prose-hr:border-surface-700
        ${className}
      `}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
