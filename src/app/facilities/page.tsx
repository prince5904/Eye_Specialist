import Link from "next/link";
import { Calendar } from "lucide-react";
import { FacilitiesTourClient } from "@/components/facilities/FacilitiesTourClient";

export const metadata = {
  title: "Clinic Facilities & Virtual Tour",
  description:
    "Explore the glare-free architectural suites, OCT diagnostic chamber, and laser pavilion at Aurea Ocular Institute.",
};

export default function FacilitiesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-widest text-amber">
            Meridian Flagship Pavilion · Virtual Tour
          </p>
          <h1 className="font-serif text-5xl font-medium text-ink">
            Clinic Facilities &amp; Suites
          </h1>
          <p className="text-base text-ink-secondary">
            Step inside our daylight-balanced diagnostic and surgical suites,
            designed to eliminate harsh glare for sensitive eyes.
          </p>
        </div>
        <Link
          href="/book"
          className="inline-flex items-center gap-2 rounded-full bg-indigo px-6 py-3 text-sm font-medium text-ink-inverse hover:bg-indigo-hover"
        >
          <Calendar className="h-4 w-4" />
          <span>Schedule a Visit</span>
        </Link>
      </div>
      <FacilitiesTourClient />
    </div>
  );
}
