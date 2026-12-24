"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@aureaocular.com");
  const [password, setPassword] = useState("DemoAdmin2026!");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, portal: "admin" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Authentication failed.");
        return;
      }
      router.push("/admin/dashboard");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <form
        onSubmit={handleSubmit}
        className="space-y-5 overflow-hidden rounded-3xl border border-hairline bg-surface shadow-sm"
      >
        <div className="bg-indigo px-8 py-6 text-ink-inverse">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-amber">
            <ShieldCheck className="h-3.5 w-3.5" />
            Role-Based Staff Access
          </span>
          <h1 className="mt-2 font-serif text-3xl font-medium">
            Clinic Administration
          </h1>
        </div>

        <div className="space-y-4 p-8 pt-4">
          {error && (
            <p role="alert" className="rounded-xl border border-crimson bg-crimson-soft px-3.5 py-2.5 text-xs font-medium text-crimson">
              {error}
            </p>
          )}
          <div>
            <label htmlFor="a-email" className="block text-xs font-semibold text-ink">Staff Email</label>
            <input id="a-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 h-11 w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 text-sm" />
          </div>
          <div>
            <label htmlFor="a-pass" className="block text-xs font-semibold text-ink">Password</label>
            <input id="a-pass" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 h-11 w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 text-sm" />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-indigo px-6 py-3 text-sm font-medium text-ink-inverse hover:bg-indigo-hover disabled:opacity-50"
          >
            {loading ? "Verifying..." : "Sign In to Admin"}
          </button>
          <p className="rounded-xl bg-subtle p-3 font-mono text-[10px] text-ink-secondary">
            Demo Admin: admin@aureaocular.com / DemoAdmin2026!
          </p>
        </div>
      </form>
    </div>
  );
}
