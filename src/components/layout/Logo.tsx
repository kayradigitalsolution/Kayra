import Link from "next/link";

/**
 * Renders the Kayra logo from /public/brand. Replace `kayra-logo-light.svg`
 * (for dark backgrounds) and `kayra-logo-dark.svg` (for light backgrounds)
 * with the official logo files — keep the file names, or update them here.
 */
export function Logo({ variant = "light", className = "h-9 w-auto" }: { variant?: "light" | "dark"; className?: string }) {
  return (
    <Link href="/" aria-label="Kayra Digital Solution — Home" className="inline-flex shrink-0 items-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={variant === "light" ? "/brand/kayra-logo-light.svg" : "/brand/kayra-logo-dark.svg"}
        alt="Kayra Digital Solution"
        className={className}
        width={220}
        height={48}
      />
    </Link>
  );
}
