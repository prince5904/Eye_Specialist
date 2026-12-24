"use client";

import React, { useState } from "react";

interface Row {
  id: string;
  referenceCode: string;
  patientName: string;
  serviceName: string;
  doctorName: string;
  startTime: string;
  status: string;
}

export function AdminAppointmentsTable({ initialRows }: { initialRows: Row[] }) {
  const [rows, setRows] = useState(initialRows);
  const [toast, setToast] = useState<string | null>(null);

  const updateStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/admin/appointments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
      setToast(`Updated status to ${status}`);
      setTimeout(() => setToast(null), 2500);
    }
  };

  return (
    <div className="space-y-4">
      {toast && (
        <div className="rounded-xl border border-teal/40 bg-teal-soft px-4 py-2.5 text-xs font-semibold text-teal">
          {toast}
        </div>
      )}
      <div className="overflow-x-auto rounded-2xl border border-hairline bg-surface p-5">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-hairline font-mono text-[11px] uppercase text-ink-muted">
            <tr>
              <th className="py-2.5 pr-4">Ref</th>
              <th className="py-2.5 pr-4">Patient</th>
              <th className="py-2.5 pr-4">Service</th>
              <th className="py-2.5 pr-4">Doctor</th>
              <th className="py-2.5 pr-4">Time</th>
              <th className="py-2.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="py-3 pr-4 font-mono text-xs text-amber">{r.referenceCode}</td>
                <td className="py-3 pr-4 font-medium text-ink">{r.patientName}</td>
                <td className="py-3 pr-4 text-ink-secondary">{r.serviceName}</td>
                <td className="py-3 pr-4 text-ink-secondary">{r.doctorName}</td>
                <td className="py-3 pr-4 font-mono text-xs text-ink-muted">{r.startTime}</td>
                <td className="py-3">
                  <select
                    value={r.status}
                    onChange={(e) => updateStatus(r.id, e.target.value)}
                    aria-label={`Status for ${r.referenceCode}`}
                    className="rounded-lg border border-hairline-strong bg-canvas px-2.5 py-1 font-mono text-xs"
                  >
                    <option value="CONFIRMED">CONFIRMED</option>
                    <option value="CHECKED_IN">CHECKED_IN</option>
                    <option value="COMPLETED">COMPLETED</option>
                    <option value="CANCELLED">CANCELLED</option>
                    <option value="NO_SHOW">NO_SHOW</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
