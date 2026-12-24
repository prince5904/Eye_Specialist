import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const [services, specialists, locations] = await Promise.all([
      prisma.serviceType.findMany({ orderBy: { name: "asc" } }),
      prisma.specialistProfile.findMany({
        where: { isAcceptingNew: true },
        include: { user: { select: { name: true, email: true } } },
        orderBy: { yearsExp: "desc" },
      }),
      prisma.location.findMany(),
    ]);

    return NextResponse.json({
      services,
      specialists: specialists.map((s) => ({
        id: s.id,
        slug: s.slug,
        name: s.user.name,
        title: s.title,
        yearsExp: s.yearsExp,
        subSpecialties: JSON.parse(s.subSpecialties) as string[],
      })),
      locations,
    });
  } catch (error) {
    console.error("Failed to fetch booking options:", error);
    return NextResponse.json(
      { error: "Unable to load clinic booking options." },
      { status: 500 }
    );
  }
}
