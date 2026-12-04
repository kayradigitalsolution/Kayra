export default function Loading() {
  return (
    <div role="status" aria-label="Loading" className="space-y-4">
      <div className="h-9 w-64 animate-pulse rounded-xl bg-navy/10" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-28 animate-pulse rounded-2xl bg-navy/5" />
        ))}
      </div>
      <div className="h-96 animate-pulse rounded-2xl bg-navy/5" />
    </div>
  );
}
