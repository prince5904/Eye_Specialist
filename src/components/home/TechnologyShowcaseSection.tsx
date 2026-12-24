import Link from "next/link";
import { ArrowRight, Eye, Layers, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const TECH_ITEMS = [
  {
    code: "SYS-01",
    name: "VisuMax 800 Femtosecond",
    metric: "10-Second Lenticule",
    summary: "Flapless SMILE Pro precision with active cyclotorsion tracking.",
    icon: Sparkles,
  },
  {
    code: "SYS-02",
    name: "Spectral-Domain OCT",
    metric: "3.9 Micron Resolution",
    summary: "Cross-sectional imaging of all 10 retinal layers in seconds.",
    icon: Layers,
  },
  {
    code: "SYS-03",
    name: "Pentacam AXL Tomography",
    metric: "138,000 Corneal Points",
    summary: "3D anterior & posterior elevation mapping for surgical safety.",
    icon: Eye,
  },
];

export function TechnologyShowcaseSection() {
  return (
    <section
      aria-labelledby="tech-showcase-heading"
      className="bg-chamber py-20 text-ink-inverse"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-amber">
                Advanced Clinical Technology
              </p>
              <h2
                id="tech-showcase-heading"
                className="mt-2 font-serif text-4xl font-medium sm:text-5xl"
              >
                Diagnostic suites calibrated to sub-micron tolerances.
              </h2>
            </div>
            <Link
              href="/technology"
              className="inline-flex items-center gap-2 text-sm font-semibold text-amber hover:underline"
            >
              <span>Explore Full Suite</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TECH_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.code}
                  className="flex flex-col justify-between rounded-2xl border border-ink-inverse/15 bg-chamber-elevated p-7"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs text-amber">
                      <span>{item.code}</span>
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-medium">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm text-ink-inverse/75">
                      {item.summary}
                    </p>
                  </div>
                  <p className="mt-6 border-t border-ink-inverse/15 pt-4 font-mono text-xs text-amber">
                    {item.metric}
                  </p>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
