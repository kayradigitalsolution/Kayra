"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, X } from "lucide-react";
import type { ActionState } from "@/lib/admin/form";

type Toast = { id: number; kind: "success" | "error"; text: string };
const Ctx = createContext<(kind: Toast["kind"], text: string) => void>(() => {});
export const useToast = () => useContext(Ctx);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const push = useCallback((kind: Toast["kind"], text: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, kind, text }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), kind === "error" ? 7000 : 4000);
  }, []);

  return (
    <Ctx.Provider value={push}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed bottom-4 right-4 z-[100] flex w-[min(92vw,380px)] flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            role={t.kind === "error" ? "alert" : "status"}
            className="pointer-events-auto flex items-start gap-3 rounded-xl border border-navy/10 bg-white p-4 text-sm text-ink shadow-xl shadow-navy/10 animate-[page-in_0.4s_var(--ease-expo)_both]"
          >
            {t.kind === "success" ? <CheckCircle2 aria-hidden className="mt-0.5 size-5 shrink-0 text-emerald-600" /> : <AlertCircle aria-hidden className="mt-0.5 size-5 shrink-0 text-red" />}
            <p className="flex-1">{t.text}</p>
            <button type="button" onClick={() => setToasts((x) => x.filter((y) => y.id !== t.id))} aria-label="Dismiss" className="text-muted hover:text-ink">
              <X className="size-4" />
            </button>
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}

/** Shows a toast whenever a server action returns a new result. */
export function useActionToast(state: ActionState) {
  const toast = useToast();
  useEffect(() => {
    if (!state.at) return;
    if (state.ok && state.message) toast("success", state.message);
    if (state.ok === false && state.error) toast("error", state.error);
  }, [state.at]); // eslint-disable-line react-hooks/exhaustive-deps
}

const FLASH: Record<string, string> = {
  created: "Created successfully.",
  saved: "Changes saved.",
  deleted: "Deleted.",
  converted: "Inquiry converted into a CRM lead.",
  client: "Client created from lead.",
};

/** Reads ?toast=… (set by redirects after create/delete), shows it once and cleans the URL. */
export function FlashToast() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const toast = useToast();
  const key = params.get("toast");
  useEffect(() => {
    if (!key || !FLASH[key]) return;
    toast("success", FLASH[key]);
    const next = new URLSearchParams(params);
    next.delete("toast");
    router.replace(next.size ? `${pathname}?${next}` : pathname, { scroll: false });
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}
