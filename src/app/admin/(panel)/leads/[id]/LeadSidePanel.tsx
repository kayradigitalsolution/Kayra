"use client";

import { useActionState } from "react";
import { initialActionState, type ActionState } from "@/lib/admin/form";
import { leadStatuses } from "@/lib/admin/constants";
import { useActionToast, useToast } from "@/components/admin/Toaster";
import { SubmitButton } from "@/components/admin/SubmitButton";
import { inputCls } from "@/components/admin/ui";
import { useTransition } from "react";

export function StatusSwitcher({ status, action }: { status: string; action: (s: string) => Promise<ActionState> }) {
  const [pending, start] = useTransition();
  const toast = useToast();
  return (
    <div className="flex flex-wrap gap-1.5" role="group" aria-label="Lead status">
      {leadStatuses.map((s) => (
        <button
          key={s.value}
          type="button"
          disabled={pending}
          aria-pressed={status === s.value}
          onClick={() =>
            start(async () => {
              const r = await action(s.value);
              toast(r.ok === false ? "error" : "success", r.ok === false ? r.error! : r.message!);
            })
          }
          className="rounded-lg border border-navy/15 px-2.5 py-1.5 text-xs font-semibold text-navy transition hover:border-navy disabled:opacity-60 aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white"
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}

export function FollowUpForm({ current, action }: { current: string | null; action: (p: ActionState, fd: FormData) => Promise<ActionState> }) {
  const [state, formAction] = useActionState(action, initialActionState);
  useActionToast(state);
  return (
    <form action={formAction} className="space-y-3">
      <label htmlFor="fu" className="sr-only">
        Follow-up date
      </label>
      <input id="fu" name="follow_up_date" type="date" defaultValue={current ?? ""} className={inputCls} />
      <label className="flex items-center gap-2 text-xs text-muted">
        <input type="checkbox" name="mark_follow_up" defaultChecked className="accent-red" /> Also set status to Follow-up
      </label>
      <SubmitButton variant="dark" className="w-full">
        Save follow-up
      </SubmitButton>
    </form>
  );
}

export function NoteForm({ action }: { action: (p: ActionState, fd: FormData) => Promise<ActionState> }) {
  const [state, formAction] = useActionState(async (p: ActionState, fd: FormData) => {
    const r = await action(p, fd);
    return r;
  }, initialActionState);
  useActionToast(state);
  return (
    <form
      action={async (fd) => {
        formAction(fd);
      }}
      className="space-y-2"
      key={state.ok ? state.at : "note"}
    >
      <label htmlFor="note" className="sr-only">
        Add a note
      </label>
      <textarea id="note" name="note" rows={3} maxLength={5000} placeholder="Add a note — e.g. “Called, will share proposal on Friday”" className={inputCls} />
      <SubmitButton variant="ghost">Add note</SubmitButton>
    </form>
  );
}
