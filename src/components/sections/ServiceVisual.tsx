import type { ServiceVisualKind } from "@/lib/services";

/** Distinctive isometric illustration per service. Animates on parent `.group:hover`. */
export function ServiceVisual({ kind, className = "" }: { kind: ServiceVisualKind; className?: string }) {
  const t = "transition-transform duration-700 ease-[var(--ease-expo)]";
  return (
    <svg viewBox="0 0 240 180" className={className} aria-hidden>
      <defs>
        <linearGradient id={`g-${kind}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E53945" />
          <stop offset="1" stopColor="#a51f2a" />
        </linearGradient>
      </defs>
      {kind === "web" && (
        <g>
          <g className={`${t} group-hover:-translate-y-3`}>
            <rect x="58" y="22" width="140" height="96" rx="10" fill="#1c2f5c" stroke="#ffffff22" />
            <rect x="58" y="22" width="140" height="16" rx="8" fill="#142449" />
            <circle cx="68" cy="30" r="2.5" fill="#E53945" />
            <circle cx="77" cy="30" r="2.5" fill="#ffffff55" />
            <rect x="70" y="50" width="70" height="8" rx="3" fill="#fff" opacity=".85" />
            <rect x="70" y="64" width="50" height="5" rx="2.5" fill="#fff" opacity=".35" />
            <rect x="70" y="80" width="34" height="12" rx="6" fill="#E53945" />
            <rect x="150" y="48" width="38" height="58" rx="6" fill={`url(#g-${kind})`} opacity=".9" />
          </g>
          <g className={`${t} group-hover:translate-x-2 group-hover:translate-y-2`}>
            <rect x="30" y="80" width="56" height="78" rx="9" fill="#f4f5f8" />
            <rect x="38" y="92" width="40" height="22" rx="4" fill="#101D3A" />
            <rect x="38" y="120" width="30" height="4" rx="2" fill="#10203a55" />
            <rect x="38" y="128" width="36" height="4" rx="2" fill="#10203a55" />
            <rect x="38" y="140" width="22" height="8" rx="4" fill="#E53945" />
          </g>
        </g>
      )}
      {kind === "meta" && (
        <g>
          <g className={`${t} origin-center group-hover:scale-110`} style={{ transformBox: "fill-box" }}>
            <circle cx="120" cy="92" r="64" fill="none" stroke="#ffffff22" strokeWidth="1.5" />
            <circle cx="120" cy="92" r="44" fill="none" stroke="#ffffff40" strokeWidth="1.5" />
            <circle cx="120" cy="92" r="24" fill="none" stroke="#E53945" strokeWidth="2.5" />
            <circle cx="120" cy="92" r="9" fill="#E53945" />
          </g>
          <g className={`${t} group-hover:-translate-y-2 group-hover:-translate-x-2`}>
            <rect x="22" y="26" width="74" height="30" rx="15" fill="#f4f5f8" />
            <circle cx="38" cy="41" r="7" fill="#E53945" />
            <rect x="50" y="36" width="36" height="4" rx="2" fill="#101D3A" />
            <rect x="50" y="44" width="24" height="4" rx="2" fill="#101D3A66" />
          </g>
          <g className={`${t} group-hover:translate-y-2 group-hover:translate-x-2`}>
            <rect x="146" y="124" width="76" height="30" rx="15" fill="#1c2f5c" stroke="#ffffff30" />
            <path d="M162 139l4 4 8-8" stroke="#E53945" strokeWidth="3" fill="none" strokeLinecap="round" />
            <rect x="180" y="135" width="32" height="4" rx="2" fill="#ffffffaa" />
          </g>
        </g>
      )}
      {kind === "google" && (
        <g>
          <g className={`${t} group-hover:-translate-y-2`}>
            <rect x="34" y="22" width="172" height="30" rx="15" fill="#f4f5f8" />
            <circle cx="52" cy="37" r="6" fill="none" stroke="#101D3A" strokeWidth="2.5" />
            <path d="M56.5 41.5l4 4" stroke="#101D3A" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="68" y="34" width="80" height="6" rx="3" fill="#101D3A55" />
          </g>
          {[34, 52, 44, 70, 88].map((h, i) => (
            <rect
              key={i}
              x={52 + i * 30}
              y={160 - h}
              width="20"
              height={h}
              rx="5"
              fill={i === 4 ? "#E53945" : "#ffffff"}
              opacity={i === 4 ? 1 : 0.18 + i * 0.12}
              className={`${t} origin-bottom group-hover:scale-y-110`}
              style={{ transformBox: "fill-box", transitionDelay: `${i * 50}ms` }}
            />
          ))}
          <path d="M60 116 L92 100 L122 108 L152 84 L184 62" fill="none" stroke="#E53945" strokeWidth="2" strokeDasharray="4 4" />
        </g>
      )}
      {kind === "realestate" && (
        <g transform="translate(120 112)">
          <path d="M-96 26 L0 -30 L96 26 L0 82Z" fill="#1c2f5c" />
          <g className={`${t} group-hover:-translate-y-3`}>
            <path d="M-58 14 L-58 -62 L0 -96 L0 -18Z" fill="#f4f5f8" />
            <path d="M0 -18 L0 -96 L58 -62 L58 14Z" fill="#cfd5e3" />
            {[0, 1, 2, 3].map((r) => (
              <g key={r}>
                <path d={`M-46 ${-52 + r * 16} L-34 ${-59 + r * 16} L-34 ${-51 + r * 16} L-46 ${-44 + r * 16}Z`} fill="#101D3A" opacity=".75" />
                <path d={`M-24 ${-64 + r * 16} L-12 ${-71 + r * 16} L-12 ${-63 + r * 16} L-24 ${-56 + r * 16}Z`} fill="#101D3A" opacity=".75" />
              </g>
            ))}
          </g>
          <g className={`${t} delay-75 group-hover:-translate-y-5`}>
            <path d="M14 30 L14 -28 L60 -54 L60 4Z" fill={`url(#g-${kind})`} />
            <path d="M60 4 L60 -54 L84 -40 L84 18Z" fill="#8f1a24" />
          </g>
          <circle cx="-72" cy="-50" r="6" fill="#E53945" className={`${t} group-hover:-translate-y-2`} />
        </g>
      )}
    </svg>
  );
}
