import { VisionSimulator } from "@/components/optical/VisionSimulator";

export const metadata = {
  title: "Vision Experience & Simulator",
  description:
    "Interactive optical simulator comparing myopia, astigmatism, cataract glare, and glaucoma against 20/20 clarity.",
};

export default function VisionExperiencePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">
          Optical Perception Lab
        </p>
        <h1 className="font-serif text-5xl font-medium text-ink">
          Vision Experience Simulator
        </h1>
        <p className="text-base text-ink-secondary">
          Drag the optical divider to experience how common eye conditions
          affect clarity and night glare compared with corrected 20/20 vision.
        </p>
      </div>
      <VisionSimulator />
    </div>
  );
}
