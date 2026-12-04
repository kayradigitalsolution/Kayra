import Image from "next/image";

/** Browser chrome with a tall screenshot that scrolls on hover/focus of the nearest `.mock-card`. */
export function BrowserMockup({ src, alt, url, priority }: { src: string; alt: string; url: string; priority?: boolean }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_30px_80px_-30px_rgba(16,29,58,0.45)]">
      <div className="flex items-center gap-3 border-b border-navy/10 bg-offwhite px-4 py-3">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-red" />
          <span className="size-2.5 rounded-full bg-navy/20" />
          <span className="size-2.5 rounded-full bg-navy/20" />
        </div>
        <div className="mx-auto flex min-w-0 max-w-[70%] flex-1 items-center justify-center gap-2 rounded-full bg-white px-4 py-1 text-xs text-muted">
          <svg aria-hidden viewBox="0 0 16 16" className="size-3 shrink-0">
            <path d="M4 7V5a4 4 0 118 0v2h1v8H3V7h1zm2 0h4V5a2 2 0 10-4 0v2z" fill="currentColor" />
          </svg>
          <span className="truncate">{url}</span>
        </div>
      </div>
      <div className="mock-viewport relative aspect-[16/10] overflow-hidden bg-offwhite">
        <Image
          src={src}
          alt={alt}
          width={1440}
          height={3800}
          priority={priority}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="mock-shot absolute inset-x-0 top-0 h-auto w-full"
          unoptimized={src.endsWith(".svg")}
        />
      </div>
    </div>
  );
}
