import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function AdminPatientsPage() {
  const session = await requireRole(["ADMIN", "DOCTOR", "COORDINATOR"], "/admin/login");
  const patients = await prisma.patientProfile.findMany({
    include: { user: true, _count: { select: { appointments: true, clinicalRecords: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <AdminShell userName={session.name} role={session.role}>
      <div className="space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-amber">
            Patient CRM
          </p>
          <h1 className="mt-1 font-serif text-4xl font-medium text-ink">
            Registered Patients
          </h1>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-hairline bg-surface p-5">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-hairline font-mono text-[11px] uppercase text-ink-muted">
              <tr>
                <th className="py-2.5 pr-4">Name</th>
                <th className="py-2.5 pr-4">Email</th>
                <th className="py-2.5 pr-4">Phone</th>
                <th className="py-2.5 pr-4">Visits</th>
                <th className="py-2.5">Records</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {patients.map((p) => (
                <tr key={p.id}>
                  <td className="py-3 pr-4 font-medium text-ink">{p.user.name}</td>
                  <td className="py-3 pr-4 text-ink-secondary">{p.user.email}</td>
                  <td className="py-3 pr-4 font-mono text-xs">{p.phone ?? "—"}</td>
                  <td className="py-3 pr-4 font-mono text-xs">{p._count.appointments}</td>
                  <td className="py-3 font-mono text-xs">{p._count.clinicalRecords}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
