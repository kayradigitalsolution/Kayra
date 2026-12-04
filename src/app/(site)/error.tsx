"use client";

import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className="flex min-h-[80svh] items-center bg-navy text-white">
      <div className="mx-auto max-w-xl px-5 text-center">
        <h1 className="display text-4xl">Something went wrong.</h1>
        <p className="mt-5 text-white/65">An unexpected error occurred while loading this page.</p>
        <button type="button" onClick={reset} className="mt-8 rounded-full bg-red px-7 py-4 font-semibold hover:bg-red-600">
          Try again
        </button>
      </div>
    </section>
  );
}
