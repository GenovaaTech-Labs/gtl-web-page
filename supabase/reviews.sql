-- Website reviews. Run once in Supabase → SQL Editor.
-- The public (publishable/anon) key may ADD a review and READ only name, project and review text.
-- Email, phone and organization can be read only in the Supabase dashboard.
-- To hide a review: Table Editor → reviews → set "published" to false (or delete the row).

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) between 3 and 200),
  phone text not null check (char_length(phone) between 7 and 20),
  organization text check (char_length(organization) <= 150),
  project text not null check (char_length(project) between 2 and 150),
  review text not null check (char_length(review) between 20 and 1500),
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.reviews enable row level security;

revoke all on public.reviews from anon, authenticated;
grant insert (name, email, phone, organization, project, review) on public.reviews to anon, authenticated;
grant select (id, name, project, review, created_at, published) on public.reviews to anon, authenticated;

drop policy if exists "anyone can add a review" on public.reviews;
create policy "anyone can add a review" on public.reviews
  for insert to anon, authenticated with check (true);

drop policy if exists "anyone can read published reviews" on public.reviews;
create policy "anyone can read published reviews" on public.reviews
  for select to anon, authenticated using (published);
