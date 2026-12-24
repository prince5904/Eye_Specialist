import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { JOURNAL_ARTICLES } from "@/lib/clinical-data";

export const metadata = {
  title: "Eye Health Knowledge Center",
  description:
    "Educational ophthalmology articles formatted for astigmatism-safe reading.",
};

export default function JournalPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl space-y-4">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">
          Eye Health Knowledge Center · Demonstration Editorial
        </p>
        <h1 className="font-serif text-5xl font-medium text-ink">
          The Aurea Clinical Journal
        </h1>
        <p className="text-base leading-relaxed text-ink-secondary">
          Clear, jargon-free educational articles formatted on warm alabaster
          surfaces for effortless, low-glare reading.
        </p>
      </div>

      <div className="mt-12 divide-y divide-hairline border-y border-hairline">
        {JOURNAL_ARTICLES.map((article) => (
          <article
            key={article.slug}
            className="grid grid-cols-1 gap-4 py-9 lg:grid-cols-12 lg:items-center"
          >
            <div className="font-mono text-xs text-ink-muted lg:col-span-3">
              <span className="text-amber">{article.category}</span> ·{" "}
              {article.date}
              <p className="mt-1 inline-flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5" />
                {article.readTime}
              </p>
            </div>
            <div className="space-y-2 lg:col-span-7">
              <h2 className="font-serif text-3xl font-medium text-ink">
                <Link
                  href={`/journal/${article.slug}`}
                  className="hover:text-indigo"
                >
                  {article.title}
                </Link>
              </h2>
              <p className="text-sm leading-relaxed text-ink-secondary">
                {article.excerpt}
              </p>
              <p className="text-xs font-medium text-ink-muted">
                {article.author}
              </p>
            </div>
            <div className="lg:col-span-2 lg:text-right">
              <Link
                href={`/journal/${article.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo hover:underline"
              >
                <span>Read Article</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
