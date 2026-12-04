"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { AlertTriangle, Loader2, Trash2 } from "lucide-react";
import { useToast } from "./Toaster";
import { btn, cx } from "./ui";
import type { ActionState } from "@/lib/admin/form";

/**
 * Button that asks for confirmation, then runs a server action.
 * Used for every delete in the admin.
 */
export function ConfirmAction({
  action,
  title = "Delete this item?",
  description = "This cannot be undone.",
  confirmLabel = "Delete",
  label = "Delete",
  iconOnly = false,
  className = "",
}: {
  action: () => Promise<ActionState | void>;
  title?: string;
  description?: string;
  confirmLabel?: string;
  label?: string;
  iconOnly?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [pending, start] = useTransition();
  const toast = useToast();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={cx(iconOnly ? "grid size-9 place-items-center rounded-lg text-muted transition hover:bg-red/10 hover:text-red" : cx(btn.base, btn.danger), className)} aria-label={iconOnly ? label : undefined} title={iconOnly ? label : undefined}>
        <Trash2 aria-hidden className="size-4" />
        {!iconOnly && label}
      </button>
      <dialog
        ref={ref}
        onClose={() => setOpen(false)}
        className="m-auto w-[min(92vw,420px)] rounded-2xl border-0 p-0 shadow-2xl backdrop:bg-navy/50 backdrop:backdrop-blur-sm"
      >
        <div className="p-6">
          <div className="flex gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-red/10 text-red">
              <AlertTriangle aria-hidden className="size-5" />
            </span>
            <div>
              <h2 className="font-display text-lg font-semibold text-navy">{title}</h2>
              <p className="mt-1 text-sm text-muted">{description}</p>
            </div>
          </div>
          <div className="mt-6 flex justify-end gap-2">
            <button type="button" className={cx(btn.base, btn.ghost)} onClick={() => setOpen(false)} disabled={pending}>
              Cancel
            </button>
            <button
              type="button"
              disabled={pending}
              className={cx(btn.base, "bg-red text-white hover:bg-red-600")}
              onClick={() =>
                start(async () => {
                  const res = await action();
                  if (res && res.ok === false) toast("error", res.error ?? "Something went wrong.");
                  else if (res && res.ok && res.message) toast("success", res.message);
                  setOpen(false);
                })
              }
            >
              {pending && <Loader2 aria-hidden className="size-4 animate-spin" />}
              {confirmLabel}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
