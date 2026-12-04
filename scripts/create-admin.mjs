#!/usr/bin/env node
/**
 * Create (or promote) an administrator for the Kayra admin panel.
 *
 *   npm run admin:create -- admin@yourdomain.com
 *
 * Reads NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY from the
 * environment or from .env.local. Run it on your own computer only — the
 * service role key must never be shared or committed.
 *
 * - If the user does not exist, it is created with a password you type in
 *   (not echoed) and the email is marked as confirmed.
 * - The user is then added to public.admin_users, which is what grants
 *   access to /admin. Public sign-up stays disabled.
 */
import { readFileSync, existsSync } from "node:fs";
import { createInterface } from "node:readline";
import { createClient } from "@supabase/supabase-js";

function loadEnvFile(file) {
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}
loadEnvFile(".env.local");
loadEnvFile(".env");

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
const email = (process.argv[2] || "").trim().toLowerCase();

if (!url || !serviceKey) {
  console.error("✖ Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (in .env.local or the environment).");
  process.exit(1);
}
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error("✖ Usage: npm run admin:create -- admin@yourdomain.com");
  process.exit(1);
}

function askHidden(question) {
  return new Promise((resolve) => {
    const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (s) => {
      if (s.startsWith(question)) rl.output.write(question);
    };
    rl.question(question, (answer) => {
      rl.close();
      process.stdout.write("\n");
      resolve(answer);
    });
  });
}

const supabase = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });

async function findUser(target) {
  for (let page = 1; page < 100; page++) {
    const { data, error } = await supabase.auth.admin.listUsers({ page, perPage: 200 });
    if (error) throw error;
    const hit = data.users.find((u) => u.email?.toLowerCase() === target);
    if (hit) return hit;
    if (data.users.length < 200) return null;
  }
  return null;
}

try {
  let user = await findUser(email);
  if (user) {
    console.log(`• User ${email} already exists — granting admin access.`);
  } else {
    const password = process.env.ADMIN_PASSWORD || (await askHidden("New admin password (min 12 characters): "));
    if (password.length < 12) {
      console.error("✖ Password must be at least 12 characters.");
      process.exit(1);
    }
    const { data, error } = await supabase.auth.admin.createUser({ email, password, email_confirm: true });
    if (error) throw error;
    user = data.user;
    console.log(`• Created user ${email}.`);
  }
  const { error } = await supabase.from("admin_users").upsert({ user_id: user.id, email }, { onConflict: "user_id" });
  if (error) throw error;
  console.log(`✔ ${email} is now an administrator. Sign in at /admin/login`);
} catch (err) {
  console.error(`✖ ${err.message ?? err}`);
  process.exit(1);
}
