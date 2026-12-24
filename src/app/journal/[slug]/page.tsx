import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { JOURNAL_ARTICLES } from "@/lib/clinical-data";

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <Link
        href="/journal"
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-muted hover:text-indigo"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Knowledge Center
      </Link>

      <header className="mt-6 space-y-4 border-b border-hairline pb-8">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink-muted">
          <span className="text-amber">{article.category}</span>
          <span>·</span>
          <span>{article.date}</span>
          <span>·</span>
          <span className="inline-flex items-center gap-1">
            <BookOpen className="h-3.5 w-3.5" />
            {article.readTime}
          </span>
        </div>
        <h1 className="font-serif text-4xl font-medium leading-tight text-ink sm:text-5xl">
          {article.title}
        </h1>
        <p className="text-sm font-medium text-ink-secondary">
          {article.author}
        </p>
      </header>

      <div className="mt-10 space-y-8">
        <p className="text-lg leading-relaxed text-ink-secondary">
          {article.excerpt}
        </p>
        {article.sections.map((sec) => (
          <section key={sec.heading} className="space-y-3">
            <h2 className="font-serif text-3xl font-medium text-ink">
              {sec.heading}
            </h2>
            <p className="text-base leading-relaxed text-ink-secondary">
              {sec.body}
            </p>
          </section>
        ))}
      </div>

      <footer className="mt-12 rounded-2xl border border-hairline bg-surface p-6">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">
          Related Clinical Department
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-ink-secondary">
            Educational demonstration content only—consult an ophthalmologist
            for personal medical advice.
          </p>
          <Link
            href={`/services/${article.relatedServiceSlug}`}
            className="inline-flex items-center gap-2 rounded-full bg-indigo px-5 py-2.5 text-sm font-medium text-ink-inverse hover:bg-indigo-hover"
          >
            <span>Explore Treatment</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </footer>
    </article>
  );
}
