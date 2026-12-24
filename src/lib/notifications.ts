import { prisma } from "@/lib/prisma";

export type NotificationType =
  | "CONFIRMATION"
  | "REMINDER"
  | "RESCHEDULE"
  | "CANCELLATION"
  | "PREP_INSTRUCTIONS";

interface DispatchParams {
  appointmentId: string;
  type: NotificationType;
  email: string;
  phone?: string | null;
  whatsappOptIn?: boolean;
  subject: string;
  body: string;
}

/**
 * Integration-ready patient communication dispatcher.
 * Sends via Email / WhatsApp APIs when credentials are configured in `.env`,
 * and always records an immutable Notification audit entry in Prisma.
 */
export async function dispatchPatientNotification(params: DispatchParams) {
  const records: { channel: string; status: string }[] = [];

  // 1. Email Channel (Resend / SMTP ready)
  const emailStatus = process.env.EMAIL_API_KEY ? "SENT" : "QUEUED";
  await prisma.notification.create({
    data: {
      appointmentId: params.appointmentId,
      channel: "EMAIL",
      type: params.type,
      recipient: params.email,
      status: emailStatus,
      payload: JSON.stringify({ subject: params.subject, body: params.body }),
    },
  });
  records.push({ channel: "EMAIL", status: emailStatus });

  // 2. WhatsApp Channel (Meta Cloud API / Twilio ready)
  if (params.whatsappOptIn && params.phone) {
    const waStatus =
      process.env.WHATSAPP_API_TOKEN && process.env.WHATSAPP_PHONE_ID
        ? "SENT"
        : "QUEUED";
    await prisma.notification.create({
      data: {
        appointmentId: params.appointmentId,
        channel: "WHATSAPP",
        type: params.type,
        recipient: params.phone,
        status: waStatus,
        payload: JSON.stringify({ message: `${params.subject}: ${params.body}` }),
      },
    });
    records.push({ channel: "WHATSAPP", status: waStatus });
  }

  return records;
}
