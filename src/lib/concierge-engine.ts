import { SPECIALISTS, TREATMENTS } from "@/lib/clinical-data";

export interface ConciergeAction {
  label: string;
  href: string;
}

export interface ConciergeResponse {
  reply: string;
  urgencyLevel: "ROUTINE" | "URGENT";
  redFlags: string[];
  suggestedActions: ConciergeAction[];
}

const RED_FLAG_PATTERNS: { label: string; regex: RegExp }[] = [
  { label: "Sudden vision loss", regex: /sudden(ly)?\s+(lost|loss|blind|cannot\s+see|can't\s+see)/i },
  { label: "Dark curtain or shadow", regex: /(curtain|veil|dark\s+shadow)\s+(over|in|across)\s+(my\s+)?(vision|eye)/i },
  { label: "Sudden flashes of light", regex: /(sudden|new)?\s*flash(es|ing)?\s*(of\s+light)?/i },
  { label: "Sudden shower of floaters", regex: /(sudden|new|shower\s+of|many)\s+floaters?/i },
  { label: "Eye trauma or chemical splash", regex: /(chemical|bleach|acid|burn|hit\s+in\s+the\s+eye|eye\s+injury|trauma|penetrat)/i },
  { label: "Severe sudden eye pain", regex: /(severe|intense|excruciating)\s+(eye\s+)?pain/i },
];

export function detectUrgentRedFlags(text: string): string[] {
  const hits: string[] = [];
  for (const item of RED_FLAG_PATTERNS) {
    if (item.regex.test(text)) hits.push(item.label);
  }
  return hits;
}

function buildClinicKnowledgePrompt(): string {
  const servicesList = TREATMENTS.map(
    (t) =>
      `- ${t.name} (/services/${t.slug}): ${t.summary} Duration: ${t.duration}. Dilation: ${t.requiresDilation ? "Yes" : "No"}.`
  ).join("\n");

  const doctorsList = SPECIALISTS.map(
    (d) =>
      `- ${d.name} (/doctors/${d.slug}): ${d.title}. Specialties: ${d.subSpecialties.join(", ")}. Languages: ${d.languages.join(", ")}.`
  ).join("\n");

  return `You are the Aurea Ocular Institute AI Eye Care Concierge — a calm, refined clinic receptionist.

STRICT MEDICAL SAFETY RULES:
1. NEVER claim to diagnose any eye condition.
2. NEVER prescribe medication or eye drops.
3. NEVER recommend surgery as a personal treatment decision.
4. NEVER claim that a symptom is harmless.
5. If a visitor describes urgent symptoms (sudden vision loss, flashes, new floaters, curtain over vision, trauma, severe pain), immediately direct them to urgent in-person ophthalmic evaluation and our urgent line +1 (800) 555-0194.
6. NEVER invent clinic information, awards, or credentials outside the verified data below.
7. Respond in the same language the visitor uses (multilingual support).
8. Keep responses concise, warm, and clearly note your non-diagnostic role when discussing symptoms.

CLINIC DETAILS:
- Name: Aurea Ocular Institute — Meridian Flagship Pavilion
- Address: 420 Meridian Avenue, Suite 800 (Demo Address)
- Hours: Monday–Saturday, 08:00–19:00 (Closed Sunday)
- Urgent Line: +1 (800) 555-0194
- Booking: /book

AVAILABLE SERVICES:
${servicesList}

SPECIALISTS:
${doctorsList}`;
}

function deterministicFallbackReply(message: string): ConciergeResponse {
  const lower = message.toLowerCase();

  if (lower.includes("hour") || lower.includes("open") || lower.includes("location") || lower.includes("address")) {
    return {
      reply:
        "Aurea Ocular Institute's Meridian Flagship Pavilion is located at 420 Meridian Avenue, Suite 800, open Monday through Saturday from 08:00 to 19:00. Complimentary valet parking is available for dilated patients.",
      urgencyLevel: "ROUTINE",
      redFlags: [],
      suggestedActions: [
        { label: "Contact & Directions", href: "/contact" },
        { label: "Book Consultation", href: "/book" },
      ],
    };
  }

  if (lower.includes("lasik") || lower.includes("smile") || lower.includes("glasses")) {
    return {
      reply:
        "We offer LASIK & Laser Vision Correction candidacy evaluations (45 minutes, including 3D corneal tomography). Please remove soft contact lenses 48 hours prior to your evaluation. Note that I provide clinic information only—an ophthalmologist will determine personal candidacy.",
      urgencyLevel: "ROUTINE",
      redFlags: [],
      suggestedActions: [
        { label: "Explore LASIK & Vision Correction", href: "/services/lasik-vision-correction" },
        { label: "Book Evaluation", href: "/book" },
      ],
    };
  }

  if (lower.includes("cataract") || lower.includes("glare") || lower.includes("halo") || lower.includes("cloudy")) {
    return {
      reply:
        "Our Cataract Care & Lens Evaluation (60 minutes) includes optical biometry and a calm walkthrough of intraocular lens options with our specialists. Pupil dilation is expected, so please arrange a ride home.",
      urgencyLevel: "ROUTINE",
      redFlags: [],
      suggestedActions: [
        { label: "Explore Cataract Care", href: "/services/cataract-care" },
        { label: "Try Vision Simulator", href: "/vision-experience" },
        { label: "Book Consultation", href: "/book" },
      ],
    };
  }

  if (lower.includes("doctor") || lower.includes("specialist") || lower.includes("surgeon")) {
    return {
      reply:
        "Our demonstration specialist team includes Dr. Clara Vance (Cornea & Refractive), Dr. Kenji Sato (Retina & Diagnostics), Dr. Amara Okafor (Cataract & Pediatric), and Dr. Lukas Lindner (Glaucoma & Optic Nerve). You can filter by specialty or language in our Doctor Directory.",
      urgencyLevel: "ROUTINE",
      redFlags: [],
      suggestedActions: [
        { label: "Browse Doctor Directory", href: "/doctors" },
        { label: "Book Consultation", href: "/book" },
      ],
    };
  }

  if (lower.includes("dry") || lower.includes("burn") || lower.includes("screen")) {
    return {
      reply:
        "Our Dry Eye & Ocular Surface Therapy evaluation (40 minutes, no dilation required) assesses tear-film stability and meibomian gland health to help address screen fatigue and irritation.",
      urgencyLevel: "ROUTINE",
      redFlags: [],
      suggestedActions: [
        { label: "Explore Dry Eye Treatment", href: "/services/dry-eye-treatment" },
        { label: "Book Consultation", href: "/book" },
      ],
    };
  }

  return {
    reply:
      "I can help you explore Aurea Ocular's 8 eye care departments, check doctor profiles, review visit preparation instructions, or guide you into online appointment booking. Please note I am an AI clinic receptionist and cannot diagnose conditions or prescribe treatment.",
    urgencyLevel: "ROUTINE",
    redFlags: [],
    suggestedActions: [
      { label: "Explore All Services", href: "/services" },
      { label: "Book Consultation", href: "/book" },
      { label: "Speak to Human Team", href: "/contact" },
    ],
  };
}

export async function generateConciergeReply(
  message: string,
  history: { role: "user" | "assistant"; content: string }[]
): Promise<ConciergeResponse> {
  // 1. Deterministic Medical Safety Red-Flag Gate (runs BEFORE any LLM)
  const redFlags = detectUrgentRedFlags(message);
  if (redFlags.length > 0) {
    return {
      reply:
        "IMPORTANT: The symptoms you described can require urgent, same-day in-person evaluation by an ophthalmologist. I cannot diagnose medical emergencies—please call our Urgent Ocular Triage Line immediately at +1 (800) 555-0194 or proceed to your nearest eye emergency department.",
      urgencyLevel: "URGENT",
      redFlags,
      suggestedActions: [
        { label: "Call Urgent Line (+1 800-555-0194)", href: "tel:+18005550194" },
        { label: "Clinic Location & Contact", href: "/contact" },
      ],
    };
  }

  // 2. Secure Server-Side Gemini API Integration (when GEMINI_API_KEY is configured)
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    try {
      const contents = [
        ...history.slice(-6).map((h) => ({
          role: h.role === "assistant" ? "model" : "user",
          parts: [{ text: h.content }],
        })),
        { role: "user", parts: [{ text: message }] },
      ];

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: buildClinicKnowledgePrompt() }] },
            contents,
            generationConfig: { temperature: 0.3, maxOutputTokens: 350 },
          }),
        }
      );

      if (res.ok) {
        const json = await res.json();
        const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (typeof text === "string" && text.trim()) {
          return {
            reply: text.trim(),
            urgencyLevel: "ROUTINE",
            redFlags: [],
            suggestedActions: [
              { label: "Book Consultation", href: "/book" },
              { label: "Explore Services", href: "/services" },
            ],
          };
        }
      }
    } catch (err) {
      console.error("Gemini API error, using grounded fallback:", err);
    }
  }

  // 3. Grounded Clinic Receptionist Fallback (zero hallucination)
  return deterministicFallbackReply(message);
}
