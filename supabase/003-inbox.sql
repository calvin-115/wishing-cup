-- Inbox for the site's forms. Run once in the Supabase SQL editor, after 002.

create table public.submissions (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('wish', 'event', 'careers', 'contact')),
  name text not null check (char_length(name) <= 200),
  email text not null check (char_length(email) <= 320),
  phone text check (char_length(phone) <= 50),
  -- Ordered [{ "label": question, "value": answer }], so the inbox can show
  -- any form without a column per question.
  answers jsonb not null default '[]' check (pg_column_size(answers) <= 50000),
  file_path text,
  status text not null default 'new' check (status in ('new', 'read', 'archived')),
  created_at timestamptz not null default now()
);

create index submissions_created_at on public.submissions (created_at desc);

alter table public.submissions enable row level security;

-- Visitors can only add new submissions; they can't read any back.
grant insert on public.submissions to anon, authenticated;
grant select, update, delete on public.submissions to authenticated;

create policy "Anyone can submit a form" on public.submissions
  for insert to anon, authenticated with check (status = 'new');
create policy "Admins read submissions" on public.submissions
  for select to authenticated using (public.is_admin());
create policy "Admins update submissions" on public.submissions
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admins delete submissions" on public.submissions
  for delete to authenticated using (public.is_admin());

-- Private bucket: resumes are only reachable through short-lived signed URLs.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('resumes', 'resumes', false, 10485760, array['application/pdf']);

create policy "Applicants upload resumes" on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'resumes');
create policy "Admins read resumes" on storage.objects
  for select to authenticated using (bucket_id = 'resumes' and public.is_admin());
create policy "Admins delete resumes" on storage.objects
  for delete to authenticated using (bucket_id = 'resumes' and public.is_admin());
