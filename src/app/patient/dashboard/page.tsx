import Link from "next/link";
import { Bell, Calendar, Eye, FileText } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { PortalShell } from "@/components/portal/PortalShell";

export default async function PatientDashboardPage() {
  const session = await requireRole(["PATIENT", "ADMIN"], "/patient/login");

  const profile = await prisma.patientProfile.findUnique({
    where: { userId: session.userId },
    include: {
      appointments: {
        include: {
          serviceType: true,
          specialist: { include: { user: { select: { name: true } } } },
        },
        orderBy: { startTime: "desc" },
        take: 5,
      },
      clinicalRecords: { orderBy: { recordedAt: "desc" }, take: 3 },
    },
  });

  const latestRecord = profile?.clinicalRecords[0];
  const nextAppt = profile?.appointments.find((a) => a.status !== "CANCELLED");

  return (
    <PortalShell userName={session.name}>
      <div className="space-y-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-amber">
            Patient Overview
          </p>
          <h1 className="mt-1 font-serif text-4xl font-medium text-ink">
            Welcome back, {session.name.split(" ")[0]}
          </h1>
        </div>

        {/* Clinical Metrics Strip */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-hairline bg-surface p-5">
            <p className="font-mono text-[11px] uppercase text-ink-muted">
              Latest Visual Acuity
            </p>
            <p className="mt-2 font-mono text-2xl font-semibold text-ink">
              OD {latestRecord?.acuityOD ?? "20/20"} · OS{" "}
              {latestRecord?.acuityOS ?? "20/20"}
            </p>
          </div>
          <div className="rounded-2xl border border-hairline bg-surface p-5">
            <p className="font-mono text-[11px] uppercase text-ink-muted">
              Intraocular Pressure
            </p>
            <p className="mt-2 font-mono text-2xl font-semibold text-teal">
              {latestRecord?.iopOD ?? 14} / {latestRecord?.iopOS ?? 15} mmHg
            </p>
          </div>
          <div className="rounded-2xl border border-hairline bg-surface p-5">
            <p className="font-mono text-[11px] uppercase text-ink-muted">
              Clinical Records
            </p>
            <p className="mt-2 font-mono text-2xl font-semibold text-ink">
              {profile?.clinicalRecords.length ?? 0} Available
            </p>
          </div>
        </div>

        {/* Next Appointment + Dark-Chamber OCT Preview */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-hairline bg-surface p-6">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase text-indigo">
                <Calendar className="h-3.5 w-3.5" /> Upcoming Visit
              </span>
              {nextAppt ? (
                <div className="mt-3 space-y-1.5">
                  <h2 className="font-serif text-2xl font-semibold text-ink">
                    {nextAppt.serviceType.name}
                  </h2>
                  <p className="text-sm text-ink-secondary">
                    {nextAppt.specialist.user.name}
                  </p>
                  <p className="font-mono text-xs text-amber">
                    {new Date(nextAppt.startTime).toUTCString()} ·{" "}
                    {nextAppt.referenceCode}
                  </p>
                  <p className="mt-3 rounded-xl bg-subtle p-3 text-xs text-ink-secondary">
                    <strong>Prep:</strong> {nextAppt.serviceType.prepInstructions}
                  </p>
                </div>
              ) : (
                <p className="mt-3 text-sm text-ink-secondary">
                  No upcoming visits scheduled.
                </p>
              )}
            </div>
            <div className="mt-5 flex gap-3">
              <Link
                href="/book"
                className="rounded-full bg-indigo px-4 py-2 text-xs font-medium text-ink-inverse"
              >
                Book New Visit
              </Link>
              <Link
                href="/patient/appointments"
                className="rounded-full border border-hairline-strong px-4 py-2 text-xs font-medium text-ink"
              >
                View All
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-hairline-strong bg-chamber p-6 text-ink-inverse">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase text-amber">
                <Eye className="h-3.5 w-3.5" /> Optical Chamber · Latest Scan
              </span>
              <h2 className="mt-3 font-serif text-2xl font-medium">
                {latestRecord?.title ?? "Retinal & RNFL OCT Baseline"}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-ink-inverse/75">
                {latestRecord?.summary ??
                  "Your annotated OCT scans and glasses prescriptions will appear here after your diagnostic visit."}
              </p>
            </div>
            <Link
              href="/patient/reports"
              className="mt-6 inline-flex items-center gap-2 font-mono text-xs text-amber hover:underline"
            >
              <FileText className="h-3.5 w-3.5" />
              Open Full Reports &amp; Prescriptions →
            </Link>
          </div>
        </div>

        {/* Notification Center */}
        <div className="rounded-2xl border border-hairline bg-surface p-6">
          <h2 className="inline-flex items-center gap-2 font-serif text-2xl font-semibold text-ink">
            <Bell className="h-4 w-4 text-amber" />
            Notification Center
          </h2>
          <p className="mt-2 text-sm text-ink-secondary">
            Appointment confirmations, visit preparation reminders, and new
            clinical report alerts are delivered here and via your preferred
            communication channels.
          </p>
        </div>
      </div>
    </PortalShell>
  );
}
