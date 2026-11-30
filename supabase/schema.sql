-- Wish voting schema. Run once in the Supabase SQL editor.

create table public.polls (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  status text not null default 'draft' check (status in ('draft', 'open', 'closed')),
  created_at timestamptz not null default now()
);

-- Only one poll may be open at a time, so /vote always knows which to show.
create unique index polls_one_open on public.polls (status) where status = 'open';

create table public.finalists (
  id uuid primary key default gen_random_uuid(),
  poll_id uuid not null references public.polls on delete cascade,
  name text not null,
  story text not null,
  image_path text,
  created_at timestamptz not null default now(),
  -- Target of the votes foreign key below.
  unique (id, poll_id)
);

create table public.votes (
  poll_id uuid not null references public.polls on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  finalist_id uuid not null,
  created_at timestamptz not null default now(),
  -- One vote per person per poll.
  primary key (poll_id, user_id),
  -- Stops a vote for a finalist from a different poll.
  foreign key (finalist_id, poll_id) references public.finalists (id, poll_id) on delete cascade
);

create table public.admins (
  user_id uuid primary key references auth.users on delete cascade
);

-- security definer so policies can check admins without exposing the table.
create function public.is_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- Exposes vote counts without exposing who voted for what.
create function public.poll_results(target_poll uuid)
returns table (finalist_id uuid, vote_count bigint)
language sql stable security definer set search_path = ''
as $$
  select f.id, count(v.user_id)
  from public.finalists f
  join public.polls p on p.id = f.poll_id
  left join public.votes v on v.finalist_id = f.id
  where f.poll_id = target_poll
    and (p.status <> 'draft' or public.is_admin())
  group by f.id;
$$;

alter table public.polls enable row level security;
alter table public.finalists enable row level security;
alter table public.votes enable row level security;
-- No policies on admins: only is_admin() reads it.
alter table public.admins enable row level security;

grant select on public.polls, public.finalists to anon, authenticated;
grant insert, update, delete on public.polls, public.finalists to authenticated;
grant select, insert on public.votes to authenticated;
grant execute on function public.is_admin(), public.poll_results(uuid) to anon, authenticated;

create policy "Published polls are public" on public.polls
  for select using (status <> 'draft' or public.is_admin());
create policy "Admins manage polls" on public.polls
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Finalists of published polls are public" on public.finalists
  for select using (
    public.is_admin()
    or exists (select 1 from public.polls p where p.id = poll_id and p.status <> 'draft')
  );
create policy "Admins manage finalists" on public.finalists
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Voters see their own vote" on public.votes
  for select to authenticated using (user_id = auth.uid());
create policy "Voters vote in open polls" on public.votes
  for insert to authenticated with check (
    user_id = auth.uid()
    and exists (select 1 from public.polls p where p.id = poll_id and p.status = 'open')
  );

-- Public bucket: anyone can view photos by URL; only admins can change them.
insert into storage.buckets (id, name, public) values ('finalist-photos', 'finalist-photos', true);

create policy "Admins upload finalist photos" on storage.objects
  for insert to authenticated with check (bucket_id = 'finalist-photos' and public.is_admin());
-- Storage's remove() needs select as well as delete.
create policy "Admins read finalist photos" on storage.objects
  for select to authenticated using (bucket_id = 'finalist-photos' and public.is_admin());
create policy "Admins delete finalist photos" on storage.objects
  for delete to authenticated using (bucket_id = 'finalist-photos' and public.is_admin());
