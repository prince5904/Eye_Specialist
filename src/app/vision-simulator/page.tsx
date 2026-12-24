import { VisionSimulator } from "@/components/optical/VisionSimulator";

export const metadata = {
  title: "Vision Simulator",
  description:
    "Compare simulated myopia, astigmatism, cataract glare, and glaucoma against corrected 20/20 clarity.",
};

export default function VisionSimulatorPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">
          Interactive Optical Lab
        </p>
        <h1 className="font-serif text-5xl font-medium text-ink">
          Live Vision Simulator
        </h1>
        <p className="text-base text-ink-secondary">
          Drag the optical divider to compare common visual conditions against
          corrected 20/20 clarity, and adjust severity to understand how each
          condition impacts daily sight.
        </p>
      </div>

      <VisionSimulator />
    </div>
  );
}
