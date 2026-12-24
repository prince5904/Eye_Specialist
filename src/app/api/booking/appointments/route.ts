import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { dispatchPatientNotification } from "@/lib/notifications";

const CreateBookingSchema = z.object({
  serviceTypeId: z.string().min(1),
  specialistId: z.string().min(1),
  locationId: z.string().min(1),
  isoStart: z.string().datetime(),
  patientName: z.string().min(2, "Please enter your full name."),
  patientEmail: z.string().email("Please enter a valid email address."),
  patientPhone: z.string().min(7, "Please enter a valid phone number."),
  whatsappOptIn: z.boolean().optional().default(false),
  notes: z.string().max(600).optional(),
});

function generateReferenceCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "AUR-";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const reference = searchParams.get("reference")?.trim().toUpperCase();
    const email = searchParams.get("email")?.trim().toLowerCase();

    if (!reference && !email) {
      return NextResponse.json(
        { error: "Provide a booking reference or email address." },
        { status: 400 }
      );
    }

    const appointments = await prisma.appointment.findMany({
      where: reference
        ? { referenceCode: reference }
        : { patient: { user: { email } } },
      include: {
        serviceType: true,
        location: true,
        specialist: { include: { user: { select: { name: true } } } },
        patient: { include: { user: { select: { name: true, email: true } } } },
        notifications: { select: { channel: true, type: true, status: true } },
      },
      orderBy: { startTime: "desc" },
      take: 15,
    });

    return NextResponse.json({ appointments });
  } catch (error) {
    console.error("Appointment lookup error:", error);
    return NextResponse.json(
      { error: "Unable to retrieve appointment history." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const raw = await req.json();
    const parsed = CreateBookingSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const startTime = new Date(data.isoStart);

    const service = await prisma.serviceType.findUnique({
      where: { id: data.serviceTypeId },
    });
    if (!service) {
      return NextResponse.json({ error: "Selected service not found." }, { status: 404 });
    }

    const endTime = new Date(startTime.getTime() + service.durationMinutes * 60_000);

    // Transactional conflict check + booking creation to prevent double-booking
    const appointment = await prisma.$transaction(async (tx) => {
      const conflict = await tx.appointment.findFirst({
        where: {
          specialistId: data.specialistId,
          status: { notIn: ["CANCELLED"] },
          startTime: { lt: endTime },
          endTime: { gt: startTime },
        },
      });

      if (conflict) {
        throw new Error("SLOT_CONFLICT");
      }

      const normalizedEmail = data.patientEmail.toLowerCase();
      const user = await tx.user.upsert({
        where: { email: normalizedEmail },
        update: { name: data.patientName },
        create: {
          email: normalizedEmail,
          name: data.patientName,
          role: "PATIENT",
        },
      });

      const patient = await tx.patientProfile.upsert({
        where: { userId: user.id },
        update: { phone: data.patientPhone },
        create: {
          userId: user.id,
          phone: data.patientPhone,
        },
      });

      return tx.appointment.create({
        data: {
          referenceCode: generateReferenceCode(),
          patientId: patient.id,
          specialistId: data.specialistId,
          locationId: data.locationId,
          serviceTypeId: data.serviceTypeId,
          startTime,
          endTime,
          status: "CONFIRMED",
          notes: data.notes,
        },
        include: {
          serviceType: true,
          location: true,
          specialist: { include: { user: { select: { name: true } } } },
        },
      });
    });

    // Dispatch Confirmation & Prep Instructions notifications
    const notifications = await dispatchPatientNotification({
      appointmentId: appointment.id,
      type: "CONFIRMATION",
      email: data.patientEmail,
      phone: data.patientPhone,
      whatsappOptIn: data.whatsappOptIn,
      subject: `Aurea Ocular Confirmation · ${appointment.referenceCode}`,
      body: `Confirmed ${appointment.serviceType.name} with ${appointment.specialist.user.name} on ${startTime.toUTCString()}. Prep: ${appointment.serviceType.prepInstructions}`,
    });

    return NextResponse.json(
      { appointment, notifications },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof Error && error.message === "SLOT_CONFLICT") {
      return NextResponse.json(
        {
          error:
            "This time slot was just reserved by another patient. Please select another available time.",
        },
        { status: 409 }
      );
    }
    console.error("Create booking error:", error);
    return NextResponse.json(
      { error: "Unable to complete booking. Please try again." },
      { status: 500 }
    );
  }
}
