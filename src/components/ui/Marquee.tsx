export function Marquee({ items, tone = "red" }: { items: string[]; tone?: "red" | "navy" | "light" }) {
  const bg = tone === "red" ? "bg-red text-white" : tone === "navy" ? "bg-navy text-white" : "bg-white text-navy";
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <li key={i} className="flex items-center gap-10 pr-10 font-display text-2xl font-semibold tracking-tight md:text-4xl">
          {t}
          <svg aria-hidden viewBox="0 0 24 24" className="size-5 opacity-70 md:size-7">
            <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="currentColor" />
          </svg>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`marquee relative overflow-hidden py-6 md:py-8 ${bg}`}>
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
