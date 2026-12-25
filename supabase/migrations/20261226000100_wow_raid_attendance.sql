create table if not exists public.wow_members (
  id uuid primary key default gen_random_uuid(),
  display_name text not null,
  character_name text not null,
  class_name text not null default '',
  role_name text not null default '',
  login_name text not null unique,
  password_salt text not null,
  password_hash text not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
create table if not exists public.wow_member_sessions (
  token_hash text primary key,
  member_id uuid not null references public.wow_members(id) on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create table if not exists public.wow_events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  event_type text not null default 'raid' check (event_type in ('raid','pvp','siege','other')),
  description text not null default '',
  starts_at timestamptz not null,
  signup_deadline timestamptz,
  capacity integer check (capacity is null or capacity > 0),
  status text not null default 'open' check (status in ('open','closed','completed','cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.wow_event_responses (
  event_id uuid not null references public.wow_events(id) on delete cascade,
  member_id uuid not null references public.wow_members(id) on delete cascade,
  status text not null check (status in ('present','absent','maybe')),
  note text not null default '',
  responded_at timestamptz not null default now(),
  primary key (event_id, member_id)
);
create table if not exists public.wow_event_attendance (
  event_id uuid not null,
  member_id uuid not null,
  status text not null check (status in ('present','late','excused','absent')),
  note text not null default '',
  recorded_at timestamptz not null default now(),
  primary key (event_id, member_id),
  foreign key (event_id, member_id) references public.wow_event_responses(event_id, member_id) on delete cascade
);
alter table public.wow_members enable row level security;
alter table public.wow_member_sessions enable row level security;
alter table public.wow_events enable row level security;
alter table public.wow_event_responses enable row level security;
alter table public.wow_event_attendance enable row level security;
revoke all on public.wow_members, public.wow_member_sessions, public.wow_events, public.wow_event_responses, public.wow_event_attendance from anon, authenticated;
