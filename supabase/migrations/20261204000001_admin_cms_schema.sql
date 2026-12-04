-- =============================================================================
-- Kayra Digital Solution — Admin dashboard, CMS & CRM schema
-- Run in the Supabase SQL editor or with `supabase db push`.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- Helpers
-- -----------------------------------------------------------------------------

-- Who may use the admin panel. Rows are only ever created with the service role
-- (see scripts/create-admin.mjs); there is no public way to become an admin.
create table public.admin_users (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  email      text not null,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid());
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- Portfolio
-- -----------------------------------------------------------------------------
create table public.projects (
  id                  uuid primary key default gen_random_uuid(),
  name                text not null check (char_length(name) between 2 and 160),
  slug                text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  client_name         text check (char_length(client_name) <= 160),
  category            text not null check (category in ('Business Websites', 'E-commerce', 'Real Estate', 'Landing Pages', 'Marketing Projects')),
  summary             text check (char_length(summary) <= 300),
  description         text check (char_length(description) <= 20000),
  website_url         text check (website_url is null or website_url ~* '^https?://'),
  featured_image_url  text,
  featured_image_path text,
  completed_on        date,
  technologies        text[] not null default '{}',
  services            text[] not null default '{}',
  is_featured         boolean not null default false,
  status              text not null default 'draft' check (status in ('draft', 'published')),
  published_at        timestamptz,
  sort_order          integer not null default 0,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);
create index projects_status_idx on public.projects (status, is_featured, sort_order);
create trigger projects_updated_at before update on public.projects
  for each row execute function public.set_updated_at();

