-- ============================================================================
-- Skema Database & Storage Supabase untuk Portofolio Akid
-- Jalankan isi file ini di Supabase Dashboard -> SQL Editor
-- ============================================================================

-- 1. Tabel Konten Portofolio
create table if not exists public.profile (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  tagline text not null,
  background text,
  experience_summary text,
  specialization text,
  cv_url text,
  email text,
  socials jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  sort_order int not null default 0
);

create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  organization text,
  period text,
  description text,
  sort_order int not null default 0
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  summary text not null,
  image_url text,
  image_alt text,
  accent text not null default '#83D7EA',
  problem text,
  role text,
  process text,
  result text,
  demo_url text,
  github_url text,
  sort_order int not null default 0
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  tag text,
  sort_order int not null default 0
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  npc_name text not null,
  npc_role text,
  quote text not null,
  sort_order int not null default 0
);

-- 2. Tabel Pesan Kontak
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- 3. Grant Akses Schema & Tabel untuk Publik (anon & authenticated)
grant usage on schema public to anon, authenticated;

grant select on
  public.profile,
  public.skills,
  public.experiences,
  public.projects,
  public.services,
  public.testimonials
to anon, authenticated;

grant insert on public.messages to anon, authenticated;

-- 4. Aktifkan Row Level Security (RLS)
alter table public.profile enable row level security;
alter table public.skills enable row level security;
alter table public.experiences enable row level security;
alter table public.projects enable row level security;
alter table public.services enable row level security;
alter table public.testimonials enable row level security;
alter table public.messages enable row level security;

-- 5. Policy RLS: Tabel konten hanya bisa dibaca publik
drop policy if exists "Public read profile" on public.profile;
create policy "Public read profile"
  on public.profile for select
  to anon, authenticated
  using (true);

drop policy if exists "Public read skills" on public.skills;
create policy "Public read skills"
  on public.skills for select
  to anon, authenticated
  using (true);

drop policy if exists "Public read experiences" on public.experiences;
create policy "Public read experiences"
  on public.experiences for select
  to anon, authenticated
  using (true);

drop policy if exists "Public read projects" on public.projects;
create policy "Public read projects"
  on public.projects for select
  to anon, authenticated
  using (true);

drop policy if exists "Public read services" on public.services;
create policy "Public read services"
  on public.services for select
  to anon, authenticated
  using (true);

drop policy if exists "Public read testimonials" on public.testimonials;
create policy "Public read testimonials"
  on public.testimonials for select
  to anon, authenticated
  using (true);

-- Policy RLS: Tabel messages hanya bisa di-insert publik (tidak bisa dibaca publik)
drop policy if exists "Public insert messages" on public.messages;
create policy "Public insert messages"
  on public.messages for insert
  to anon, authenticated
  with check (true);

-- 6. Storage Bucket Publik untuk Gambar Proyek & File CV
insert into storage.buckets (id, name, public)
values
  ('portfolio-images', 'portfolio-images', true),
  ('portfolio-cv', 'portfolio-cv', true)
on conflict (id) do nothing;

drop policy if exists "Public read portfolio storage" on storage.objects;
create policy "Public read portfolio storage"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id in ('portfolio-images', 'portfolio-cv'));
