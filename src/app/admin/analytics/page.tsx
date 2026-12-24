import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function AdminAnalyticsPage() {
  const session = await requireRole(["ADMIN", "DOCTOR", "COORDINATOR"], "/admin/login");
  const [services, appts, notifications] = await Promise.all([
    prisma.serviceType.findMany({ include: { _count: { select: { appointments: true } } } }),
    prisma.appointment.count(),
    prisma.notification.count(),
  ]);

  return (
    <AdminShell userName={session.name} role={session.role}>
      <div className="space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-amber">
            Performance &amp; Utilization
          </p>
          <h1 className="mt-1 font-serif text-4xl font-medium text-ink">
            Clinic Analytics
          </h1>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-hairline bg-surface p-6">
            <p className="font-mono text-xs text-ink-muted">TOTAL BOOKINGS</p>
            <p className="mt-2 font-mono text-4xl font-semibold text-ink">{appts}</p>
          </div>
          <div className="rounded-2xl border border-hairline bg-surface p-6">
            <p className="font-mono text-xs text-ink-muted">NOTIFICATIONS DISPATCHED</p>
            <p className="mt-2 font-mono text-4xl font-semibold text-teal">{notifications}</p>
          </div>
        </div>
        <div className="rounded-2xl border border-hairline bg-surface p-6 space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Demand by Clinical Service
          </h2>
          {services.map((s) => (
            <div key={s.id} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-ink">{s.name}</span>
                <span className="font-mono text-ink-muted">{s._count.appointments}</span>
              </div>
              <div className="h-2 w-full rounded-full bg-subtle">
                <div
                  className="h-2 rounded-full bg-indigo"
                  style={{ width: `${Math.min(100, Math.max(8, s._count.appointments * 20))}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