create table public.project_images (
  id         uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  url        text not null,
  path       text,
  alt        text check (char_length(alt) <= 300),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
create index project_images_project_idx on public.project_images (project_id, sort_order);

-- -----------------------------------------------------------------------------
-- Blog
-- -----------------------------------------------------------------------------
create table public.blog_posts (
  id               uuid primary key default gen_random_uuid(),
  title            text not null check (char_length(title) between 3 and 200),
  slug             text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  category         text not null check (category in ('Digital Marketing', 'Meta Ads', 'Google Ads', 'Website Development', 'Business Growth', 'Real Estate Marketing')),
  cover_url        text,
  cover_path       text,
  excerpt          text check (char_length(excerpt) <= 400),
  content          text not null default '' check (char_length(content) <= 100000),
  seo_title        text check (char_length(seo_title) <= 70),
  meta_description text check (char_length(meta_description) <= 170),
  author           text not null default 'Kayra Team',
  is_featured      boolean not null default false,
  status           text not null default 'draft' check (status in ('draft', 'published')),
  published_at     timestamptz,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  constraint blog_published_has_date check (status = 'draft' or published_at is not null)
);
create index blog_posts_status_idx on public.blog_posts (status, published_at desc);
create trigger blog_posts_updated_at before update on public.blog_posts
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- CRM: leads, lead history, inquiries, clients
-- -----------------------------------------------------------------------------
create table public.leads (
  id             uuid primary key default gen_random_uuid(),
  full_name      text not null check (char_length(full_name) between 2 and 120),
  business_name  text check (char_length(business_name) <= 160),
  phone          text check (char_length(phone) <= 30),
  email          text check (char_length(email) <= 200),
  service        text check (char_length(service) <= 80),
  budget         text check (char_length(budget) <= 60),
  source         text not null default 'Manual' check (char_length(source) <= 80),
  message        text check (char_length(message) <= 5000),
  status         text not null default 'new' check (status in ('new', 'contacted', 'follow_up', 'qualified', 'converted', 'lost')),
  follow_up_date date,
  notes          text check (char_length(notes) <= 10000),
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  constraint leads_contact_present check (phone is not null or email is not null)
);
create index leads_status_idx on public.leads (status);
create index leads_created_idx on public.leads (created_at desc);
create index leads_follow_up_idx on public.leads (follow_up_date) where follow_up_date is not null;
create trigger leads_updated_at before update on public.leads
  for each row execute function public.set_updated_at();

create table public.lead_activities (
  id         uuid primary key default gen_random_uuid(),
  lead_id    uuid not null references public.leads (id) on delete cascade,
  type       text not null check (type in ('created', 'status_change', 'follow_up', 'note', 'updated')),
  message    text not null check (char_length(message) between 1 and 5000),
  created_by uuid references auth.users (id) on delete set null default auth.uid(),
  created_at timestamptz not null default now()
);
create index lead_activities_lead_idx on public.lead_activities (lead_id, created_at desc);

-- Lead history is written by the database so it cannot be skipped or forged.
create or replace function public.log_lead_activity()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  labels constant jsonb := '{"new":"New","contacted":"Contacted","follow_up":"Follow-up","qualified":"Qualified","converted":"Converted","lost":"Lost"}';
begin
  if tg_op = 'INSERT' then
    insert into public.lead_activities (lead_id, type, message, created_by)
    values (new.id, 'created', 'Lead created (source: ' || new.source || ')', auth.uid());
    return new;
  end if;

  if new.status is distinct from old.status then
    insert into public.lead_activities (lead_id, type, message, created_by)
    values (new.id, 'status_change',
            'Status changed from ' || (labels ->> old.status) || ' to ' || (labels ->> new.status), auth.uid());
  end if;

  if new.follow_up_date is distinct from old.follow_up_date then
    insert into public.lead_activities (lead_id, type, message, created_by)
    values (new.id, 'follow_up',
            case when new.follow_up_date is null then 'Follow-up cleared'
                 else 'Follow-up scheduled for ' || to_char(new.follow_up_date, 'DD Mon YYYY') end,
            auth.uid());
  end if;

  if (new.full_name, new.business_name, new.phone, new.email, new.service, new.budget, new.source, new.message, new.notes)
     is distinct from
     (old.full_name, old.business_name, old.phone, old.email, old.service, old.budget, old.source, old.message, old.notes) then
    insert into public.lead_activities (lead_id, type, message, created_by)
    values (new.id, 'updated', 'Lead details updated', auth.uid());
  end if;

  return new;
end;
$$;

create trigger leads_activity_insert after insert on public.leads
  for each row execute function public.log_lead_activity();
create trigger leads_activity_update after update on public.leads
  for each row execute function public.log_lead_activity();

create table public.inquiries (
  id            uuid primary key default gen_random_uuid(),
  full_name     text not null check (char_length(full_name) between 2 and 120),
  business_name text check (char_length(business_name) <= 160),
  email         text not null check (char_length(email) <= 200),
  phone         text not null check (char_length(phone) <= 30),
  service       text not null check (char_length(service) <= 80),
  budget        text not null check (char_length(budget) <= 60),
  message       text not null check (char_length(message) <= 5000),
  source        text not null default 'Website contact form',
  status        text not null default 'new' check (status in ('new', 'read', 'resolved')),
  lead_id       uuid references public.leads (id) on delete set null,
  ip_hash       text,
  user_agent    text check (char_length(user_agent) <= 400),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index inquiries_status_idx on public.inquiries (status, created_at desc);
create index inquiries_ip_idx on public.inquiries (ip_hash, created_at desc);
create trigger inquiries_updated_at before update on public.inquiries
  for each row execute function public.set_updated_at();

create table public.clients (
  id             uuid primary key default gen_random_uuid(),
  name           text not null check (char_length(name) between 2 and 120),
  company        text check (char_length(company) <= 160),
  phone          text check (char_length(phone) <= 30),
  email          text check (char_length(email) <= 200),
  service        text check (char_length(service) <= 80),
  project_status text not null default 'not_started' check (project_status in ('not_started', 'in_progress', 'on_hold', 'completed')),
  start_date     date,
  notes          text check (char_length(notes) <= 10000),
  lead_id        uuid references public.leads (id) on delete set null,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create index clients_created_idx on public.clients (created_at desc);
create trigger clients_updated_at before update on public.clients
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- Media library
-- -----------------------------------------------------------------------------
create table public.media (
  id          uuid primary key default gen_random_uuid(),
  bucket      text not null default 'media',
  path        text not null unique,
  url         text not null,
  file_name   text not null,
  mime_type   text not null,
  size_bytes  bigint not null check (size_bytes >= 0),
  alt         text check (char_length(alt) <= 300),
  folder      text not null default 'library' check (folder in ('library', 'portfolio', 'blog')),
  uploaded_by uuid references auth.users (id) on delete set null default auth.uid(),
  created_at  timestamptz not null default now()
);
create index media_created_idx on public.media (created_at desc);

-- -----------------------------------------------------------------------------
-- Website settings (single row)
-- -----------------------------------------------------------------------------
create table public.site_settings (
  id                   smallint primary key default 1 check (id = 1),
  company_description  text check (char_length(company_description) <= 600),
  contact_email        text check (char_length(contact_email) <= 200),
  phone                text check (char_length(phone) <= 30),
  whatsapp             text check (whatsapp is null or whatsapp ~ '^[0-9]{8,15}$'),
  address              text check (char_length(address) <= 400),
  business_hours       text check (char_length(business_hours) <= 120),
  instagram_url        text check (instagram_url is null or instagram_url ~* '^https://'),
  facebook_url         text check (facebook_url is null or facebook_url ~* '^https://'),
  linkedin_url         text check (linkedin_url is null or linkedin_url ~* '^https://'),
  youtube_url          text check (youtube_url is null or youtube_url ~* '^https://'),
  footer_text          text check (char_length(footer_text) <= 300),
  cta_title            text check (char_length(cta_title) <= 120),
  cta_text             text check (char_length(cta_text) <= 300),
  cta_button_label     text check (char_length(cta_button_label) <= 40),
  announcement_enabled boolean not null default false,
  announcement_text    text check (char_length(announcement_text) <= 200),
  announcement_link    text check (announcement_link is null or announcement_link ~ '^(/|https://)'),
  updated_at           timestamptz not null default now()
);
create trigger site_settings_updated_at before update on public.site_settings
  for each row execute function public.set_updated_at();

insert into public.site_settings (id, company_description, footer_text, cta_title, cta_text, cta_button_label)
values (
  1,
  'A creative digital growth agency building premium websites and performance-driven marketing that helps businesses grow.',
  'Creative Digital Growth Agency',
  'Ready to Build Something Great?',
  'Let''s create a digital experience that moves your business forward.',
  'Start Your Project'
);

-- =============================================================================
-- Row Level Security
-- =============================================================================
alter table public.admin_users     enable row level security;
alter table public.projects        enable row level security;
alter table public.project_images  enable row level security;
alter table public.blog_posts      enable row level security;
alter table public.leads           enable row level security;
alter table public.lead_activities enable row level security;
alter table public.inquiries       enable row level security;
alter table public.clients         enable row level security;
alter table public.media           enable row level security;
alter table public.site_settings   enable row level security;

-- Private tables: no access at all for anonymous visitors.
revoke all on public.admin_users, public.leads, public.lead_activities, public.inquiries, public.clients, public.media from anon;
-- Public content: anonymous visitors may only read (rows still filtered by RLS).
revoke insert, update, delete, truncate on public.projects, public.project_images, public.blog_posts, public.site_settings from anon;

-- admin_users: an admin can see the admin list; nobody can write through the API.
create policy "admins read admin list" on public.admin_users
  for select to authenticated using (user_id = auth.uid() or public.is_admin());

-- projects: everyone reads published projects; admins read and write everything.
create policy "public reads published projects" on public.projects
  for select to anon, authenticated using (status = 'published' or public.is_admin());
create policy "admins insert projects" on public.projects
  for insert to authenticated with check (public.is_admin());
create policy "admins update projects" on public.projects
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins delete projects" on public.projects
  for delete to authenticated using (public.is_admin());

create policy "public reads images of published projects" on public.project_images
  for select to anon, authenticated using (
    public.is_admin()
    or exists (select 1 from public.projects p where p.id = project_id and p.status = 'published')
  );
create policy "admins insert project images" on public.project_images
  for insert to authenticated with check (public.is_admin());
create policy "admins update project images" on public.project_images
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins delete project images" on public.project_images
  for delete to authenticated using (public.is_admin());

-- blog: everyone reads posts that are published and whose date has arrived.
create policy "public reads published posts" on public.blog_posts
  for select to anon, authenticated using (
    (status = 'published' and published_at <= now()) or public.is_admin()
  );
create policy "admins insert posts" on public.blog_posts
  for insert to authenticated with check (public.is_admin());
create policy "admins update posts" on public.blog_posts
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins delete posts" on public.blog_posts
  for delete to authenticated using (public.is_admin());

-- settings: public read, admin update. The single row cannot be inserted or deleted via the API.
create policy "public reads settings" on public.site_settings
  for select to anon, authenticated using (true);
create policy "admins update settings" on public.site_settings
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- CRM & media: admins only. Website inquiries are inserted server-side with the
-- service role after validation and spam checks, so no public insert policy exists.
create policy "admins manage leads" on public.leads
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins read lead history" on public.lead_activities
  for select to authenticated using (public.is_admin());
create policy "admins add lead notes" on public.lead_activities
  for insert to authenticated with check (public.is_admin() and type = 'note' and created_by = auth.uid());
create policy "admins delete lead notes" on public.lead_activities
  for delete to authenticated using (public.is_admin() and type = 'note');
create policy "admins manage inquiries" on public.inquiries
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins manage clients" on public.clients
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins manage media" on public.media
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- =============================================================================
-- Storage: one public-read bucket for website images; only admins can write.
-- =============================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media', 'media', true, 10485760,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif', 'application/pdf']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

create policy "admins list media objects" on storage.objects
  for select to authenticated using (bucket_id = 'media' and public.is_admin());
create policy "admins upload media objects" on storage.objects
  for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
create policy "admins update media objects" on storage.objects
  for update to authenticated using (bucket_id = 'media' and public.is_admin()) with check (bucket_id = 'media' and public.is_admin());
create policy "admins delete media objects" on storage.objects
  for delete to authenticated using (bucket_id = 'media' and public.is_admin());

-- =============================================================================
-- Functions used by the app
-- =============================================================================

-- Saves a website contact-form submission as an inquiry AND a CRM lead in one
-- transaction. Only the server (service role) may call it.
create or replace function public.submit_inquiry(
  p_full_name text, p_business_name text, p_email text, p_phone text,
  p_service text, p_budget text, p_message text, p_ip_hash text, p_user_agent text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_lead_id uuid;
  v_inquiry_id uuid;
begin
  insert into public.leads (full_name, business_name, email, phone, service, budget, source, message)
  values (p_full_name, nullif(p_business_name, ''), p_email, p_phone, p_service, p_budget, 'Website contact form', p_message)
  returning id into v_lead_id;

  insert into public.inquiries (full_name, business_name, email, phone, service, budget, message, lead_id, ip_hash, user_agent)
  values (p_full_name, nullif(p_business_name, ''), p_email, p_phone, p_service, p_budget, p_message, v_lead_id, p_ip_hash, left(p_user_agent, 400))
  returning id into v_inquiry_id;

  return v_inquiry_id;
end;
$$;
revoke all on function public.submit_inquiry(text, text, text, text, text, text, text, text, text) from public, anon, authenticated;
grant execute on function public.submit_inquiry(text, text, text, text, text, text, text, text, text) to service_role;

-- Dashboard statistics. SECURITY INVOKER: row level security still applies,
-- so they only return figures to admins.
create or replace function public.lead_status_counts()
returns table (status text, total bigint)
language sql
stable
security invoker
set search_path = ''
as $$
  select status, count(*) from public.leads group by status;
$$;

create or replace function public.lead_monthly_counts(p_months integer default 6)
returns table (month date, total bigint)
language sql
stable
security invoker
set search_path = ''
as $$
  with months as (
    select generate_series(
      date_trunc('month', (now() at time zone 'Asia/Kolkata')) - make_interval(months => greatest(p_months, 1) - 1),
      date_trunc('month', (now() at time zone 'Asia/Kolkata')),
      interval '1 month'
    )::date as month
  )
  select m.month, count(l.id)
  from months m
  left join public.leads l
    on date_trunc('month', l.created_at at time zone 'Asia/Kolkata')::date = m.month
  group by m.month
  order by m.month;
$$;
revoke all on function public.lead_status_counts() from public, anon;
revoke all on function public.lead_monthly_counts(integer) from public, anon;
grant execute on function public.lead_status_counts() to authenticated;
grant execute on function public.lead_monthly_counts(integer) to authenticated;
