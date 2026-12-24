import React, { Suspense } from "react";

export default function PatientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 text-center font-mono text-xs text-ink-muted">
          Loading secure patient portal...
        </div>
      }
    >
      {children}
    </Suspense>
  );
}
