"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  Calendar,
  FileEdit,
  Inbox,
  LayoutDashboard,
  LogOut,
  Settings,
  Stethoscope,
  Users,
} from "lucide-react";

const LINKS = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/appointments", label: "Appointments", icon: Calendar },
  { href: "/admin/doctors", label: "Doctors", icon: Stethoscope },
  { href: "/admin/patients", label: "Patients", icon: Users },
  { href: "/admin/enquiries", label: "AI Enquiries", icon: Inbox },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/content", label: "Content", icon: FileEdit },
  { href: "/admin/settings", label: "Settings & Audit", icon: Settings },
];

export function AdminShell({
  userName,
  role,
  children,
}: {
  userName: string;
  role: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8">
      <aside className="lg:col-span-3 xl:col-span-2">
        <div className="sticky top-28 rounded-2xl border border-hairline bg-surface p-4">
          <div className="border-b border-hairline pb-4">
            <span className="rounded-full bg-indigo px-2.5 py-0.5 font-mono text-[10px] uppercase text-ink-inverse">
              {role}
            </span>
            <p className="mt-2 font-serif text-lg font-semibold text-ink">
              {userName}
            </p>
          </div>
          <nav aria-label="Admin Navigation" className="mt-4 space-y-1">
            {LINKS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                    active
                      ? "bg-indigo text-ink-inverse"
                      : "text-ink-secondary hover:bg-subtle hover:text-ink"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={logout}
            className="mt-6 flex w-full items-center gap-2 rounded-xl border border-hairline px-3 py-2 text-xs font-semibold text-ink-secondary hover:border-crimson hover:text-crimson"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>
      <div className="lg:col-span-9 xl:col-span-10">{children}</div>
    </div>
  );
}
