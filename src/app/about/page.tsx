import Link from "next/link";
import { Building2, Calendar, Clock, MapPin, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "About the Institute",
  description:
    "Discover the clinical philosophy, architectural pavilion, and ophthalmic accessibility standards of Aurea Ocular Institute.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl space-y-4">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">
          Institute Philosophy
        </p>
        <h1 className="font-serif text-5xl font-medium leading-tight text-ink">
          Calm architecture, uncompromising clinical precision.
        </h1>
        <p className="text-base leading-relaxed text-ink-secondary">
          Aurea Ocular Institute was founded to replace rushed, fluorescent
          hospital corridors with a daylight-balanced ophthalmic sanctuary—where
          patients with sensitive or impaired vision feel immediately at ease.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="rounded-2xl border border-hairline bg-surface p-7">
          <ShieldCheck className="h-6 w-6 text-teal" />
          <h2 className="mt-4 font-serif text-2xl font-semibold text-ink">
            Fellowship Governance
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            Every sub-specialty department is led by a fellowship-trained
            surgeon who personally reviews your diagnostic scans before
            recommending any procedure.
          </p>
        </div>
        <div className="rounded-2xl border border-hairline bg-surface p-7">
          <Building2 className="h-6 w-6 text-amber" />
          <h2 className="mt-4 font-serif text-2xl font-semibold text-ink">
            Glare-Free Pavilion
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            From warm alabaster acoustics to diffused indirect lighting, our
            physical and digital spaces are engineered for dilated and
            photophobic eyes.
          </p>
        </div>
        <div className="rounded-2xl border border-hairline bg-surface p-7">
          <Clock className="h-6 w-6 text-indigo" />
          <h2 className="mt-4 font-serif text-2xl font-semibold text-ink">
            Unrushed Consultations
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            Comprehensive evaluations allocate 45 to 60 minutes so you can view
            your own OCT scans and ask every question without feeling hurried.
          </p>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-8 rounded-3xl border border-hairline bg-surface p-8 lg:grid-cols-12 lg:items-center">
        <div className="space-y-3 lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-widest text-amber">
            Flagship Location
          </p>
          <h2 className="font-serif text-3xl font-medium text-ink">
            Meridian Flagship Pavilion
          </h2>
          <p className="inline-flex items-center gap-2 text-sm text-ink-secondary">
            <MapPin className="h-4 w-4 text-indigo" />
            420 Meridian Avenue, Suite 800 · Mon – Sat, 08:00 – 19:00
          </p>
          <p className="font-mono text-xs text-ink-muted">
            Complimentary valet parking for dilated patients · Urgent Line: +1 (800) 555-0194
          </p>
        </div>
        <div className="flex lg:col-span-5 lg:justify-end">
          <Link
            href="/book"
            className="inline-flex items-center gap-2 rounded-full bg-indigo px-6 py-3 text-sm font-medium text-ink-inverse hover:bg-indigo-hover"
          >
            <Calendar className="h-4 w-4" />
            <span>Book a Visit</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
