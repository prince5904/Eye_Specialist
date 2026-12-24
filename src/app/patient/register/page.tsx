"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserPlus } from "lucide-react";

export default function PatientRegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Registration failed.");
        return;
      }
      router.push("/patient/dashboard");
      router.refresh();
    } catch {
      setError("Network error while creating account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-3xl border border-hairline bg-surface p-8 shadow-sm"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-amber">
            Patient Registration
          </p>
          <h1 className="mt-1 font-serif text-3xl font-medium text-ink">
            Create Your Portal Account
          </h1>
          <p className="mt-1 text-xs text-ink-secondary">
            Already registered?{" "}
            <Link href="/patient/login" className="font-semibold text-indigo hover:underline">
              Sign in
            </Link>
          </p>
        </div>

        {error && (
          <p role="alert" className="rounded-xl border border-crimson bg-crimson-soft px-3.5 py-2.5 text-xs font-medium text-crimson">
            {error}
          </p>
        )}

        <div>
          <label htmlFor="r-name" className="block text-xs font-semibold text-ink">Full Name</label>
          <input id="r-name" required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 h-11 w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 text-sm" />
        </div>
        <div>
          <label htmlFor="r-email" className="block text-xs font-semibold text-ink">Email Address</label>
          <input id="r-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 h-11 w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 text-sm" />
        </div>
        <div>
          <label htmlFor="r-phone" className="block text-xs font-semibold text-ink">Phone Number</label>
          <input id="r-phone" required value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1 h-11 w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 text-sm" />
        </div>
        <div>
          <label htmlFor="r-pass" className="block text-xs font-semibold text-ink">Password (min 8 chars)</label>
          <input id="r-pass" type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 h-11 w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 text-sm" />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-indigo px-6 py-3 text-sm font-medium text-ink-inverse hover:bg-indigo-hover disabled:opacity-50"
        >
          <UserPlus className="h-4 w-4" />
          <span>{loading ? "Creating Account..." : "Create Account"}</span>
        </button>
      </form>
    </div>
  );
}
