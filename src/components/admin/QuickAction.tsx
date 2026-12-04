"use client";

import { useTransition } from "react";
import { Loader2 } from "lucide-react";
import { useToast } from "./Toaster";
import { cx } from "./ui";
import type { ActionState } from "@/lib/admin/form";

/** Small button that runs a server action and shows the result as a toast. */
export function QuickAction({ action, children, className = "", title }: { action: () => Promise<ActionState>; children: React.ReactNode; className?: string; title?: string }) {
  const [pending, start] = useTransition();
  const toast = useToast();
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      disabled={pending}
      onClick={() =>
        start(async () => {
          const res = await action();
          if (res.ok === false) toast("error", res.error ?? "Something went wrong.");
          else if (res.message) toast("success", res.message);
        })
      }
      className={cx("inline-flex items-center gap-1.5 disabled:opacity-60", className)}
    >
      {pending ? <Loader2 aria-hidden className="size-4 animate-spin" /> : null}
      {children}
    </button>
  );
}
