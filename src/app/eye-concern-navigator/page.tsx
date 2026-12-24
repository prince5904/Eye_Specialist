import { EyeConcernNavigatorClient } from "@/components/optical/EyeConcernNavigatorClient";

export const metadata = {
  title: "Eye Concern Navigator",
  description:
    "Match your visual symptoms to educational ophthalmology pathways with built-in urgent red-flag guidance.",
};

export default function EyeConcernNavigatorPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">
          Symptom-to-Care Matcher
        </p>
        <h1 className="font-serif text-5xl font-medium text-ink">
          Eye Concern Navigator
        </h1>
        <p className="text-base text-ink-secondary">
          Select what you are experiencing to explore relevant Aurea Ocular
          departments or receive immediate guidance for urgent warning signs.
        </p>
      </div>
      <EyeConcernNavigatorClient />
    </div>
  );
}
