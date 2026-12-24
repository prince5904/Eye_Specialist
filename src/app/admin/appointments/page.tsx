import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminAppointmentsTable } from "@/components/admin/AdminAppointmentsTable";

export default async function AdminAppointmentsPage() {
  const session = await requireRole(["ADMIN", "DOCTOR", "COORDINATOR"], "/admin/login");
  const appts = await prisma.appointment.findMany({
    include: {
      serviceType: true,
      patient: { include: { user: { select: { name: true } } } },
      specialist: { include: { user: { select: { name: true } } } },
    },
    orderBy: { startTime: "desc" },
  });

  const rows = appts.map((a) => ({
    id: a.id,
    referenceCode: a.referenceCode,
    patientName: a.patient.user.name,
    serviceName: a.serviceType.name,
    doctorName: a.specialist.user.name,
    startTime: new Date(a.startTime).toUTCString(),
    status: a.status,
  }));

  return (
    <AdminShell userName={session.name} role={session.role}>
      <div className="space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-amber">
            Schedule &amp; Status Control
          </p>
          <h1 className="mt-1 font-serif text-4xl font-medium text-ink">
            Appointment Management
          </h1>
        </div>
        <AdminAppointmentsTable initialRows={rows} />
      </div>
    </AdminShell>
  );
}
