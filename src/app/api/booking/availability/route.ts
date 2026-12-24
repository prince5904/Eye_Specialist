import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function parseTimeToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function minutesToHHMM(total: number): string {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const specialistId = searchParams.get("specialistId");
    const dateStr = searchParams.get("date"); // YYYY-MM-DD
    const serviceId = searchParams.get("serviceId");

    if (!specialistId || !dateStr) {
      return NextResponse.json(
        { error: "specialistId and date (YYYY-MM-DD) are required." },
        { status: 400 }
      );
    }

    const parsedDate = new Date(`${dateStr}T00:00:00.000Z`);
    if (Number.isNaN(parsedDate.getTime())) {
      return NextResponse.json({ error: "Invalid date format." }, { status: 400 });
    }

    const dayOfWeek = parsedDate.getUTCDay();

    const [rules, service, existingAppointments] = await Promise.all([
      prisma.availabilityRule.findMany({
        where: { specialistId, dayOfWeek, isBlocked: false },
      }),
      serviceId
        ? prisma.serviceType.findUnique({ where: { id: serviceId } })
        : null,
      prisma.appointment.findMany({
        where: {
          specialistId,
          status: { notIn: ["CANCELLED"] },
          startTime: {
            gte: new Date(`${dateStr}T00:00:00.000Z`),
            lt: new Date(`${dateStr}T23:59:59.999Z`),
          },
        },
        select: { startTime: true, endTime: true },
      }),
    ]);

    if (rules.length === 0) {
      return NextResponse.json({
        date: dateStr,
        slots: [],
        message: "No clinic hours scheduled for this doctor on the selected day.",
      });
    }

    const duration = service?.durationMinutes ?? 30;
    const step = 30;
    const slots: { time: string; isoStart: string; isoEnd: string; available: boolean }[] = [];

    for (const rule of rules) {
      const startMin = parseTimeToMinutes(rule.startTime);
      const endMin = parseTimeToMinutes(rule.endTime);

      for (let t = startMin; t + duration <= endMin; t += step) {
        const hhmm = minutesToHHMM(t);
        const slotStart = new Date(`${dateStr}T${hhmm}:00.000Z`);
        const slotEnd = new Date(slotStart.getTime() + duration * 60_000);

        const overlaps = existingAppointments.some(
          (appt) => slotStart < appt.endTime && slotEnd > appt.startTime
        );

        slots.push({
          time: hhmm,
          isoStart: slotStart.toISOString(),
          isoEnd: slotEnd.toISOString(),
          available: !overlaps,
        });
      }
    }

    return NextResponse.json({ date: dateStr, durationMinutes: duration, slots });
  } catch (error) {
    console.error("Availability lookup error:", error);
    return NextResponse.json(
      { error: "Unable to calculate doctor availability." },
      { status: 500 }
    );
  }
}
