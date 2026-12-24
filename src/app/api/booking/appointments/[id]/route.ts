import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { dispatchPatientNotification } from "@/lib/notifications";

const PatchBookingSchema = z.object({
  action: z.enum(["CANCEL", "RESCHEDULE"]),
  newIsoStart: z.string().datetime().optional(),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const raw = await req.json();
    const parsed = PatchBookingSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    const existing = await prisma.appointment.findUnique({
      where: { id },
      include: {
        serviceType: true,
        patient: { include: { user: true } },
        specialist: { include: { user: true } },
      },
    });

    if (!existing) {
      return NextResponse.json({ error: "Appointment not found." }, { status: 404 });
    }

    if (parsed.data.action === "CANCEL") {
      const updated = await prisma.appointment.update({
        where: { id },
        data: { status: "CANCELLED" },
      });

      await dispatchPatientNotification({
        appointmentId: id,
        type: "CANCELLATION",
        email: existing.patient.user.email,
        phone: existing.patient.phone,
        whatsappOptIn: Boolean(existing.patient.phone),
        subject: `Appointment Cancelled · ${existing.referenceCode}`,
        body: `Your ${existing.serviceType.name} appointment has been cancelled as requested.`,
      });

      return NextResponse.json({ appointment: updated });
    }

    // RESCHEDULE with transactional conflict check
    if (!parsed.data.newIsoStart) {
      return NextResponse.json(
        { error: "newIsoStart is required to reschedule." },
        { status: 400 }
      );
    }

    const newStart = new Date(parsed.data.newIsoStart);
    const newEnd = new Date(
      newStart.getTime() + existing.serviceType.durationMinutes * 60_000
    );

    const updated = await prisma.$transaction(async (tx) => {
      const conflict = await tx.appointment.findFirst({
        where: {
          id: { not: id },
          specialistId: existing.specialistId,
          status: { notIn: ["CANCELLED"] },
          startTime: { lt: newEnd },
          endTime: { gt: newStart },
        },
      });
      if (conflict) throw new Error("SLOT_CONFLICT");

      return tx.appointment.update({
        where: { id },
        data: { startTime: newStart, endTime: newEnd, status: "CONFIRMED" },
      });
    });

    await dispatchPatientNotification({
      appointmentId: id,
      type: "RESCHEDULE",
      email: existing.patient.user.email,
      phone: existing.patient.phone,
      whatsappOptIn: Boolean(existing.patient.phone),
      subject: `Appointment Rescheduled · ${existing.referenceCode}`,
      body: `Your ${existing.serviceType.name} appointment is now scheduled for ${newStart.toUTCString()}.`,
    });

    return NextResponse.json({ appointment: updated });
  } catch (error) {
    if (error instanceof Error && error.message === "SLOT_CONFLICT") {
      return NextResponse.json(
        { error: "The new time slot is already booked. Please choose another." },
        { status: 409 }
      );
    }
    console.error("Patch appointment error:", error);
    return NextResponse.json(
      { error: "Unable to update appointment." },
      { status: 500 }
    );
  }
}
