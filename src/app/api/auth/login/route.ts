import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import {
  createSessionToken,
  recordAudit,
  SESSION_COOKIE,
  type SessionPayload,
} from "@/lib/auth";

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  portal: z.enum(["patient", "admin"]).default("patient"),
});

export async function POST(req: NextRequest) {
  try {
    const raw = await req.json();
    const parsed = LoginSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please provide a valid email and password." },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase().trim();
    const { password, portal } = parsed.data;

    // Ensure demo Admin account exists for local demonstration
    if (portal === "admin" && email === "admin@aureaocular.com" && password === "DemoAdmin2026!") {
      const adminUser = await prisma.user.upsert({
        where: { email },
        update: { role: "ADMIN" },
        create: { email, name: "Elena Rostova (Clinic Admin)", role: "ADMIN" },
      });
      const token = createSessionToken({
        userId: adminUser.id,
        email: adminUser.email,
        name: adminUser.name,
        role: "ADMIN",
      });
      await recordAudit(adminUser.id, "AUTH_LOGIN", "ADMIN_PORTAL");
      const res = NextResponse.json({ ok: true, role: "ADMIN" });
      res.cookies.set(SESSION_COOKIE, token, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      return res;
    }

    // Patient login (supports seeded demo patient & any registered patient)
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    if (portal === "admin" && !["ADMIN", "DOCTOR", "COORDINATOR"].includes(user.role)) {
      return NextResponse.json(
        { error: "Access denied. Staff role required." },
        { status: 403 }
      );
    }

    const role = user.role as SessionPayload["role"];
    const token = createSessionToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      role,
    });

    await recordAudit(user.id, "AUTH_LOGIN", portal.toUpperCase());

    const res = NextResponse.json({ ok: true, role });
    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Unable to sign in." }, { status: 500 });
  }
}
