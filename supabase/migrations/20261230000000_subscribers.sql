-- Newsletter sign-ups for Ping Pong Unit.
-- The site can add a row and nothing else: it cannot read, change or delete the list.

create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (email = lower(email) and position('@' in email) > 1),
  source text not null default 'site',
  created_at timestamptz not null default now()
);

alter table public.subscribers enable row level security;

create policy "Anyone can sign up"
  on public.subscribers
  for insert
  to anon
  with check (true);

-- No select, update or delete policy on purpose. Read the list from the Supabase dashboard.
