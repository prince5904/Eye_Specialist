import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { PortalShell } from "@/components/portal/PortalShell";

export default async function PatientAppointmentsPage() {
  const session = await requireRole(["PATIENT", "ADMIN"], "/patient/login");

  const profile = await prisma.patientProfile.findUnique({
    where: { userId: session.userId },
    include: {
      appointments: {
        include: {
          serviceType: true,
          specialist: { include: { user: { select: { name: true } } } },
          location: true,
        },
        orderBy: { startTime: "desc" },
      },
    },
  });

  const appts = profile?.appointments ?? [];

  return (
    <PortalShell userName={session.name}>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber">
              Visit History &amp; Schedule
            </p>
            <h1 className="mt-1 font-serif text-4xl font-medium text-ink">
              My Appointments
            </h1>
          </div>
          <Link
            href="/book"
            className="rounded-full bg-indigo px-5 py-2.5 text-sm font-medium text-ink-inverse"
          >
            Book New Appointment
          </Link>
        </div>

        {appts.length === 0 ? (
          <div className="rounded-2xl border border-hairline bg-surface p-10 text-center">
            <p className="font-serif text-2xl text-ink">No appointments yet.</p>
            <Link
              href="/book"
              className="mt-4 inline-block rounded-full bg-indigo px-5 py-2 text-sm text-ink-inverse"
            >
              Schedule Your First Visit
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-hairline rounded-2xl border border-hairline bg-surface">
            {appts.map((a) => (
              <div key={a.id} className="p-6 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-amber">
                    {a.referenceCode}
                  </span>
                  <span
                    className={`rounded-full px-3 py-0.5 font-mono text-[10px] font-semibold ${
                      a.status === "CANCELLED"
                        ? "bg-crimson-soft text-crimson"
                        : "bg-teal-soft text-teal"
                    }`}
                  >
                    {a.status}
                  </span>
                </div>
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  {a.serviceType.name}
                </h2>
                <p className="text-sm text-ink-secondary">
                  {a.specialist.user.name} · {a.location.name}
                </p>
                <p className="font-mono text-xs text-ink-muted">
                  {new Date(a.startTime).toUTCString()}
                </p>
                <p className="rounded-xl bg-canvas p-3 text-xs text-ink-secondary">
                  <strong>Visit Instructions:</strong>{" "}
                  {a.serviceType.prepInstructions}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </PortalShell>
  );
}
