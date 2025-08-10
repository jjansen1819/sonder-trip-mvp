-- Users are managed by Firebase Auth; we mirror minimal profiles in Supabase for joins.
create table if not exists public.profiles (
  uid text primary key,
  display_name text,
  created_at timestamp with time zone default now()
);

-- Trips & group membership
create table if not exists public.trips (
  id uuid primary key default gen_random_uuid(),
  city text not null,
  start_date date,
  end_date date,
  daily_budget int,
  owner_uid text references public.profiles(uid) on delete set null,
  created_at timestamp with time zone default now()
);

create table if not exists public.trip_members (
  trip_id uuid references public.trips(id) on delete cascade,
  member_uid text references public.profiles(uid) on delete cascade,
  role text default 'member',
  added_at timestamp with time zone default now(),
  primary key (trip_id, member_uid)
);

alter table public.trips enable row level security;
alter table public.trip_members enable row level security;

create policy "trips_owner_view" on public.trips for select using (true);
create policy "trips_owner_insert" on public.trips for insert with check (true);
create policy "trips_owner_update" on public.trips for update using (true);
create policy "trip_members_view" on public.trip_members for select using (true);
create policy "trip_members_insert" on public.trip_members for insert with check (true);
create policy "trip_members_update" on public.trip_members for update using (true);
