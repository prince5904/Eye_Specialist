import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function AdminEnquiriesPage() {
  const session = await requireRole(["ADMIN", "DOCTOR", "COORDINATOR"], "/admin/login");
  const sessions = await prisma.aISession.findMany({
    orderBy: [{ urgencyLevel: "desc" }, { createdAt: "desc" }],
    take: 30,
  });

  return (
    <AdminShell userName={session.name} role={session.role}>
      <div className="space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-amber">
            AI Concierge Triage Queue
          </p>
          <h1 className="mt-1 font-serif text-4xl font-medium text-ink">
            Patient Enquiries &amp; Escalations
          </h1>
        </div>
        {sessions.length === 0 ? (
          <div className="rounded-2xl border border-hairline bg-surface p-10 text-center text-sm text-ink-secondary">
            No AI Concierge sessions recorded yet.
          </div>
        ) : (
          <div className="space-y-3">
            {sessions.map((s) => (
              <div
                key={s.id}
                className={`rounded-2xl border p-5 ${
                  s.urgencyLevel === "URGENT"
                    ? "border-crimson bg-crimson-soft/40"
                    : "border-hairline bg-surface"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                      s.urgencyLevel === "URGENT"
                        ? "bg-crimson text-white"
                        : "bg-subtle text-ink"
                    }`}
                  >
                    {s.urgencyLevel}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    {new Date(s.createdAt).toUTCString()}
                  </span>
                </div>
                <p className="mt-2 text-sm text-ink">{s.structuredSummary}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminShell>
  );
}
