import { AnatomyExplorer } from "@/components/optical/AnatomyExplorer";

export const metadata = {
  title: "Interactive Eye Anatomy",
  description:
    "Explore the sagittal cross-section of the human eye and understand how light focuses from cornea to macula.",
};

export default function AnatomyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">
          Interactive Optical Lab
        </p>
        <h1 className="font-serif text-5xl font-medium text-ink">
          Interactive Eye Anatomy
        </h1>
        <p className="text-base text-ink-secondary">
          Select any numbered ocular structure inside the Optical Chamber to
          inspect its refractive role and associated Aurea Ocular treatments.
        </p>
      </div>

      <AnatomyExplorer />
    </div>
  );
}
