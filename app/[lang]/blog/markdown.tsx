import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// GitHub-flavored Markdown (tables, task lists, strikethrough, footnotes). Raw HTML is not rendered.
export default function Markdown({ children }: { children: string }) {
  return (
    <div className="max-w-prose space-y-5 text-lg text-foreground/90 [&_li>p]:my-0">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: (p) => <h2 className="mt-12 text-3xl md:text-4xl" {...p} />,
          h2: (p) => <h2 className="mt-12 text-2xl md:text-3xl" {...p} />,
          h3: (p) => <h3 className="mt-8 text-xl md:text-2xl" {...p} />,
          a: ({ href = "", children }) =>
            href.startsWith("/") || href.startsWith("#") ? (
              <a href={href} className="text-accent-ink underline underline-offset-4">{children}</a>
            ) : (
              <a href={href} target="_blank" rel="noopener noreferrer" className="text-accent-ink underline underline-offset-4">
                {children}
                <span className="sr-only"> (se abre en otra pestaña / opens in a new tab)</span>
              </a>
            ),
          ul: (p) => <ul className="list-disc space-y-1 pl-6 [&.contains-task-list]:list-none [&.contains-task-list]:pl-0" {...p} />,
          ol: (p) => <ol className="list-decimal space-y-1 pl-6" {...p} />,
          blockquote: (p) => <blockquote className="border-l-4 border-accent pl-5 italic text-foreground/70" {...p} />,
          hr: () => <hr className="border-foreground/15" />,
          // eslint-disable-next-line @next/next/no-img-element -- user-supplied URLs of unknown size
          img: ({ src, alt }) => <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} loading="lazy" className="w-full rounded-2xl" />,
          pre: (p) => <pre className="overflow-x-auto rounded-2xl bg-card p-5 text-sm" {...p} />,
          code: (p) => <code className="rounded bg-card px-1.5 py-0.5 font-mono text-[0.9em] [pre_&]:bg-transparent [pre_&]:p-0" {...p} />,
          table: (p) => (
            <div className="max-w-full overflow-x-auto">
              <table className="w-full border-collapse text-left text-base" {...p} />
            </div>
          ),
          th: (p) => <th className="border-b-2 border-foreground/30 px-3 py-2 font-sans font-medium" {...p} />,
          td: (p) => <td className="border-b border-foreground/15 px-3 py-2" {...p} />,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
