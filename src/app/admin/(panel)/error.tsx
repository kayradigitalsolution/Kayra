"use client";

import { useEffect } from "react";

export default function AdminError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <div className="rounded-2xl border border-red/20 bg-white p-8">
      <h1 className="font-display text-xl font-semibold text-navy">Something went wrong</h1>
      <p className="mt-2 text-sm text-muted">{error.message || "An unexpected error occurred."}</p>
      <button type="button" onClick={reset} className="mt-5 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-white">
        Try again
      </button>
    </div>
  );
}
