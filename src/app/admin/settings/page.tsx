import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function AdminSettingsPage() {
  const session = await requireRole(["ADMIN"], "/admin/login");
  const logs = await prisma.auditLog.findMany({
    include: { actor: { select: { email: true, role: true } } },
    orderBy: { createdAt: "desc" },
    take: 25,
  });

  return (
    <AdminShell userName={session.name} role={session.role}>
      <div className="space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-amber">
            Security, RBAC &amp; Compliance
          </p>
          <h1 className="mt-1 font-serif text-4xl font-medium text-ink">
            Settings &amp; Immutable Audit Logs
          </h1>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-hairline bg-surface p-6">
          <h2 className="mb-4 font-serif text-2xl font-semibold text-ink">
            Recent Security &amp; PHI Access Audit Trail
          </h2>
          <table className="w-full text-left text-xs">
            <thead className="border-b border-hairline font-mono uppercase text-ink-muted">
              <tr>
                <th className="py-2 pr-4">Timestamp</th>
                <th className="py-2 pr-4">Actor</th>
                <th className="py-2 pr-4">Action</th>
                <th className="py-2">Resource</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline font-mono">
              {logs.map((l) => (
                <tr key={l.id}>
                  <td className="py-2.5 pr-4 text-ink-muted">
                    {new Date(l.createdAt).toUTCString()}
                  </td>
                  <td className="py-2.5 pr-4 text-ink">
                    {l.actor?.email ?? "system"} ({l.actor?.role ?? "SYS"})
                  </td>
                  <td className="py-2.5 pr-4 text-indigo">{l.action}</td>
                  <td className="py-2.5 text-ink-secondary">{l.resource}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
