import type { ToolSeoContent } from "@/lib/tool-seo-content";

/**
 * Rich indexable content under every tool: keyword H2, intro copy,
 * how-to steps, use cases and visible FAQs (mirrored in FAQPage schema
 * by the page). This is what lets a tool page rank for the phrases
 * people actually search, e.g. "age calculator" or "jpg to pdf".
 */
export default function ToolSeoSection({
  content,
  toolTitle,
}: {
  content: ToolSeoContent;
  toolTitle: string;
}) {
  return (
    <section className="mt-16 max-w-3xl">
      <h2 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight">
        {content.heading}
      </h2>
      {content.intro.map((p, i) => (
        <p key={i} className="text-zinc-600 dark:text-zinc-400 mt-4 leading-relaxed">
          {p}
        </p>
      ))}

      <h3 className="font-display text-xl font-bold mt-10 mb-4">
        How to use the {toolTitle}
      </h3>
      <ol className="space-y-3">
        {content.howTo.map((step, i) => (
          <li key={i} className="flex gap-3 text-zinc-600 dark:text-zinc-400 leading-relaxed">
            <span className="flex-none w-6 h-6 rounded-full bg-black/5 dark:bg-white/10 text-sm font-semibold flex items-center justify-center text-zinc-900 dark:text-zinc-100">
              {i + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>

      <h3 className="font-display text-xl font-bold mt-10 mb-4">
        What people use it for
      </h3>
      <ul className="space-y-2">
        {content.useCases.map((u, i) => (
          <li key={i} className="flex gap-3 text-zinc-600 dark:text-zinc-400 leading-relaxed">
            <span aria-hidden className="text-emerald-500 font-bold">✓</span>
            <span>{u}</span>
          </li>
        ))}
      </ul>

      <h3 className="font-display text-xl font-bold mt-10 mb-4">
        Frequently asked questions
      </h3>
      <div className="space-y-5">
        {content.faqs.map((f, i) => (
          <div key={i}>
            <h4 className="font-semibold">{f.question}</h4>
            <p className="text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">{f.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
