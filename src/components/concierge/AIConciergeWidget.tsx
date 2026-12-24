"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  MessageSquare,
  PhoneCall,
  RefreshCw,
  Send,
  Sparkles,
  X,
} from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  urgencyLevel?: "ROUTINE" | "URGENT";
  actions?: { label: string; href: string }[];
}

const SUGGESTED_PROMPTS = [
  "What are your clinic hours & location?",
  "How do I prepare for a LASIK evaluation?",
  "Which specialists handle cataracts?",
  "I have sudden flashes of light in my eye",
];

export function AIConciergeWidget({
  embedded = false,
}: {
  embedded?: boolean;
}) {
  const [open, setOpen] = useState(embedded);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sessionToken, setSessionToken] = useState<string | undefined>();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Welcome to Aurea Ocular Institute. I am your AI Eye Care Concierge. Ask about our services, specialists, visit preparation, or booking—I am here to assist in any language.",
      actions: [
        { label: "Book Consultation", href: "/book" },
        { label: "Explore Services", href: "/services" },
      ],
    },
  ]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/concierge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          sessionToken,
          history: nextHistory
            .filter((m) => m.id !== "welcome")
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Unable to get a response.");
        return;
      }
      if (data.sessionToken) setSessionToken(data.sessionToken);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: data.reply,
          urgencyLevel: data.urgencyLevel,
          actions: data.suggestedActions,
        },
      ]);
    } catch {
      setError("Connection interrupted. Please retry or call +1 (800) 555-0194.");
    } finally {
      setLoading(false);
    }
  };

  const panel = (
    <div
      className={`flex flex-col overflow-hidden bg-surface text-ink ${
        embedded
          ? "h-[640px] rounded-3xl border border-hairline-strong shadow-sm"
          : "fixed bottom-4 right-4 z-50 h-[min(620px,85vh)] w-[min(420px,calc(100vw-2rem))] rounded-3xl border border-hairline-strong shadow-2xl"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between bg-indigo px-5 py-4 text-ink-inverse">
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-4 w-4 text-amber" aria-hidden="true" />
          <div>
            <p className="font-serif text-lg font-semibold leading-none">
              Aurea AI Concierge
            </p>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-inverse/75">
              Clinic Receptionist · Multilingual
            </p>
          </div>
        </div>
        {!embedded && (
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close AI Concierge"
            className="rounded-full p-1.5 text-ink-inverse/80 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Non-Diagnostic Safety Banner */}
      <div className="border-b border-hairline bg-subtle px-4 py-2 font-mono text-[10px] text-ink-secondary">
        Educational clinic guidance only—not medical diagnosis or prescription.
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto bg-canvas p-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col ${
              m.role === "user" ? "items-end" : "items-start"
            }`}
          >
            <div
              className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                m.role === "user"
                  ? "rounded-br-sm bg-indigo text-ink-inverse"
                  : m.urgencyLevel === "URGENT"
                  ? "rounded-bl-sm border border-crimson bg-crimson-soft text-crimson"
                  : "rounded-bl-sm border border-hairline bg-surface text-ink"
              }`}
            >
              {m.urgencyLevel === "URGENT" && (
                <p className="mb-1.5 inline-flex items-center gap-1.5 font-semibold">
                  <AlertTriangle className="h-4 w-4" />
                  Urgent Medical Attention Advised
                </p>
              )}
              <p>{m.content}</p>
            </div>

            {m.actions && m.actions.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {m.actions.map((act) => (
                  <Link
                    key={act.label}
                    href={act.href}
                    onClick={() => !embedded && setOpen(false)}
                    className="inline-flex items-center gap-1 rounded-full border border-hairline-strong bg-surface px-3 py-1 font-mono text-[11px] font-medium text-indigo hover:border-indigo"
                  >
                    <span>{act.label}</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="inline-flex items-center gap-2 rounded-2xl border border-hairline bg-surface px-4 py-2.5 font-mono text-xs text-ink-muted">
            <span className="h-2 w-2 animate-pulse rounded-full bg-amber" />
            <span>Aurea Concierge is typing...</span>
          </div>
        )}

        {error && (
          <div className="flex items-center justify-between gap-2 rounded-xl border border-crimson bg-crimson-soft/60 px-3 py-2 text-xs text-crimson">
            <span>{error}</span>
            <button
              type="button"
              onClick={() => setError(null)}
              className="inline-flex items-center gap-1 font-semibold underline"
            >
              <RefreshCw className="h-3 w-3" /> Dismiss
            </button>
          </div>
        )}
      </div>

      {/* Suggested Prompts */}
      <div className="flex gap-1.5 overflow-x-auto border-t border-hairline bg-surface px-3 py-2">
        {SUGGESTED_PROMPTS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => sendMessage(p)}
            className="shrink-0 rounded-full border border-hairline bg-canvas px-3 py-1 text-[11px] text-ink-secondary hover:border-indigo hover:text-indigo"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Input + Human Contact */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="border-t border-hairline bg-surface p-3"
      >
        <div className="flex items-center gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about services, doctors, or booking..."
            aria-label="Message AI Eye Care Concierge"
            className="h-10 flex-1 rounded-full border border-hairline-strong bg-canvas px-4 text-sm text-ink placeholder:text-ink-muted"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            aria-label="Send message"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-indigo text-ink-inverse hover:bg-indigo-hover disabled:opacity-40"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-2 flex items-center justify-between px-1 text-[11px] text-ink-muted">
          <Link
            href="/contact"
            onClick={() => !embedded && setOpen(false)}
            className="inline-flex items-center gap-1 font-medium text-indigo hover:underline"
          >
            <PhoneCall className="h-3 w-3" />
            Transfer to Human Team
          </Link>
          <span className="font-mono text-[10px]">Gemini-Ready</span>
        </div>
      </form>
    </div>
  );

  if (embedded) return panel;

  return (
    <>
      {open ? (
        panel
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Aurea AI Eye Care Concierge"
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-indigo px-5 py-3.5 text-sm font-medium text-ink-inverse shadow-2xl ring-2 ring-amber/40 transition-transform hover:scale-105 hover:bg-indigo-hover"
        >
          <MessageSquare className="h-4 w-4 text-amber" aria-hidden="true" />
          <span>AI Concierge</span>
        </button>
      )}
    </>
  );
}
