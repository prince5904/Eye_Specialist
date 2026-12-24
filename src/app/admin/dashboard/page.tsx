import Link from "next/link";
import { AlertTriangle, Calendar, Stethoscope, Users } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function AdminDashboardPage() {
  const session = await requireRole(["ADMIN", "DOCTOR", "COORDINATOR"], "/admin/login");

  const [apptCount, doctorCount, patientCount, urgentSessions, recentAppts] =
    await Promise.all([
      prisma.appointment.count(),
      prisma.specialistProfile.count(),
      prisma.patientProfile.count(),
      prisma.aISession.findMany({
        where: { urgencyLevel: "URGENT" },
        orderBy: { createdAt: "desc" },
        take: 5,
      }),
      prisma.appointment.findMany({
        include: {
          serviceType: true,
          patient: { include: { user: { select: { name: true } } } },
          specialist: { include: { user: { select: { name: true } } } },
        },
        orderBy: { startTime: "desc" },
        take: 6,
      }),
    ]);

  return (
    <AdminShell userName={session.name} role={session.role}>
      <div className="space-y-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-amber">
            Live Clinic Operations
          </p>
          <h1 className="mt-1 font-serif text-4xl font-medium text-ink">
            Clinic Pulse Dashboard
          </h1>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-hairline bg-surface p-5">
            <Calendar className="h-4 w-4 text-indigo" />
            <p className="mt-3 font-mono text-3xl font-semibold text-ink">{apptCount}</p>
            <p className="text-xs text-ink-muted">Total Appointments</p>
          </div>
          <div className="rounded-2xl border border-hairline bg-surface p-5">
            <Users className="h-4 w-4 text-teal" />
            <p className="mt-3 font-mono text-3xl font-semibold text-ink">{patientCount}</p>
            <p className="text-xs text-ink-muted">Registered Patients</p>
          </div>
          <div className="rounded-2xl border border-hairline bg-surface p-5">
            <Stethoscope className="h-4 w-4 text-amber" />
            <p className="mt-3 font-mono text-3xl font-semibold text-ink">{doctorCount}</p>
            <p className="text-xs text-ink-muted">Active Specialists</p>
          </div>
          <div className="rounded-2xl border border-crimson/35 bg-crimson-soft/40 p-5">
            <AlertTriangle className="h-4 w-4 text-crimson" />
            <p className="mt-3 font-mono text-3xl font-semibold text-crimson">
              {urgentSessions.length}
            </p>
            <p className="text-xs text-crimson">Urgent AI Escalations</p>
          </div>
        </div>

        {/* Recent Bookings Table */}
        <div className="rounded-2xl border border-hairline bg-surface p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-serif text-2xl font-semibold text-ink">
              Recent Appointments
            </h2>
            <Link href="/admin/appointments" className="text-xs font-semibold text-indigo hover:underline">
              Manage All →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-hairline font-mono text-[11px] uppercase text-ink-muted">
                <tr>
                  <th className="py-2.5 pr-4">Ref</th>
                  <th className="py-2.5 pr-4">Patient</th>
                  <th className="py-2.5 pr-4">Service</th>
                  <th className="py-2.5 pr-4">Doctor</th>
                  <th className="py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {recentAppts.map((a) => (
                  <tr key={a.id}>
                    <td className="py-3 pr-4 font-mono text-xs text-amber">{a.referenceCode}</td>
                    <td className="py-3 pr-4 font-medium text-ink">{a.patient.user.name}</td>
                    <td className="py-3 pr-4 text-ink-secondary">{a.serviceType.name}</td>
                    <td className="py-3 pr-4 text-ink-secondary">{a.specialist.user.name}</td>
                    <td className="py-3">
                      <span className="rounded-full bg-subtle px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink">
                        {a.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
