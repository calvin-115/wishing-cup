-- Poll editor fields. Run once in the Supabase SQL editor, after schema.sql.

alter table public.polls
  add column intro text,
  -- Voting ends at the end of this day, Boston time. Null means no end date.
  add column closes_on date,
  add column show_results text not null default 'after_vote'
    check (show_results in ('after_vote', 'always', 'closed'));

alter table public.finalists
  add column position integer not null default 0;

-- Close dates are enforced here, so an open poll stops taking votes on time
-- without a scheduled job flipping its status.
drop policy "Voters vote in open polls" on public.votes;
create policy "Voters vote in open polls" on public.votes
  for insert to authenticated with check (
    user_id = auth.uid()
    and exists (
      select 1 from public.polls p
      where p.id = poll_id
        and p.status = 'open'
        and (p.closes_on is null or (now() at time zone 'America/New_York')::date <= p.closes_on)
    )
  );
