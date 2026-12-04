export default function Loading() {
  return (
    <div role="status" aria-label="Loading" className="flex min-h-[80svh] items-center justify-center bg-navy">
      <span className="size-10 animate-spin rounded-full border-2 border-white/15 border-t-red" />
    </div>
  );
}
