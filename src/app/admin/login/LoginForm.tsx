"use client";

import { useActionState } from "react";
import { AlertCircle } from "lucide-react";
import { signIn, type LoginState } from "@/lib/admin/session-actions";
import { SubmitButton } from "@/components/admin/SubmitButton";
import { inputCls } from "@/components/admin/ui";

export function LoginForm({ next, notAuthorized }: { next?: string; notAuthorized?: boolean }) {
  const [state, action] = useActionState<LoginState, FormData>(signIn, notAuthorized ? { error: "This account does not have admin access." } : {});
  return (
    <form action={action} className="mt-6 space-y-4">
      <input type="hidden" name="next" value={next ?? ""} />
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-navy">
          Email
        </label>
        <input id="email" name="email" type="email" required autoComplete="username" className={inputCls} />
      </div>
      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-navy">
          Password
        </label>
        <input id="password" name="password" type="password" required autoComplete="current-password" className={inputCls} />
      </div>
      {state.error && (
        <p role="alert" className="flex items-start gap-2 rounded-xl bg-red/5 p-3 text-sm text-red">
          <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
          {state.error}
        </p>
      )}
      <SubmitButton className="w-full py-3" pendingText="Signing in…">
        Sign in
      </SubmitButton>
      <p className="text-center text-xs text-muted">There is no public sign-up. Admin accounts are created by the site owner.</p>
    </form>
  );
}
