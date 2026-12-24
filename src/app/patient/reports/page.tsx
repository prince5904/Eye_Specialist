import { prisma } from "@/lib/prisma";
import { recordAudit, requireRole } from "@/lib/auth";
import { PortalShell } from "@/components/portal/PortalShell";

export default async function PatientReportsPage() {
  const session = await requireRole(["PATIENT", "ADMIN"], "/patient/login");

  const profile = await prisma.patientProfile.findUnique({
    where: { userId: session.userId },
    include: {
      clinicalRecords: {
        include: { specialist: { include: { user: { select: { name: true } } } } },
        orderBy: { recordedAt: "desc" },
      },
    },
  });

  await recordAudit(session.userId, "VIEW_CLINICAL_REPORTS", "CLINICAL_RECORD");

  const records = profile?.clinicalRecords ?? [];

  return (
    <PortalShell userName={session.name}>
      <div className="space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-amber">
            Encrypted Medical Records (Demo)
          </p>
          <h1 className="mt-1 font-serif text-4xl font-medium text-ink">
            Reports, OCT Scans &amp; Prescriptions
          </h1>
        </div>

        {records.length === 0 ? (
          <div className="rounded-2xl border border-hairline bg-surface p-10 text-center text-sm text-ink-secondary">
            No clinical reports uploaded yet.
          </div>
        ) : (
          <div className="space-y-5">
            {records.map((rec) => (
              <article
                key={rec.id}
                className="rounded-2xl border border-hairline bg-surface p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-subtle px-3 py-0.5 font-mono text-[11px] font-semibold text-indigo">
                    {rec.recordType}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    {new Date(rec.recordedAt).toDateString()}
                  </span>
                </div>
                <h2 className="mt-3 font-serif text-2xl font-semibold text-ink">
                  {rec.title}
                </h2>
                <p className="text-xs text-ink-muted">
                  Reviewed by {rec.specialist.user.name}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {rec.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-4 border-t border-hairline pt-4 font-mono text-xs text-ink">
                  <span>OD Acuity: {rec.acuityOD ?? "—"}</span>
                  <span>OS Acuity: {rec.acuityOS ?? "—"}</span>
                  <span>IOP: {rec.iopOD ?? "—"} / {rec.iopOS ?? "—"} mmHg</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </PortalShell>
  );
}
