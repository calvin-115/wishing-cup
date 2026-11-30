import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { daysLeft, isVotingOpen, tally } from "@/lib/polls";
import { createClient, finalistPhotoUrl } from "@/lib/supabase/server";
import { createPoll } from "./actions";
import {
  cardClass,
  eyebrowClass,
  formatSubmittedAt,
  kindLabels,
  primaryButtonClass,
  statusLabels,
  statusPillClass,
} from "./ui";

export const metadata: Metadata = { title: "Overview" };

// The layout swaps admin pages for a sign-in form when signed out, so Next
// can't validate them for instant navigation; they need live data anyway.
export const instant = false;

export default async function AdminOverviewPage() {
  // See the comment in layout.tsx: keeps Supabase calls to real requests.
  await connection();
  const supabase = await createClient();

  const polls = await supabase.from("polls").select().order("created_at", { ascending: false });
  if (polls.error) throw polls.error;
  // Show the running vote, or else the most recent poll.
  const current = polls.data.find((poll) => poll.status === "open") ?? polls.data[0];

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "America/New_York",
  });

  if (!current) {
    return (
      <div className="space-y-6">
        <p className={eyebrowClass}>{today}</p>
        <h1 className="text-4xl">Welcome to your dashboard</h1>
        <p>Start by creating your first wish poll.</p>
        <form action={createPoll}>
          <button type="submit" className={primaryButtonClass}>
            Create a poll
          </button>
        </form>
      </div>
    );
  }

  const [finalists, results, unread, recent] = await Promise.all([
    supabase.from("finalists").select().eq("poll_id", current.id).order("position").order("created_at"),
    supabase.rpc("poll_results", { target_poll: current.id }),
    supabase.from("submissions").select("kind").eq("status", "new"),
    supabase
      .from("submissions")
      .select("id, kind, name, status, created_at")
      .neq("status", "archived")
      .order("created_at", { ascending: false })
      .limit(6),
  ]);
  if (finalists.error) throw finalists.error;
  if (results.error) throw results.error;
  if (unread.error) throw unread.error;
  if (recent.error) throw recent.error;
  const unreadWishes = unread.data.filter((row) => row.kind === "wish").length;

  const votes = tally(results.data);
  const remaining = daysLeft(current);
  const standings = finalists.data
    .map((finalist) => ({ finalist, result: votes.for(finalist.id) }))
    .toSorted((a, b) => b.result.count - a.result.count);
  // A poll whose close date has passed still says "open" in the database.
  const status = current.status === "open" && !isVotingOpen(current) ? "closed" : current.status;

  const stats = [
    { label: "Votes", value: votes.total, note: current.title },
    {
      label: "Days left",
      value: remaining ?? "—",
      note: remaining === null ? (current.closes_on ? "Voting has ended" : "No close date set") : "Until voting closes",
    },
    { label: "Wishes to review", value: unreadWishes, note: "Unread wish submissions" },
    { label: "Unread inquiries", value: unread.data.length - unreadWishes, note: "Events, careers, feedback" },
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <p className={eyebrowClass}>{today}</p>
          <h1 className="text-4xl">Welcome back</h1>
        </div>
        <Link href={`/admin/polls?poll=${current.id}`} className={primaryButtonClass}>
          Manage {current.title}
        </Link>
      </header>

      <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className={`${cardClass} p-5`}>
            <dt className="text-xs font-semibold tracking-wider uppercase">{stat.label}</dt>
            <dd className="mt-1 font-headline text-4xl text-ink">{stat.value}</dd>
            <dd className="truncate text-xs">{stat.note}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <section className={`${cardClass} p-6`}>
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-xl">Standings: {current.title}</h2>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase ${statusPillClass[status]}`}>
              {statusLabels[status]}
            </span>
          </div>
          {standings.length === 0 ? (
            <p>No finalists yet.</p>
          ) : (
            <ol className="divide-y divide-latte">
              {standings.map(({ finalist, result }) => (
                <li key={finalist.id} className="grid grid-cols-[44px_1fr_auto] items-center gap-4 py-3">
                  <div className="relative size-11 overflow-hidden rounded-lg bg-gold">
                    {finalist.image_path && (
                      <Image
                        src={finalistPhotoUrl(supabase, finalist.image_path)}
                        alt=""
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-ink">{finalist.name}</p>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-cream">
                      <div className="h-full rounded-full bg-gold" style={{ width: `${result.percent}%` }} />
                    </div>
                  </div>
                  <p className="text-right text-sm">
                    <span className="font-bold text-ink">{result.percent}%</span>
                    <br />
                    {result.count} {result.count === 1 ? "vote" : "votes"}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </section>

        <section className={`${cardClass} p-6`}>
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-xl">Recent messages</h2>
            <Link href="/admin/inbox" className="text-sm font-semibold text-gold-dark">
              View inbox
            </Link>
          </div>
          {recent.data.length === 0 ? (
            <p>Nothing yet. Form submissions from the site will show up here.</p>
          ) : (
            <ul className="space-y-3">
              {recent.data.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/admin/inbox?tab=all&id=${s.id}`}
                    className="grid grid-cols-[8px_1fr_auto] items-baseline gap-3 hover:text-ink"
                  >
                    <span className={`size-2 rounded-full ${s.status === "new" ? "bg-terracotta" : "bg-sand"}`} />
                    <span className="truncate">
                      <b className="font-semibold text-ink">{kindLabels[s.kind]}</b> from {s.name}
                    </span>
                    <span className="text-xs">{formatSubmittedAt(s.created_at)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <form action={createPoll}>
          <button type="submit" className={quickActionClass}>
            + New poll
            <span className="block text-xs font-normal">Start next month&apos;s vote</span>
          </button>
        </form>
        <Link href={`/admin/polls?poll=${current.id}&edit=new`} className={quickActionClass}>
          + Add finalist
          <span className="block text-xs font-normal">To {current.title}</span>
        </Link>
        <Link href="/vote" className={quickActionClass}>
          View the vote page
          <span className="block text-xs font-normal">See what voters see</span>
        </Link>
      </div>
    </div>
  );
}

const quickActionClass =
  "block h-full w-full rounded-xl border border-dashed border-sand bg-white p-4 text-left text-sm font-semibold text-ink hover:border-gold hover:bg-gold/10";
