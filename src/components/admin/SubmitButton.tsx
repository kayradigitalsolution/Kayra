"use client";

import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";
import { btn, cx } from "./ui";

export function SubmitButton({
  children,
  pendingText = "Saving…",
  variant = "primary",
  className = "",
  name,
  value,
}: {
  children: React.ReactNode;
  pendingText?: string;
  variant?: "primary" | "dark" | "ghost" | "danger";
  className?: string;
  name?: string;
  value?: string;
}) {
  const { pending, data } = useFormStatus();
  const mine = !name || data?.get(name) === value;
  return (
    <button type="submit" name={name} value={value} disabled={pending} className={cx(btn.base, btn[variant], className)}>
      {pending && mine ? (
        <>
          <Loader2 aria-hidden className="size-4 animate-spin" /> {pendingText}
        </>
      ) : (
        children
      )}
    </button>
  );
}
