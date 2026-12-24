"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, ShieldCheck } from "lucide-react";

export default function PatientLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("david.chen@example.com");
  const [password, setPassword] = useState("DemoPatient2026!");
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
        body: JSON.stringify({ email, password, portal: "patient" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Sign in failed.");
        return;
      }
      router.push("/patient/dashboard");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto grid max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-hairline bg-surface shadow-sm my-14 lg:grid-cols-2">
      <div className="flex flex-col justify-between bg-chamber p-10 text-ink-inverse">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-amber">
            <ShieldCheck className="h-4 w-4" />
            Encrypted Patient Access
          </span>
          <h1 className="mt-4 font-serif text-4xl font-medium">
            Your Vision Care, Unified.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-inverse/75">
            Access upcoming appointments, visit preparation instructions,
            annotated OCT retinal scans, and prescriptions securely.
          </p>
        </div>
        <div className="mt-8 rounded-xl border border-ink-inverse/15 bg-chamber-elevated p-4 font-mono text-xs text-ink-inverse/80">
          <p className="text-amber">Demo Patient Credentials:</p>
          <p className="mt-1">david.chen@example.com / DemoPatient2026!</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 p-8 sm:p-10">
        <div>
          <h2 className="font-serif text-3xl font-medium text-ink">
            Patient Sign In
          </h2>
          <p className="mt-1 text-sm text-ink-secondary">
            New to Aurea Ocular?{" "}
            <Link href="/patient/register" className="font-semibold text-indigo hover:underline">
              Create an account
            </Link>
          </p>
        </div>

        {error && (
          <p role="alert" className="rounded-xl border border-crimson bg-crimson-soft px-3.5 py-2.5 text-xs font-medium text-crimson">
            {error}
          </p>
        )}

        <div>
          <label htmlFor="p-email" className="block text-xs font-semibold text-ink">
            Email Address
          </label>
          <input
            id="p-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 text-sm"
          />
        </div>
        <div>
          <label htmlFor="p-pass" className="block text-xs font-semibold text-ink">
            Password
          </label>
          <input
            id="p-pass"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-indigo px-6 py-3 text-sm font-medium text-ink-inverse hover:bg-indigo-hover disabled:opacity-50"
        >
          <Lock className="h-4 w-4" />
          <span>{loading ? "Signing In..." : "Sign In to Portal"}</span>
        </button>
      </form>
    </div>
  );
}
