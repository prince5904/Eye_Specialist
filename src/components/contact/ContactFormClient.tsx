"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function ContactFormClient() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("General Consultation");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-teal/40 bg-teal-soft/40 p-8 text-center">
        <CheckCircle2 className="mx-auto h-8 w-8 text-teal" />
        <h3 className="mt-3 font-serif text-2xl font-semibold text-ink">
          Enquiry Received (Demo)
        </h3>
        <p className="mt-2 text-sm text-ink-secondary">
          Thank you, {name}. Our patient coordination team typically responds
          within one business day.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setMessage("");
          }}
          className="mt-5 rounded-full border border-hairline-strong bg-surface px-5 py-2 text-xs font-semibold text-ink"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-hairline bg-surface p-6 sm:p-8"
    >
      <div>
        <label htmlFor="contact-name" className="block text-xs font-semibold text-ink">
          Full Name
        </label>
        <input
          id="contact-name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1.5 h-11 w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 text-sm text-ink"
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="block text-xs font-semibold text-ink">
          Email Address
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 h-11 w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 text-sm text-ink"
        />
      </div>
      <div>
        <label htmlFor="contact-topic" className="block text-xs font-semibold text-ink">
          Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-1.5 h-11 w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 text-sm text-ink"
        >
          <option>General Consultation</option>
          <option>LASIK / Refractive Enquiry</option>
          <option>Cataract &amp; IOL Information</option>
          <option>Insurance &amp; Billing</option>
        </select>
      </div>
      <div>
        <label htmlFor="contact-msg" className="block text-xs font-semibold text-ink">
          Message
        </label>
        <textarea
          id="contact-msg"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-hairline-strong bg-canvas p-3.5 text-sm text-ink"
        />
      </div>
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-indigo px-6 py-3 text-sm font-medium text-ink-inverse hover:bg-indigo-hover"
      >
        <Send className="h-4 w-4" />
        <span>Send Enquiry</span>
      </button>
    </form>
  );
}
