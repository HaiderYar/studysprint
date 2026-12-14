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

create table if not exists cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references decks(id) on delete cascade,
  front text not null check (char_length(front) between 1 and 200),
  back text not null check (char_length(back) between 1 and 200),
  box integer not null default 1 check (box between 1 and 5),
  created_at timestamptz not null default now()
);

create index if not exists cards_deck_id_idx on cards(deck_id);

alter table cards enable row level security;

grant all on table public.cards to service_role;
