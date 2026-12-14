begin;

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  email text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  total_xp integer not null default 0 check (total_xp >= 0),
  current_level integer generated always as (total_xp / 200 + 1) stored,
  completed_topics text[] not null default '{}'
    check (array_position(completed_topics, null) is null),
  solved_questions integer not null default 0 check (solved_questions >= 0),
  unlocked_worlds integer[] not null default array[1]
    check (1 = any (unlocked_worlds) and array_position(unlocked_worlds, null) is null),
  completed_challenges integer[] not null default '{}'
    check (array_position(completed_challenges, null) is null),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  topic_id text not null check (length(btrim(topic_id)) > 0),
  topic_name text not null check (length(btrim(topic_name)) > 0),
  note_title text not null check (length(btrim(note_title)) > 0),
  note_content text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index user_notes_user_topic_idx on public.user_notes (user_id, topic_id);

create table public.user_problem_status (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  problem_id text not null check (length(btrim(problem_id)) > 0),
  status text not null default 'not_started'
    check (status in ('not_started', 'in_progress', 'solved')),
  solved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, problem_id)
);

create function public.set_user_data_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger set_profiles_updated_at
before update on public.profiles
for each row execute function public.set_user_data_updated_at();

create trigger set_user_progress_updated_at
before update on public.user_progress
for each row execute function public.set_user_data_updated_at();

create trigger set_user_notes_updated_at
before update on public.user_notes
for each row execute function public.set_user_data_updated_at();

create trigger set_user_problem_status_updated_at
before update on public.user_problem_status
for each row execute function public.set_user_data_updated_at();

create function public.create_user_data()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, email, avatar_url, created_at)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    new.email,
    coalesce(new.raw_user_meta_data ->> 'avatar_url', new.raw_user_meta_data ->> 'picture'),
    coalesce(new.created_at, now())
  )
  on conflict (id) do nothing;

  insert into public.user_progress (user_id)
  values (new.id)
  on conflict (user_id) do nothing;
  return new;
end;
$$;

create trigger create_user_data_after_signup
after insert on auth.users
for each row execute function public.create_user_data();

create function public.sync_profile_email()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.profiles set email = new.email where id = new.id;
  return new;
end;
$$;

create trigger sync_profile_email_after_auth_update
after update of email on auth.users
for each row
when (old.email is distinct from new.email)
execute function public.sync_profile_email();

-- Include accounts that were created before this migration.
insert into public.profiles (id, full_name, email, avatar_url, created_at)
select id,
       coalesce(raw_user_meta_data ->> 'full_name', raw_user_meta_data ->> 'name'),
       email,
       coalesce(raw_user_meta_data ->> 'avatar_url', raw_user_meta_data ->> 'picture'),
       coalesce(created_at, now())
from auth.users
on conflict (id) do nothing;

insert into public.user_progress (user_id)
select id from auth.users
on conflict (user_id) do nothing;

alter table public.profiles enable row level security;
alter table public.user_progress enable row level security;
alter table public.user_notes enable row level security;
alter table public.user_problem_status enable row level security;

revoke all on table public.profiles, public.user_progress, public.user_notes,
  public.user_problem_status from public, anon, authenticated;
grant select on public.profiles to authenticated;
grant update (full_name, avatar_url) on public.profiles to authenticated;
grant select, insert, update, delete on public.user_progress, public.user_notes,
  public.user_problem_status to authenticated;
grant select, insert, update, delete on public.profiles, public.user_progress,
  public.user_notes, public.user_problem_status to service_role;

revoke all on function public.set_user_data_updated_at() from public, anon, authenticated;
revoke all on function public.create_user_data() from public, anon, authenticated;
revoke all on function public.sync_profile_email() from public, anon, authenticated;

create policy "Users read their own profile"
on public.profiles for select to authenticated
using ((select auth.uid()) = id);

create policy "Users update their own profile"
on public.profiles for update to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

create policy "Users read their own progress"
on public.user_progress for select to authenticated
using ((select auth.uid()) = user_id);

create policy "Users insert their own progress"
on public.user_progress for insert to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users update their own progress"
on public.user_progress for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users delete their own progress"
on public.user_progress for delete to authenticated
using ((select auth.uid()) = user_id);

create policy "Users read their own notes"
on public.user_notes for select to authenticated
using ((select auth.uid()) = user_id);

create policy "Users insert their own notes"
on public.user_notes for insert to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users update their own notes"
on public.user_notes for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users delete their own notes"
on public.user_notes for delete to authenticated
using ((select auth.uid()) = user_id);

create policy "Users read their own problem statuses"
on public.user_problem_status for select to authenticated
using ((select auth.uid()) = user_id);

create policy "Users insert their own problem statuses"
on public.user_problem_status for insert to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users update their own problem statuses"
on public.user_problem_status for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users delete their own problem statuses"
on public.user_problem_status for delete to authenticated
using ((select auth.uid()) = user_id);

commit;
