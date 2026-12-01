-- KanaMichi Supabase Schema (Email + Password Auth, Cloud Progress Sync)
-- Jalankan isi file ini sekali di Supabase Dashboard -> SQL Editor -> New Query -> Run

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null,
  target_goal text not null default 'n5' check (target_goal in ('n5', 'n4', 'n3')),
  theme text not null default 'system' check (theme in ('light', 'dark', 'system')),
  streak integer not null default 1,
  last_active_date text not null default '',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.learning_state (
  user_id uuid primary key references auth.users (id) on delete cascade,
  progress jsonb not null default '{}'::jsonb,
  srs jsonb not null default '{}'::jsonb,
  custom_vocab_cards jsonb not null default '[]'::jsonb,
  watch_history jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default timezone('utc', now())
);

create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
  before update on public.profiles
  for each row
  execute function public.handle_updated_at();

drop trigger if exists set_learning_state_updated_at on public.learning_state;
create trigger set_learning_state_updated_at
  before update on public.learning_state
  for each row
  execute function public.handle_updated_at();

alter table public.profiles enable row level security;
alter table public.learning_state enable row level security;

drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "Users can view own learning state" on public.learning_state;
create policy "Users can view own learning state"
  on public.learning_state for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own learning state" on public.learning_state;
create policy "Users can insert own learning state"
  on public.learning_state for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own learning state" on public.learning_state;
create policy "Users can update own learning state"
  on public.learning_state for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
