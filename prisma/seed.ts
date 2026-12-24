import { PrismaClient } from "@prisma/client";
import { SPECIALISTS, TREATMENTS } from "../src/lib/clinical-data";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Aurea Ocular Institute (Phase 5 Booking & Availability)...");

  // 1. Flagship Location
  const flagship = await prisma.location.upsert({
    where: { id: "loc-meridian" },
    update: {},
    create: {
      id: "loc-meridian",
      name: "Meridian Flagship Pavilion",
      address: "420 Meridian Avenue, Suite 800",
      city: "Zurich-Inspired Medical District",
      phone: "+1 (800) 555-0194",
      hours: "Mon–Sat · 08:00–19:00",
    },
  });

  // 2. Seed all 4 Specialists + Availability Rules (Mon-Sat)
  for (const doc of SPECIALISTS) {
    const email = `${doc.slug}@aureaocular.com`;
    const user = await prisma.user.upsert({
      where: { email },
      update: { name: doc.name },
      create: {
        email,
        name: doc.name,
        role: "DOCTOR",
      },
    });

    const specialist = await prisma.specialistProfile.upsert({
      where: { slug: doc.slug },
      update: {
        title: doc.title,
        subSpecialties: JSON.stringify(doc.subSpecialties),
        credentials: doc.credentials,
        yearsExp: doc.yearsExp,
        bio: doc.bio,
        languages: JSON.stringify(doc.languages),
      },
      create: {
        userId: user.id,
        slug: doc.slug,
        title: doc.title,
        subSpecialties: JSON.stringify(doc.subSpecialties),
        credentials: doc.credentials,
        yearsExp: doc.yearsExp,
        bio: doc.bio,
        languages: JSON.stringify(doc.languages),
        isAcceptingNew: true,
      },
    });

    const existingRules = await prisma.availabilityRule.count({
      where: { specialistId: specialist.id },
    });

    if (existingRules === 0) {
      // Monday (1) through Saturday (6), 09:00 - 17:00
      for (const dayOfWeek of [1, 2, 3, 4, 5, 6]) {
        await prisma.availabilityRule.create({
          data: {
            specialistId: specialist.id,
            locationId: flagship.id,
            dayOfWeek,
            startTime: "09:00",
            endTime: "17:00",
            isBlocked: false,
          },
        });
      }
    }
  }

  // 3. Seed all 8 Services
  for (const t of TREATMENTS) {
    await prisma.serviceType.upsert({
      where: { slug: t.slug },
      update: {
        name: t.name,
        category: t.category.toUpperCase(),
        requiresDilation: t.requiresDilation,
        basePriceRange: t.priceRange,
        summary: t.summary,
      },
      create: {
        slug: t.slug,
        name: t.name,
        category: t.category.toUpperCase(),
        durationMinutes: t.requiresDilation ? 45 : 30,
        requiresDilation: t.requiresDilation,
        basePriceRange: t.priceRange,
        summary: t.summary,
        prepInstructions: t.requiresDilation
          ? "Pupil dilation is expected for this visit. Please bring sunglasses and arrange a ride home."
          : "No dilation required. Please bring your current glasses, contact lens box, and medication list.",
      },
    });
  }

  console.log("Phase 5 seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
