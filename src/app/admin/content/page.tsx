import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";
import { JOURNAL_ARTICLES } from "@/lib/clinical-data";

export default async function AdminContentPage() {
  const session = await requireRole(["ADMIN", "COORDINATOR"], "/admin/login");
  const services = await prisma.serviceType.findMany({ orderBy: { name: "asc" } });

  return (
    <AdminShell userName={session.name} role={session.role}>
      <div className="space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-amber">
            CMS &amp; Service Catalog
          </p>
          <h1 className="mt-1 font-serif text-4xl font-medium text-ink">
            Content &amp; Service Management
          </h1>
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-hairline bg-surface p-6">
            <h2 className="font-serif text-2xl font-semibold text-ink">
              Active Services ({services.length})
            </h2>
            <ul className="mt-4 divide-y divide-hairline text-sm">
              {services.map((s) => (
                <li key={s.id} className="flex justify-between py-2.5">
                  <span className="font-medium text-ink">{s.name}</span>
                  <span className="font-mono text-xs text-ink-muted">{s.durationMinutes}m</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-hairline bg-surface p-6">
            <h2 className="font-serif text-2xl font-semibold text-ink">
              Journal Articles ({JOURNAL_ARTICLES.length})
            </h2>
            <ul className="mt-4 divide-y divide-hairline text-sm">
              {JOURNAL_ARTICLES.map((a) => (
                <li key={a.slug} className="py-2.5">
                  <p className="font-medium text-ink">{a.title}</p>
                  <p className="font-mono text-xs text-ink-muted">{a.category} · {a.date}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
