import { DoctorDirectoryClient } from "@/components/doctors/DoctorDirectoryClient";

export const metadata = {
  title: "Doctor Directory",
  description:
    "Search and filter Aurea Ocular Institute's demonstration ophthalmology specialists by specialty and language.",
};

export default function DoctorsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">
          Specialist Directory · Demonstration Profiles
        </p>
        <h1 className="font-serif text-5xl font-medium text-ink">
          Meet Our Ophthalmologists
        </h1>
        <p className="text-base text-ink-secondary">
          Filter by sub-specialty or language to explore demonstration clinical
          profiles, availability, and direct consultation booking.
        </p>
      </div>

      <DoctorDirectoryClient />
    </div>
  );
}
