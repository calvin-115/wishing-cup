# Wishing Cup

Website for Wishing Cup café: the public site, monthly wish voting at `/vote`, and an owner dashboard at `/admin`.

Built with Next.js, Tailwind CSS and Supabase (database, email sign-in and file storage).

## Running it locally

```bash
npm install
npm run dev
```

Create `.env.local` with the project's Supabase keys (Supabase dashboard → Project Settings → API):

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

On a demo or preview deployment, also set `NEXT_PUBLIC_SITE_URL` to that address. Any address other than wishingcup.com is kept out of search results.

## Where things are

| Path | What it does |
| --- | --- |
| `src/app/(site)` | Public pages |
| `src/app/(site)/form-actions.ts` | Saves the contact, event, careers and wish forms |
| `src/app/(site)/vote` | Voting page and the vote action |
| `src/app/admin` | Dashboard: overview, poll editor, inbox. `actions.ts` has every dashboard action |
| `src/app/auth` | Email sign-in for voters and admins |
| `src/content` | Menu, blog posts, reviews and legal pages, edited as plain text |
| `src/lib` | Form fields, poll rules, SEO settings, Supabase client |
| `supabase` | Database setup |

## Database

Tables:

- `polls`: one per month. Only one can be open at a time.
- `finalists`: the wishes in a poll.
- `votes`: one per person per poll.
- `submissions`: every form sent from the site.
- `admins`: who can use the dashboard.

The permission rules live in the database, so they apply no matter how the data is reached. Visitors can send forms but can't read them, voters can only vote in open polls, and only admins can manage polls or read the inbox.

To set up a new Supabase project, run these in the SQL editor in order:

1. `supabase/schema.sql`
2. `supabase/002-poll-editor.sql`
3. `supabase/003-inbox.sql`

## Adding an admin

1. Have the person sign in once at `/admin` so their account exists.
2. In the Supabase SQL editor, run:

```sql
insert into public.admins (user_id)
select id from auth.users where email = 'owner@example.com';
```
