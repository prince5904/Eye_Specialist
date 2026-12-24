import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PATIENT_STORIES } from "@/lib/clinical-data";

export const metadata = {
  title: "Patient Stories",
  description:
    "Demonstration patient experience stories across refractive, cataract, glaucoma, and dry eye care.",
};

export default function PatientStoriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12 max-w-3xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">
          Patient Experience · Demonstration Stories
        </p>
        <h1 className="font-serif text-5xl font-medium text-ink">
          Patient Stories &amp; Outcomes
        </h1>
        <p className="text-base text-ink-secondary">
          Sample patient narratives illustrating the Aurea Ocular experience.
          Clearly labeled as demonstration content for architectural review.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {PATIENT_STORIES.map((story) => (
          <figure
            key={story.id}
            className="flex flex-col justify-between rounded-2xl border border-hairline bg-surface p-8"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  {story.procedure}
                </span>
                <span className="rounded-full bg-teal-soft px-3 py-0.5 font-mono text-[11px] font-semibold text-teal">
                  {story.outcome}
                </span>
              </div>
              <blockquote className="font-serif text-2xl leading-relaxed text-ink">
                &ldquo;{story.quote}&rdquo;
              </blockquote>
            </div>
            <figcaption className="mt-6 flex items-center justify-between border-t border-hairline pt-4 text-xs text-ink-secondary">
              <span className="font-semibold">
                {story.name}, Age {story.age}
              </span>
              <Link
                href="/services"
                className="inline-flex items-center gap-1 font-semibold text-indigo hover:underline"
              >
                Explore Care <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
