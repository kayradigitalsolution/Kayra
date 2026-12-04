import { z } from "zod";

export type ActionState = {
  ok?: boolean;
  message?: string;
  error?: string;
  fieldErrors?: Record<string, string>;
  /** Changes on every submission so the UI can react to repeated results. */
  at?: number;
};

export const initialActionState: ActionState = {};

export function fail(error: string, fieldErrors?: Record<string, string>): ActionState {
  return { ok: false, error, fieldErrors, at: Date.now() };
}
export function success(message: string): ActionState {
  return { ok: true, message, at: Date.now() };
}

export function zodFail(err: z.ZodError): ActionState {
  const fieldErrors: Record<string, string> = {};
  for (const issue of err.issues) fieldErrors[String(issue.path[0] ?? "form")] ??= issue.message;
  return fail("Please fix the highlighted fields.", fieldErrors);
}

/** Converts FormData into a plain object. Repeated keys become arrays. */
export function formToObject(fd: FormData) {
  const out: Record<string, unknown> = {};
  for (const [k, v] of fd.entries()) {
    if (k.startsWith("$ACTION")) continue;
    if (k in out) out[k] = ([] as unknown[]).concat(out[k], v);
    else out[k] = v;
  }
  return out;
}

/** Turns "" into null so optional columns are stored as NULL. */
export const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Must be ${max} characters or fewer.`)
    .transform((v) => (v === "" ? null : v))
    .nullable()
    .optional()
    .transform((v) => v ?? null);

export const optionalDate = z
  .string()
  .trim()
  .transform((v) => (v === "" ? null : v))
  .nullable()
  .optional()
  .transform((v) => v ?? null)
  .refine((v) => v === null || /^\d{4}-\d{2}-\d{2}$/.test(v), "Enter a valid date.");

export const optionalUrl = z
  .string()
  .trim()
  .transform((v) => (v === "" ? null : v))
  .nullable()
  .optional()
  .transform((v) => v ?? null)
  .refine((v) => v === null || /^https?:\/\/[^\s]+\.[^\s]+$/i.test(v), "Enter a full URL starting with https://");

export const optionalEmail = z
  .string()
  .trim()
  .transform((v) => (v === "" ? null : v.toLowerCase()))
  .nullable()
  .optional()
  .transform((v) => v ?? null)
  .refine((v) => v === null || z.email().safeParse(v).success, "Enter a valid email address.");

export const optionalPhone = z
  .string()
  .trim()
  .transform((v) => (v === "" ? null : v))
  .nullable()
  .optional()
  .transform((v) => v ?? null)
  .refine((v) => v === null || /^[+()\d\s-]{7,20}$/.test(v), "Enter a valid phone number.");

export const checkbox = z
  .union([z.literal("on"), z.literal("true"), z.literal("1"), z.literal("")])
  .optional()
  .transform((v) => v === "on" || v === "true" || v === "1");

export const jsonArray = <T extends z.ZodTypeAny>(item: T) =>
  z
    .string()
    .optional()
    .transform((v, ctx) => {
      if (!v) return [];
      try {
        return JSON.parse(v) as unknown;
      } catch {
        ctx.addIssue({ code: "custom", message: "Invalid list." });
        return z.NEVER;
      }
    })
    .pipe(z.array(item));

export const slugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(2, "Slug is required.")
  .max(120)
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single hyphens only.");

export function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100);
}

/** Strips characters that would break a PostgREST `or()` filter. */
export function sanitizeSearch(q: string | undefined) {
  return (q ?? "").replace(/[,()*%\\:"]/g, " ").trim().slice(0, 80);
}

export function pageFrom(v: string | undefined) {
  const n = Number(v);
  return Number.isInteger(n) && n > 0 ? n : 1;
}

/** Postgres unique-violation → friendly message. */
export function dbError(error: { code?: string; message: string }, what: string): ActionState {
  if (error.code === "23505") return fail(`That slug is already used by another ${what}. Choose a different one.`, { slug: "Already in use." });
  if (error.code === "23514") return fail(`Some values are not allowed: ${error.message}`);
  if (error.code === "42501") return fail("You don't have permission to do that.");
  return fail(`Could not save the ${what}: ${error.message}`);
}
