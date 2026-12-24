import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function AdminDoctorsPage() {
  const session = await requireRole(["ADMIN", "DOCTOR", "COORDINATOR"], "/admin/login");
  const doctors = await prisma.specialistProfile.findMany({
    include: { user: true, availabilityRules: true },
  });

  return (
    <AdminShell userName={session.name} role={session.role}>
      <div className="space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-amber">
            Roster &amp; Shift Rules
          </p>
          <h1 className="mt-1 font-serif text-4xl font-medium text-ink">
            Doctor Management
          </h1>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {doctors.map((d) => (
            <div key={d.id} className="rounded-2xl border border-hairline bg-surface p-6">
              <h2 className="font-serif text-2xl font-semibold text-ink">{d.user.name}</h2>
              <p className="text-xs text-ink-secondary">{d.title}</p>
              <p className="mt-3 font-mono text-xs text-teal">
                {d.availabilityRules.length} Weekly Shift Blocks Active (Mon–Sat · 09:00–17:00)
              </p>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
