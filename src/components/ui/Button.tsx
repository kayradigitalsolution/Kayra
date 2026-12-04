import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";

type Variant = "primary" | "light" | "outline-light" | "outline-dark" | "dark";

const styles: Record<Variant, string> = {
  primary: "bg-red text-white hover:bg-red-600",
  light: "bg-white text-navy hover:bg-offwhite",
  dark: "bg-navy text-white hover:bg-navy-800",
  "outline-light": "border border-white/25 text-white hover:border-white/60 hover:bg-white/5",
  "outline-dark": "border border-navy/20 text-navy hover:border-navy/50 hover:bg-navy/5",
};

type Props = {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  icon?: boolean;
  className?: string;
  magnetic?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  external?: boolean;
  onClick?: () => void;
};

export function Button({
  href,
  children,
  variant = "primary",
  icon = true,
  className = "",
  magnetic = true,
  type = "button",
  disabled,
  external,
  onClick,
}: Props) {
  const cls = `group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-7 py-4 text-[0.95rem] font-semibold tracking-tight transition-[background-color,border-color,color,transform] duration-300 disabled:cursor-not-allowed disabled:opacity-60 ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      {icon && (
        <span className="relative z-10 grid size-7 place-items-center overflow-hidden rounded-full bg-white/15">
          <ArrowUpRight
            aria-hidden
            className="size-4 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-6 group-hover:translate-x-6"
          />
          <ArrowUpRight
            aria-hidden
            className="absolute size-4 -translate-x-6 translate-y-6 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-0 group-hover:translate-y-0"
          />
        </span>
      )}
    </>
  );

  const el = href ? (
    external ? (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    ) : (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    )
  ) : (
    <button type={type} className={cls} disabled={disabled} onClick={onClick}>
      {inner}
    </button>
  );

  return magnetic ? <Magnetic strength={0.25}>{el}</Magnetic> : el;
}
