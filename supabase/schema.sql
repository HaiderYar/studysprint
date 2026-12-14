-- StudySprint schema. Run in the Supabase SQL editor.
-- RLS is on with NO policies: only the server-side secret key can read or write.

create table if not exists decks (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  created_at timestamptz not null default now()
);

alter table decks enable row level security;

-- Only the server-side role may use the table (auto-grant is off in this project).
grant all on table public.decks to service_role;
