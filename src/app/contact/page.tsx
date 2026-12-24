import { Clock, MapPin, PhoneCall } from "lucide-react";
import { ContactFormClient } from "@/components/contact/ContactFormClient";

export const metadata = {
  title: "Contact & Location",
  description:
    "Reach Aurea Ocular Institute's Meridian Flagship Pavilion, hours, urgent ocular line, and online enquiry form.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12 max-w-3xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">
          Contact &amp; Pavilion Location
        </p>
        <h1 className="font-serif text-5xl font-medium text-ink">
          We&apos;re Here to Help
        </h1>
        <p className="text-base text-ink-secondary">
          Connect with our patient coordination team for scheduling, insurance
          questions, or directions to our glare-free pavilion.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-hairline bg-surface p-6 space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 text-indigo" />
              <div>
                <h2 className="font-serif text-xl font-semibold text-ink">
                  Meridian Flagship Pavilion
                </h2>
                <p className="mt-1 text-sm text-ink-secondary">
                  420 Meridian Avenue, Suite 800
                  <br />
                  Zurich-Inspired Medical District (Demo Address)
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 border-t border-hairline pt-4">
              <Clock className="mt-1 h-5 w-5 text-amber" />
              <div>
                <p className="text-sm font-semibold text-ink">Clinic Hours</p>
                <p className="text-sm text-ink-secondary">
                  Monday – Saturday · 08:00 – 19:00
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 border-t border-hairline pt-4">
              <PhoneCall className="mt-1 h-5 w-5 text-crimson" />
              <div>
                <p className="text-sm font-semibold text-crimson">
                  Urgent Ocular Triage Line
                </p>
                <p className="font-mono text-sm text-ink">
                  +1 (800) 555-0194 (Demo)
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactFormClient />
        </div>
      </div>
    </div>
  );
}
