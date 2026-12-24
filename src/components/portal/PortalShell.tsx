"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Calendar,
  FileText,
  LayoutDashboard,
  LogOut,
  User,
} from "lucide-react";

const LINKS = [
  { href: "/patient/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/patient/appointments", label: "Appointments", icon: Calendar },
  { href: "/patient/reports", label: "Reports & Rx", icon: FileText },
  { href: "/patient/profile", label: "Profile", icon: User },
];

export function PortalShell({
  userName,
  children,
}: {
  userName: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/patient/login");
    router.refresh();
  };

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8">
      <aside className="lg:col-span-3">
        <div className="sticky top-28 rounded-2xl border border-hairline bg-surface p-5">
          <div className="border-b border-hairline pb-4">
            <p className="font-mono text-[10px] uppercase tracking-widest text-teal">
              Patient Portal
            </p>
            <p className="mt-1 font-serif text-xl font-semibold text-ink">
              {userName}
            </p>
          </div>
          <nav aria-label="Patient Portal Navigation" className="mt-4 space-y-1">
            {LINKS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-indigo text-ink-inverse"
                      : "text-ink-secondary hover:bg-subtle hover:text-ink"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={logout}
            className="mt-6 flex w-full items-center gap-2 rounded-xl border border-hairline px-3.5 py-2.5 text-xs font-semibold text-ink-secondary hover:border-crimson hover:text-crimson"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>
      <div className="lg:col-span-9">{children}</div>
    </div>
  );
}
