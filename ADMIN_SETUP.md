# Kayra Admin Panel: Setup Guide

The admin panel lives at **`/admin`**. It is built on Supabase, which provides:

- the database
- login
- file storage
- row level security, so the database itself decides who can see what

Until the steps below are done, the public website keeps using its built-in content, and nothing breaks.

---

## 1. Create a Supabase project

1. Go to <https://supabase.com> and create a new project. The **Mumbai (ap-south-1)** region is closest to your visitors.
2. Save the database password somewhere safe.

## 2. Run the database migrations

The migrations are in `supabase/migrations/`. They must run **in filename order**.

**Option A: SQL editor (no tools needed)**

1. In Supabase, open **SQL Editor → New query**.
2. Paste the whole of `20261204000001_admin_cms_schema.sql` and click **Run**.
3. Do the same with `20261204000002_seed_blog_posts.sql`. This copies the 6 existing blog articles into the database, so the blog looks the same as before.

**Option B: Supabase CLI**

```bash
npx supabase link --project-ref <your-project-ref>
```

```bash
npx supabase db push
```

The migrations create the following.

**Tables**

| Table | Holds |
| --- | --- |
| `projects`, `project_images` | Portfolio projects and their galleries |
| `blog_posts` | Blog articles |
| `leads`, `lead_activities` | The CRM and each lead's history |
| `inquiries` | Contact form messages |
| `clients` | Clients |
| `media` | Media library |
| `site_settings` | Website settings |
| `admin_users` | Administrators |

**Access rules (row level security)**

- **Visitors** can read only *published* projects and posts, plus the website settings.
- **Administrators** (users listed in `admin_users`) can read and change everything.
- **Everyone else**, including signed-in users who are not administrators, gets nothing.

**Storage**

- A public `media` bucket for images and PDFs, up to 10 MB each.
- Only administrators can upload, replace or delete files.

**Contact form**

- A `submit_inquiry` function saves each submission as an inquiry *and* a lead in one step.
- Only the server (service role) can call it.

## 3. Turn off public sign-up (important)

In Supabase, open **Authentication → Sign In / Providers**:

- Turn **off** “Allow new users to sign up”.
- Keep **Email** enabled.

This means nobody can create an account. Administrators are only added with the script in step 5.

Then open **Authentication → URL Configuration** and set **Site URL** to your live domain, for example `https://www.yourdomain.com`.

## 4. Add the environment variables

In Supabase, open **Project Settings → API** and copy the following values.

| Variable | Where to find it | Exposed to browser? |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL | Yes (safe) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `anon` / publishable key | Yes (safe, limited by row level security) |
| `SUPABASE_SERVICE_ROLE_KEY` | `service_role` / secret key | **Never.** Server only |

Keep these existing variables as they are:

- `NEXT_PUBLIC_SITE_URL`
- `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`. These are now optional: with Supabase connected, every inquiry is saved to the database, and Resend just emails you a copy as well.

**Local development:** copy `.env.example` to `.env.local` and fill in the values.

**Vercel (or your host):** go to **Settings → Environment Variables** and add the three Supabase variables for *Production* and *Preview*.

> ⚠️ Never add `NEXT_PUBLIC_` to the service role key, and never commit it to Git. The code only reads it on the server, in the contact form API and in the admin script.

## 5. Create your administrator login

On your own computer, with `.env.local` filled in:

```bash
npm install
```

```bash
npm run admin:create -- you@yourdomain.com
```

The script asks for a password (at least 12 characters) and does not display it as you type. It then:

- creates the user with the email already confirmed
- adds the user to `admin_users`

To give an *existing* Supabase user admin access, run the same command; it will skip the password step.

To **remove** an administrator, delete their row in the `admin_users` table, or delete the user under **Authentication → Users**.

## 6. Deploy

1. Redeploy the site (push to `main`, or click **Redeploy** in Vercel) so the new environment variables take effect.
2. Visit `https://www.yourdomain.com/admin` and sign in.

## 7. After the first login

1. Open **Website Settings** and fill in your real email, phone, WhatsApp and social links. Empty fields stay hidden on the website.
2. Open **Portfolio Management** and add your real projects:
   - The sample placeholder projects are no longer shown once Supabase is connected.
   - A project appears on the website only when its status is **Published**.
3. Send a test message from the contact page. It should appear under both **Contact Inquiries** and **Lead Management**.

---

## How content reaches the public site

- **Projects and blog posts:** published items appear on `/portfolio` and `/blog` straight after you save. Pages are cached and refreshed automatically on every change.
- **Previewing drafts:** use **Preview** in the admin. It opens the real page with a “Preview mode” bar, visible only to you.
- **Scheduling a blog post:** a post with a future publication date stays hidden until that time. The blog checks for new posts at least once an hour.
- **Website settings:** saved settings update the footer, contact page, homepage call-to-action and announcement bar immediately.

## Security summary

- `/admin` is protected twice:
  - by the request proxy, which sends signed-out visitors to the login page
  - by a server-side admin check on every page and every action
- Data access is also enforced by Supabase row level security, so even a stolen anon key cannot read leads, inquiries or clients.
- Signing in is not enough on its own: the account must also be in `admin_users`. Non-admin accounts are signed straight back out.
- Uploads are limited to images and PDF, up to 10 MB. SVG is not allowed. Only administrators can upload.
- The contact form uses four layers of spam protection:
  - a hidden honeypot field
  - a minimum fill time
  - a per-IP rate limit (IPs are stored only as salted hashes)
  - server-side validation
- The form never shows success unless the message really was saved.
- Admin pages are `noindex`, are blocked in `robots.txt`, and are never cached.
