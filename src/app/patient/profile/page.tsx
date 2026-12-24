import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { PortalShell } from "@/components/portal/PortalShell";

export default async function PatientProfilePage() {
  const session = await requireRole(["PATIENT", "ADMIN"], "/patient/login");

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    include: { patientProfile: true },
  });

  return (
    <PortalShell userName={session.name}>
      <div className="space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-amber">
            Account &amp; Clinical Profile
          </p>
          <h1 className="mt-1 font-serif text-4xl font-medium text-ink">
            Patient Profile
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-6 rounded-2xl border border-hairline bg-surface p-8 sm:grid-cols-2">
          <div>
            <p className="font-mono text-[11px] uppercase text-ink-muted">Full Name</p>
            <p className="mt-1 text-base font-semibold text-ink">{user?.name}</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase text-ink-muted">Email</p>
            <p className="mt-1 text-base font-semibold text-ink">{user?.email}</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase text-ink-muted">Phone</p>
            <p className="mt-1 font-mono text-sm text-ink">
              {user?.patientProfile?.phone ?? "Not provided"}
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase text-ink-muted">Insurance</p>
            <p className="mt-1 text-sm text-ink">
              {user?.patientProfile?.insuranceProvider ?? "Self-Pay / Demo"}
            </p>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
