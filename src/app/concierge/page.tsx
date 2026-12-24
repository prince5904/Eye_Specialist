import { AIConciergeWidget } from "@/components/concierge/AIConciergeWidget";

export const metadata = {
  title: "AI Eye Care Concierge",
  description:
    "Ask Aurea Ocular Institute's AI clinic receptionist about services, doctors, preparation, and appointment booking.",
};

export default function ConciergePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <div className="mb-8 space-y-2">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">
          24/7 Intelligent Clinic Receptionist
        </p>
        <h1 className="font-serif text-5xl font-medium text-ink">
          AI Eye Care Concierge
        </h1>
        <p className="text-base text-ink-secondary">
          Ask questions in any language about our departments, specialists,
          visit preparation, or booking. Built with strict medical safety
          guardrails.
        </p>
      </div>

      <AIConciergeWidget embedded />
    </div>
  );
}
