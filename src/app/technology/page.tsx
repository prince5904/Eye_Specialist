import Link from "next/link";
import { Cpu, Eye, Layers, Sparkles } from "lucide-react";

export const metadata = {
  title: "Technology & Diagnostics",
  description:
    "Explore the femtosecond laser suites, spectral-domain OCT, and Scheimpflug corneal tomography at Aurea Ocular Institute.",
};

const SYSTEMS = [
  {
    code: "SYS-01",
    name: "VisuMax 800 Femtosecond Suite",
    category: "Refractive Laser",
    precision: "10-Second Lenticule Creation",
    detail:
      "Ultra-fast 2 MHz femtosecond laser pulse architecture enabling flapless SMILE Pro vision correction with active cyclotorsion compensation.",
    icon: Sparkles,
  },
  {
    code: "SYS-02",
    name: "Spectral-Domain Retinal OCT",
    category: "Macular & RNFL Imaging",
    precision: "3.9 Micron Axial Resolution",
    detail:
      "Non-invasive optical cross-sectioning of all ten retinal layers to detect macular changes and glaucoma nerve fiber thinning years before symptoms.",
    icon: Layers,
  },
  {
    code: "SYS-03",
    name: "Pentacam AXL Scheimpflug Tomography",
    category: "Anterior Segment Mapping",
    precision: "138,000 Elevation Points",
    detail:
      "3D mapping of anterior and posterior corneal surfaces paired with optical axial length biometry for customized IOL and refractive safety.",
    icon: Eye,
  },
  {
    code: "SYS-04",
    name: "AI-Assisted Triage & Biometry Engine",
    category: "Clinical Decision Support",
    precision: "Deterministic Red-Flag Safety",
    detail:
      "Supports our clinical team with longitudinal IOP trend tracking, structured intake summaries, and immediate urgent symptom escalation.",
    icon: Cpu,
  },
];

export default function TechnologyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl space-y-4">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">
          Diagnostic &amp; Surgical Instrumentation
        </p>
        <h1 className="font-serif text-5xl font-medium text-ink">
          Swiss-Grade Optical Engineering
        </h1>
        <p className="text-base leading-relaxed text-ink-secondary">
          Precision outcomes begin with precision measurement. Every diagnostic
          suite at Aurea Ocular is calibrated daily to sub-micron tolerances.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {SYSTEMS.map((sys) => {
          const Icon = sys.icon;
          return (
            <div
              key={sys.code}
              className="flex flex-col justify-between rounded-3xl border border-hairline-strong bg-chamber p-8 text-ink-inverse shadow-xl"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between font-mono text-xs text-amber">
                  <span>{sys.code} · {sys.category}</span>
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="font-serif text-3xl font-medium">{sys.name}</h2>
                <p className="text-sm leading-relaxed text-ink-inverse/75">
                  {sys.detail}
                </p>
              </div>
              <div className="mt-8 border-t border-ink-inverse/15 pt-4 font-mono text-xs text-ink-inverse/90">
                SPECIFICATION: <span className="text-amber">{sys.precision}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-hairline bg-surface p-8">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-ink">
            See how light travels through your eye
          </h3>
          <p className="mt-1 text-sm text-ink-secondary">
            Explore our interactive 3D anatomy chamber and live Vision Simulator.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/anatomy"
            className="rounded-full border border-hairline-strong px-5 py-2.5 text-sm font-medium text-ink hover:border-indigo"
          >
            Eye Anatomy
          </Link>
          <Link
            href="/vision-simulator"
            className="rounded-full bg-indigo px-5 py-2.5 text-sm font-medium text-ink-inverse hover:bg-indigo-hover"
          >
            Vision Simulator
          </Link>
        </div>
      </div>
    </div>
  );
}
