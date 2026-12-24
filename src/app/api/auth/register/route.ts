import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { createSessionToken, recordAudit, SESSION_COOKIE } from "@/lib/auth";

const RegisterSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  password: z.string().min(8),
});

export async function POST(req: NextRequest) {
  try {
    const raw = await req.json();
    const parsed = RegisterSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please complete all fields (password min 8 characters)." },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase().trim();
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists. Please sign in." },
        { status: 409 }
      );
    }

    const user = await prisma.user.create({
      data: {
        email,
        name: parsed.data.name.trim(),
        role: "PATIENT",
        patientProfile: {
          create: { phone: parsed.data.phone.trim() },
        },
      },
    });

    const token = createSessionToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: "PATIENT",
    });

    await recordAudit(user.id, "AUTH_REGISTER", "PATIENT_PORTAL");

    const res = NextResponse.json({ ok: true }, { status: 201 });
    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json({ error: "Unable to create account." }, { status: 500 });
  }
}
