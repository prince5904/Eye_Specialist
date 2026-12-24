import React from "react";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-hairline bg-surface text-ink">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <div>
              <p className="font-serif text-xl font-semibold tracking-wide text-ink">
                AUREA OCULAR
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
                Ophthalmology Institute
              </p>
            </div>
            <p className="text-sm leading-relaxed text-ink-secondary">
              Precision ophthalmology, diagnostic clarity, and architectural
              calm. Dedicated to refractive surgery, cataract innovation,
              retinal care, and lifelong ocular health.
            </p>
            <p className="font-mono text-xs text-ink-muted">
              Swiss Clinical Daylight Design System · WCAG 2.2 AA/AAA
            </p>
          </div>

          {/* Clinical Departments */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-ink-muted">
              Clinical Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
              <li>
                <Link href="/conditions/smile-pro" className="hover:text-indigo">
                  SMILE Pro &amp; LASIK
                </Link>
              </li>
              <li>
                <Link href="/conditions/cataract-iol" className="hover:text-indigo">
                  Cataract &amp; Premium IOLs
                </Link>
              </li>
              <li>
                <Link href="/conditions/retinal-care" className="hover:text-indigo">
                  Retina &amp; Macular Care
                </Link>
              </li>
              <li>
                <Link href="/conditions/glaucoma" className="hover:text-indigo">
                  Glaucoma Management
                </Link>
              </li>
            </ul>
          </div>

          {/* Patient Experience */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-ink-muted">
              Patients &amp; Clinic
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
              <li>
                <Link href="/book" className="hover:text-indigo">
                  Book a Consultation
                </Link>
              </li>
              <li>
                <Link href="/patient/login" className="hover:text-indigo">
                  Patient Portal
                </Link>
              </li>
              <li>
                <Link href="/concierge" className="hover:text-indigo">
                  AI Ocular Concierge
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="hover:text-indigo">
                  Clinic Administration
                </Link>
              </li>
            </ul>
          </div>

          {/* Institute Locations */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-ink-muted">
              Flagship Institute
            </h3>
            <address className="mt-4 not-italic text-sm leading-relaxed text-ink-secondary">
              420 Meridian Avenue, Suite 800
              <br />
              Zurich-Inspired Medical Pavilion
              <br />
              Mon – Sat · 08:00 – 19:00
            </address>
            <p className="mt-3 font-mono text-xs text-ink">
              Urgent Ocular Line: +1 (800) 555-0194
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            © 2026 Aurea Ocular Institute. All rights
            reserved. AI Concierge provides educational guidance only—not
            medical diagnosis.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-ink">
              Privacy &amp; HIPAA
            </Link>
            <Link href="/terms" className="hover:text-ink">
              Terms
            </Link>
            <Link href="/accessibility" className="hover:text-ink">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
