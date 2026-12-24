import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { generateConciergeReply } from "@/lib/concierge-engine";

const RequestSchema = z.object({
  message: z.string().min(1).max(800),
  sessionToken: z.string().optional(),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string(),
      })
    )
    .max(12)
    .optional()
    .default([]),
});

// Simple in-memory sliding-window rate limiter (20 req/min per IP)
const rateMap = new Map<string, number[]>();
function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60_000;
  const timestamps = (rateMap.get(ip) ?? []).filter((t) => now - t < windowMs);
  if (timestamps.length >= 20) return true;
  timestamps.push(now);
  rateMap.set(ip, timestamps);
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") ?? "local";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a moment before sending another message." },
        { status: 429 }
      );
    }

    const raw = await req.json();
    const parsed = RequestSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter a valid message." },
        { status: 400 }
      );
    }

    const { message, history } = parsed.data;
    const sessionToken =
      parsed.data.sessionToken ?? `ses_${Math.random().toString(36).slice(2, 12)}`;

    const result = await generateConciergeReply(message, history);

    // Persist session to Prisma for Admin Triage / Enquiries visibility
    await prisma.aISession.upsert({
      where: { sessionToken },
      update: {
        urgencyLevel: result.urgencyLevel,
        redFlagsDetected:
          result.redFlags.length > 0 ? JSON.stringify(result.redFlags) : undefined,
        structuredSummary: message.slice(0, 240),
      },
      create: {
        sessionToken,
        urgencyLevel: result.urgencyLevel,
        redFlagsDetected:
          result.redFlags.length > 0 ? JSON.stringify(result.redFlags) : null,
        structuredSummary: message.slice(0, 240),
        status: "OPEN",
      },
    });

    return NextResponse.json({ ...result, sessionToken });
  } catch (error) {
    console.error("Concierge API error:", error);
    return NextResponse.json(
      { error: "Unable to reach the AI Concierge right now. Please try again or call +1 (800) 555-0194." },
      { status: 500 }
    );
  }
}
