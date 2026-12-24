"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Search,
  User,
  XCircle,
} from "lucide-react";

interface ServiceOption {
  id: string;
  slug: string;
  name: string;
  category: string;
  durationMinutes: number;
  requiresDilation: boolean;
  basePriceRange: string;
  prepInstructions: string;
}

interface SpecialistOption {
  id: string;
  slug: string;
  name: string;
  title: string;
  yearsExp: number;
  subSpecialties: string[];
}

interface LocationOption {
  id: string;
  name: string;
  address: string;
}

interface TimeSlot {
  time: string;
  isoStart: string;
  isoEnd: string;
  available: boolean;
}

interface ConfirmedAppointment {
  id: string;
  referenceCode: string;
  startTime: string;
  status: string;
  serviceType: { name: string; prepInstructions: string; durationMinutes: number };
  specialist: { user: { name: string } };
  location: { name: string; address: string };
}

function getNextWeekdayISO(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  if (d.getDay() === 0) d.setDate(d.getDate() + 1); // Skip Sunday
  return d.toISOString().slice(0, 10);
}

export function BookingWizardClient() {
  const [mode, setMode] = useState<"book" | "manage">("book");
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5 | 6 | 7>(1);

  const [services, setServices] = useState<ServiceOption[]>([]);
  const [specialists, setSpecialists] = useState<SpecialistOption[]>([]);
  const [locations, setLocations] = useState<LocationOption[]>([]);
  const [loadingOptions, setLoadingOptions] = useState(true);

  const [serviceId, setServiceId] = useState("");
  const [specialistId, setSpecialistId] = useState("");
  const [date, setDate] = useState("");
  const [minDate, setMinDate] = useState("");
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);

  const [patientName, setPatientName] = useState("");
  const [patientEmail, setPatientEmail] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [whatsappOptIn, setWhatsappOptIn] = useState(true);
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ConfirmedAppointment | null>(null);

  // Manage / History state
  const [lookupQuery, setLookupQuery] = useState("");
  const [history, setHistory] = useState<ConfirmedAppointment[]>([]);
  const [lookupLoading, setLookupLoading] = useState(false);

  useEffect(() => {
    setDate(getNextWeekdayISO());
    setMinDate(new Date().toISOString().slice(0, 10));
    fetch("/api/booking/options")
      .then((r) => r.json())
      .then((data) => {
        setServices(data.services ?? []);
        setSpecialists(data.specialists ?? []);
        setLocations(data.locations ?? []);
      })
      .catch(() => setErrorMsg("Unable to load booking options."))
      .finally(() => setLoadingOptions(false));
  }, []);

  useEffect(() => {
    if (!specialistId || !date || step !== 4) return;
    setLoadingSlots(true);
    setSelectedSlot(null);
    setErrorMsg(null);
    fetch(
      `/api/booking/availability?specialistId=${encodeURIComponent(specialistId)}&date=${encodeURIComponent(date)}&serviceId=${encodeURIComponent(serviceId)}`
    )
      .then((r) => r.json())
      .then((data) => setSlots(data.slots ?? []))
      .catch(() => setErrorMsg("Unable to load available time slots."))
      .finally(() => setLoadingSlots(false));
  }, [specialistId, date, serviceId, step]);

  const selectedService = services.find((s) => s.id === serviceId);
  const selectedSpecialist = specialists.find((s) => s.id === specialistId);
  const defaultLocation = locations[0];

  const handleConfirm = async () => {
    if (!selectedSlot || !defaultLocation) return;
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/booking/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceTypeId: serviceId,
          specialistId,
          locationId: defaultLocation.id,
          isoStart: selectedSlot.isoStart,
          patientName,
          patientEmail,
          patientPhone,
          whatsappOptIn,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error ?? "Booking could not be completed.");
        if (res.status === 409) setStep(4);
        return;
      }
      setConfirmed(data.appointment);
      setStep(7);
    } catch {
      setErrorMsg("Network error while confirming booking.");
    } finally {
      setSubmitting(false);
    }
  };

  const downloadICS = (appt: ConfirmedAppointment) => {
    const start = new Date(appt.startTime)
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}/, "");
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "BEGIN:VEVENT",
      `SUMMARY:Aurea Ocular — ${appt.serviceType.name}`,
      `DTSTART:${start}`,
      `LOCATION:${appt.location.name}, ${appt.location.address}`,
      `DESCRIPTION:Reference ${appt.referenceCode} with ${appt.specialist.user.name}. ${appt.serviceType.prepInstructions}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${appt.referenceCode}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookupQuery.trim()) return;
    setLookupLoading(true);
    setErrorMsg(null);
    const isRef = lookupQuery.trim().toUpperCase().startsWith("AUR-");
    const param = isRef
      ? `reference=${encodeURIComponent(lookupQuery.trim())}`
      : `email=${encodeURIComponent(lookupQuery.trim())}`;
    try {
      const res = await fetch(`/api/booking/appointments?${param}`);
      const data = await res.json();
      setHistory(data.appointments ?? []);
    } catch {
      setErrorMsg("Unable to look up appointments.");
    } finally {
      setLookupLoading(false);
    }
  };

  const handleCancel = async (id: string) => {
    const res = await fetch(`/api/booking/appointments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "CANCEL" }),
    });
    if (res.ok) {
      setHistory((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status: "CANCELLED" } : a))
      );
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Mode Switcher: New Booking vs Manage/History */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full border border-hairline bg-surface p-1">
          <button
            type="button"
            onClick={() => setMode("book")}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
              mode === "book"
                ? "bg-indigo text-ink-inverse"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            New Appointment
          </button>
          <button
            type="button"
            onClick={() => setMode("manage")}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
              mode === "manage"
                ? "bg-indigo text-ink-inverse"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            Manage / History
          </button>
        </div>

        {mode === "book" && (
          <span className="font-mono text-xs uppercase tracking-widest text-amber">
            Step {step} of 7
          </span>
        )}
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-crimson bg-crimson-soft/60 px-4 py-3 text-sm font-medium text-crimson"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {mode === "manage" ? (
        <div className="rounded-3xl border border-hairline bg-surface p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="font-serif text-3xl font-medium text-ink">
              Manage Your Appointments
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Enter your booking reference (e.g., <code className="font-mono">AUR-XXXXXX</code>) or email address to view history or cancel.
            </p>
          </div>
          <form onSubmit={handleLookup} className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                value={lookupQuery}
                onChange={(e) => setLookupQuery(e.target.value)}
                placeholder="AUR-XXXXXX or patient@example.com"
                className="h-12 w-full rounded-xl border border-hairline-strong bg-canvas pl-10 pr-4 text-sm text-ink"
              />
            </div>
            <button
              type="submit"
              disabled={lookupLoading}
              className="rounded-full bg-indigo px-6 py-3 text-sm font-medium text-ink-inverse hover:bg-indigo-hover"
            >
              {lookupLoading ? "Searching..." : "Find Appointments"}
            </button>
          </form>

          {history.length > 0 && (
            <div className="divide-y divide-hairline border-t border-hairline">
              {history.map((appt) => (
                <div
                  key={appt.id}
                  className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-amber">
                        {appt.referenceCode}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                          appt.status === "CANCELLED"
                            ? "bg-crimson-soft text-crimson"
                            : "bg-teal-soft text-teal"
                        }`}
                      >
                        {appt.status}
                      </span>
                    </div>
                    <p className="mt-1 font-serif text-xl font-semibold text-ink">
                      {appt.serviceType.name}
                    </p>
                    <p className="text-xs text-ink-secondary">
                      {appt.specialist.user.name} ·{" "}
                      {new Date(appt.startTime).toUTCString()}
                    </p>
                  </div>
                  {appt.status !== "CANCELLED" && (
                    <button
                      type="button"
                      onClick={() => handleCancel(appt.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-crimson/40 px-4 py-2 text-xs font-semibold text-crimson hover:bg-crimson-soft"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      Cancel Visit
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-3xl border border-hairline bg-surface p-6 shadow-sm sm:p-10">
          {/* Progress Bar */}
          <div className="mb-8 grid grid-cols-7 gap-1.5">
            {[1, 2, 3, 4, 5, 6, 7].map((n) => (
              <div
                key={n}
                className={`h-1.5 rounded-full ${
                  n <= step ? "bg-indigo" : "bg-hairline"
                }`}
              />
            ))}
          </div>

          {loadingOptions ? (
            <p className="py-12 text-center font-mono text-xs text-ink-muted">
              Loading live clinic services &amp; specialist schedules...
            </p>
          ) : (
            <>
              {/* STEP 1: Select Service */}
              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="font-serif text-3xl font-medium text-ink">
                    1. Select Consultation or Service
                  </h2>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {services.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setServiceId(s.id)}
                        aria-pressed={serviceId === s.id}
                        className={`rounded-2xl border p-5 text-left transition-all ${
                          serviceId === s.id
                            ? "border-indigo bg-indigo text-ink-inverse"
                            : "border-hairline bg-canvas text-ink hover:border-indigo"
                        }`}
                      >
                        <p className="font-serif text-xl font-semibold">{s.name}</p>
                        <p className="mt-1 font-mono text-xs opacity-80">
                          {s.durationMinutes} min ·{" "}
                          {s.requiresDilation ? "Dilation" : "No Dilation"}
                        </p>
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      disabled={!serviceId}
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-2 rounded-full bg-indigo px-6 py-3 text-sm font-medium text-ink-inverse disabled:opacity-40"
                    >
                      Continue <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Select Doctor */}
              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="font-serif text-3xl font-medium text-ink">
                    2. Select Your Ophthalmologist
                  </h2>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {specialists.map((doc) => (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => setSpecialistId(doc.id)}
                        aria-pressed={specialistId === doc.id}
                        className={`rounded-2xl border p-5 text-left transition-all ${
                          specialistId === doc.id
                            ? "border-indigo bg-indigo text-ink-inverse"
                            : "border-hairline bg-canvas text-ink hover:border-indigo"
                        }`}
                      >
                        <p className="font-serif text-xl font-semibold">{doc.name}</p>
                        <p className="mt-1 text-xs opacity-85">{doc.title}</p>
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-2 rounded-full border border-hairline-strong px-5 py-2.5 text-sm font-medium"
                    >
                      <ArrowLeft className="h-4 w-4" /> Back
                    </button>
                    <button
                      type="button"
                      disabled={!specialistId}
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-2 rounded-full bg-indigo px-6 py-3 text-sm font-medium text-ink-inverse disabled:opacity-40"
                    >
                      Continue <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Select Date */}
              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="font-serif text-3xl font-medium text-ink">
                    3. Select Appointment Date
                  </h2>
                  <p className="text-sm text-ink-secondary">
                    Meridian Flagship Pavilion is open Monday through Saturday.
                  </p>
                  <input
                    type="date"
                    value={date}
                    min={minDate}
                    onChange={(e) => setDate(e.target.value)}
                    aria-label="Appointment date"
                    className="h-14 w-full max-w-xs rounded-xl border border-hairline-strong bg-canvas px-4 font-mono text-base text-ink"
                  />
                  <div className="flex justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-2 rounded-full border border-hairline-strong px-5 py-2.5 text-sm font-medium"
                    >
                      <ArrowLeft className="h-4 w-4" /> Back
                    </button>
                    <button
                      type="button"
                      disabled={!date}
                      onClick={() => setStep(4)}
                      className="inline-flex items-center gap-2 rounded-full bg-indigo px-6 py-3 text-sm font-medium text-ink-inverse"
                    >
                      Check Available Times <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: Real-Time Available Slots */}
              {step === 4 && (
                <div className="space-y-6">
                  <h2 className="font-serif text-3xl font-medium text-ink">
                    4. Choose an Available Time Slot
                  </h2>
                  <p className="font-mono text-xs text-ink-muted">
                    {selectedSpecialist?.name} · {date}
                  </p>

                  {loadingSlots ? (
                    <p className="py-8 font-mono text-xs text-ink-muted">
                      Checking live doctor schedule...
                    </p>
                  ) : slots.length === 0 ? (
                    <div className="rounded-xl border border-hairline bg-canvas p-6 text-sm text-ink-secondary">
                      No clinic hours scheduled on this date (e.g., Sunday).
                      Please go back and pick another date.
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {slots.map((slot) => (
                        <button
                          key={slot.isoStart}
                          type="button"
                          disabled={!slot.available}
                          onClick={() => setSelectedSlot(slot)}
                          aria-pressed={selectedSlot?.isoStart === slot.isoStart}
                          className={`flex items-center justify-center gap-1.5 rounded-xl border py-3 font-mono text-sm transition-all ${
                            !slot.available
                              ? "cursor-not-allowed border-hairline bg-subtle text-ink-muted line-through opacity-50"
                              : selectedSlot?.isoStart === slot.isoStart
                              ? "border-indigo bg-indigo text-ink-inverse font-semibold"
                              : "border-hairline-strong bg-canvas text-ink hover:border-indigo"
                          }`}
                        >
                          <Clock className="h-3.5 w-3.5" />
                          {slot.time}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="flex justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-2 rounded-full border border-hairline-strong px-5 py-2.5 text-sm font-medium"
                    >
                      <ArrowLeft className="h-4 w-4" /> Back
                    </button>
                    <button
                      type="button"
                      disabled={!selectedSlot}
                      onClick={() => setStep(5)}
                      className="inline-flex items-center gap-2 rounded-full bg-indigo px-6 py-3 text-sm font-medium text-ink-inverse disabled:opacity-40"
                    >
                      Continue <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 5: Patient Details */}
              {step === 5 && (
                <div className="space-y-5">
                  <h2 className="font-serif text-3xl font-medium text-ink">
                    5. Enter Patient Details
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="bk-name" className="block text-xs font-semibold text-ink">
                        Full Name *
                      </label>
                      <input
                        id="bk-name"
                        required
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        className="mt-1.5 h-12 w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="bk-email" className="block text-xs font-semibold text-ink">
                        Email Address *
                      </label>
                      <input
                        id="bk-email"
                        type="email"
                        required
                        value={patientEmail}
                        onChange={(e) => setPatientEmail(e.target.value)}
                        className="mt-1.5 h-12 w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="bk-phone" className="block text-xs font-semibold text-ink">
                        Phone Number *
                      </label>
                      <input
                        id="bk-phone"
                        type="tel"
                        required
                        value={patientPhone}
                        onChange={(e) => setPatientPhone(e.target.value)}
                        className="mt-1.5 h-12 w-full rounded-xl border border-hairline-strong bg-canvas px-3.5 text-sm"
                      />
                    </div>
                    <div className="flex items-end pb-2">
                      <label className="inline-flex items-center gap-2.5 text-sm text-ink-secondary">
                        <input
                          type="checkbox"
                          checked={whatsappOptIn}
                          onChange={(e) => setWhatsappOptIn(e.target.checked)}
                          className="h-5 w-5 accent-[#1B2A4A]"
                        />
                        <span>Send WhatsApp reminders &amp; prep instructions</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="bk-notes" className="block text-xs font-semibold text-ink">
                      Optional Visual Concerns / Notes
                    </label>
                    <textarea
                      id="bk-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-hairline-strong bg-canvas p-3.5 text-sm"
                    />
                  </div>
                  <div className="flex justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className="inline-flex items-center gap-2 rounded-full border border-hairline-strong px-5 py-2.5 text-sm font-medium"
                    >
                      <ArrowLeft className="h-4 w-4" /> Back
                    </button>
                    <button
                      type="button"
                      disabled={
                        patientName.trim().length < 2 ||
                        !patientEmail.includes("@") ||
                        patientPhone.trim().length < 7
                      }
                      onClick={() => setStep(6)}
                      className="inline-flex items-center gap-2 rounded-full bg-indigo px-6 py-3 text-sm font-medium text-ink-inverse disabled:opacity-40"
                    >
                      Review Appointment <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 6: Review Information */}
              {step === 6 && (
                <div className="space-y-6">
                  <h2 className="font-serif text-3xl font-medium text-ink">
                    6. Review Your Appointment
                  </h2>
                  <div className="space-y-3 rounded-2xl border border-hairline bg-canvas p-6 text-sm">
                    <div className="flex justify-between">
                      <span className="text-ink-muted">Service</span>
                      <span className="font-semibold text-ink">
                        {selectedService?.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ink-muted">Specialist</span>
                      <span className="font-semibold text-ink">
                        {selectedSpecialist?.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ink-muted">Date &amp; Time</span>
                      <span className="font-mono font-semibold text-ink">
                        {date} · {selectedSlot?.time}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ink-muted">Patient</span>
                      <span className="font-semibold text-ink">
                        {patientName} ({patientEmail})
                      </span>
                    </div>
                  </div>

                  {selectedService && (
                    <div className="rounded-xl border border-amber/40 bg-amber-soft/40 p-4 text-xs text-ink">
                      <strong>Visit Preparation:</strong>{" "}
                      {selectedService.prepInstructions}
                    </div>
                  )}

                  <div className="flex justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(5)}
                      className="inline-flex items-center gap-2 rounded-full border border-hairline-strong px-5 py-2.5 text-sm font-medium"
                    >
                      <ArrowLeft className="h-4 w-4" /> Back
                    </button>
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={handleConfirm}
                      className="inline-flex items-center gap-2 rounded-full bg-indigo px-7 py-3 text-sm font-semibold text-ink-inverse hover:bg-indigo-hover disabled:opacity-50"
                    >
                      <Calendar className="h-4 w-4" />
                      <span>
                        {submitting ? "Confirming..." : "Confirm Booking"}
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 7: Confirmation */}
              {step === 7 && confirmed && (
                <div className="space-y-6 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-teal" />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-teal">
                      Appointment Confirmed
                    </p>
                    <h2 className="mt-2 font-serif text-4xl font-medium text-ink">
                      We look forward to welcoming you.
                    </h2>
                    <p className="mt-2 font-mono text-lg font-semibold text-amber">
                      Reference: {confirmed.referenceCode}
                    </p>
                  </div>

                  <div className="mx-auto max-w-md space-y-2 rounded-2xl border border-hairline bg-canvas p-5 text-left text-sm">
                    <p className="font-semibold text-ink">
                      {confirmed.serviceType.name}
                    </p>
                    <p className="inline-flex items-center gap-1.5 text-ink-secondary">
                      <User className="h-3.5 w-3.5" />
                      {confirmed.specialist.user.name}
                    </p>
                    <p className="font-mono text-xs text-ink-muted">
                      {new Date(confirmed.startTime).toUTCString()}
                    </p>
                    <p className="border-t border-hairline pt-2 text-xs text-ink-secondary">
                      <strong>Prep:</strong>{" "}
                      {confirmed.serviceType.prepInstructions}
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => downloadICS(confirmed)}
                      className="inline-flex items-center gap-2 rounded-full bg-indigo px-6 py-3 text-sm font-medium text-ink-inverse"
                    >
                      <Download className="h-4 w-4" />
                      Add to Calendar (.ics)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLookupQuery(confirmed.referenceCode);
                        setMode("manage");
                      }}
                      className="rounded-full border border-hairline-strong px-6 py-3 text-sm font-medium text-ink"
                    >
                      Manage / Cancel
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
