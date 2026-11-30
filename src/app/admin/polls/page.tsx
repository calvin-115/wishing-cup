import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { FinalistRow } from "@/components/finalist-row";
import { isVotingOpen, showResultsLabels, tally, type Finalist, type Poll } from "@/lib/polls";
import { createClient, finalistPhotoUrl } from "@/lib/supabase/server";
import {
  createPoll,
  deleteDraftPoll,
  deleteFinalist,
  moveFinalist,
  saveFinalist,
  updatePoll,
} from "../actions";
import {
  cardClass,
  dangerButtonClass,
  eyebrowClass,
  inputClass,
  labelClass,
  primaryButtonClass,
  secondaryButtonClass,
  statusLabels,
  statusPillClass,
} from "../ui";

export const metadata: Metadata = { title: "Wish Polls" };

// The layout swaps admin pages for a sign-in form when signed out, so Next
// can't validate them for instant navigation; they need live data anyway.
export const instant = false;

type Supabase = Awaited<ReturnType<typeof createClient>>;

export default async function PollsPage({ searchParams }: PageProps<"/admin/polls">) {
  // See the comment in layout.tsx: keeps Supabase calls to real requests.
  await connection();
  const { poll: pollParam, edit } = await searchParams;
  const supabase = await createClient();

  const polls = await supabase.from("polls").select().order("created_at", { ascending: false });
  if (polls.error) throw polls.error;
  const poll = polls.data.find((p) => p.id === pollParam) ?? polls.data[0];

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <p className={eyebrowClass}>Wishes</p>
          <h1 className="text-4xl">Wish Polls</h1>
        </div>
        <form action={createPoll}>
          <button type="submit" className={primaryButtonClass}>
            + New Poll
          </button>
        </form>
      </header>

      {!poll ? (
        <p>No polls yet. Create one to get started.</p>
      ) : (
        <div className="grid items-start gap-6 xl:grid-cols-[240px_1fr_320px]">
          <nav className={`${cardClass} p-2`} aria-label="Polls">
            {polls.data.map((p) => (
              <Link
                key={p.id}
                href={`/admin/polls?poll=${p.id}`}
                aria-current={p.id === poll.id ? "page" : undefined}
                className={`block rounded-xl p-3 ${p.id === poll.id ? "bg-gold/15" : "hover:bg-cream/40"}`}
              >
                <span className="block font-semibold text-ink">{p.title}</span>
                <StatusPill poll={p} />
              </Link>
            ))}
          </nav>
          <PollEditor supabase={supabase} poll={poll} edit={typeof edit === "string" ? edit : undefined} />
        </div>
      )}
    </div>
  );
}

function StatusPill({ poll }: { poll: Poll }) {
  // A poll whose close date has passed still says "open" in the database.
  const status = poll.status === "open" && !isVotingOpen(poll) ? "closed" : poll.status;
  return (
    <span className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase ${statusPillClass[status]}`}>
      {statusLabels[status]}
    </span>
  );
}

async function PollEditor({ supabase, poll, edit }: { supabase: Supabase; poll: Poll; edit?: string }) {
  const [finalists, results] = await Promise.all([
    supabase.from("finalists").select().eq("poll_id", poll.id).order("position").order("created_at"),
    supabase.rpc("poll_results", { target_poll: poll.id }),
  ]);
  if (finalists.error) throw finalists.error;
  if (results.error) throw results.error;

  const votes = tally(results.data);
  const editing = edit === "new" ? null : finalists.data.find((f) => f.id === edit);
  const photoUrl = (finalist: Finalist) =>
    finalist.image_path && finalistPhotoUrl(supabase, finalist.image_path);

  return (
    <>
      <section className={`${cardClass} space-y-8 p-6`}>
        <form action={updatePoll} className="space-y-4">
          <input type="hidden" name="poll_id" value={poll.id} />
          <label className={labelClass}>
            Poll title
            <input name="title" required defaultValue={poll.title} className={inputClass} />
          </label>
          <label className={labelClass}>
            Intro shown above the finalists
            <textarea name="intro" rows={2} defaultValue={poll.intro ?? ""} className={inputClass} />
          </label>
          <div className="grid gap-4 sm:grid-cols-3">
            <label className={labelClass}>
              Status
              <select name="status" defaultValue={poll.status} className={inputClass}>
                <option value="draft">Draft (hidden)</option>
                <option value="open">Open</option>
                <option value="closed">Closed</option>
              </select>
            </label>
            <label className={labelClass}>
              Voting closes
              <input type="date" name="closes_on" defaultValue={poll.closes_on ?? ""} className={inputClass} />
              <span className="font-normal text-foreground">End of day, Boston time</span>
            </label>
            <label className={labelClass}>
              Show results
              <select name="show_results" defaultValue={poll.show_results} className={inputClass}>
                {Object.entries(showResultsLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <p className="text-xs">Opening this poll closes any other open poll.</p>
          <button type="submit" className={primaryButtonClass}>
            Save changes
          </button>
        </form>

        <div className="space-y-3">
          <h2 className="text-xs font-semibold tracking-widest uppercase">
            Finalists · {finalists.data.length}
          </h2>
          {finalists.data.map((finalist, index) => {
            const result = votes.for(finalist.id);
            const url = photoUrl(finalist);
            return (
              <div
                key={finalist.id}
                className="grid grid-cols-[auto_56px_1fr] items-center gap-4 rounded-xl border border-latte p-3 sm:grid-cols-[auto_56px_1fr_auto]"
              >
                <div className="flex flex-col">
                  <MoveButton poll={poll} finalist={finalist} direction="up" disabled={index === 0} />
                  <MoveButton
                    poll={poll}
                    finalist={finalist}
                    direction="down"
                    disabled={index === finalists.data.length - 1}
                  />
                </div>
                <div className="relative size-14 overflow-hidden rounded-lg bg-gold">
                  {url && <Image src={url} alt="" fill sizes="56px" className="object-cover" />}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-semibold text-ink">{finalist.name}</p>
                  <p className="truncate text-xs">
                    {result.count} {result.count === 1 ? "vote" : "votes"} · {finalist.story}
                  </p>
                </div>
                <div className="col-span-3 flex items-center gap-3 sm:col-span-1">
                  <Link href={`/admin/polls?poll=${poll.id}&edit=${finalist.id}`} className={secondaryButtonClass}>
                    Edit
                  </Link>
                  <form action={deleteFinalist}>
                    <input type="hidden" name="finalist_id" value={finalist.id} />
                    <button type="submit" className={dangerButtonClass}>
                      Remove
                    </button>
                  </form>
                </div>
              </div>
            );
          })}
          <Link
            href={`/admin/polls?poll=${poll.id}&edit=new`}
            className="block rounded-xl border border-dashed border-sand p-4 text-center text-sm font-semibold text-gold-dark hover:border-gold hover:bg-gold/10"
          >
            + Add finalist
          </Link>
        </div>

        {poll.status === "draft" && (
          <form action={deleteDraftPoll} className="border-t border-latte pt-4">
            <input type="hidden" name="poll_id" value={poll.id} />
            <button type="submit" className={dangerButtonClass}>
              Delete this draft poll
            </button>
          </form>
        )}
      </section>

      <aside className={`${cardClass} space-y-4 p-5 xl:sticky xl:top-6`}>
        <div className="flex items-center justify-between">
          <h2 className="text-lg">Live preview</h2>
          <Link href="/vote" className="text-xs font-semibold text-gold-dark">
            Open /vote ↗
          </Link>
        </div>
        {finalists.data.length === 0 ? (
          <p className="text-sm">Add a finalist to see how it looks to voters.</p>
        ) : (
          <div className="space-y-4 rounded-xl bg-cream/40 p-3">
            {finalists.data.slice(0, 2).map((finalist, index) => (
              <FinalistRow
                key={finalist.id}
                number={index + 1}
                name={finalist.name}
                story={finalist.story}
                photoUrl={photoUrl(finalist)}
                sizes="300px"
              />
            ))}
          </div>
        )}
      </aside>

      {edit !== undefined && (editing || edit === "new") && (
        <FinalistDrawer poll={poll} finalist={editing ?? null} photoUrl={editing ? photoUrl(editing) : null} />
      )}
    </>
  );
}

function MoveButton({
  poll,
  finalist,
  direction,
  disabled,
}: {
  poll: Poll;
  finalist: Finalist;
  direction: "up" | "down";
  disabled: boolean;
}) {
  return (
    <form action={moveFinalist}>
      <input type="hidden" name="poll_id" value={poll.id} />
      <input type="hidden" name="finalist_id" value={finalist.id} />
      <input type="hidden" name="direction" value={direction} />
      <button
        type="submit"
        disabled={disabled}
        aria-label={`Move ${finalist.name} ${direction}`}
        className="px-1 text-sand hover:text-gold-dark disabled:invisible"
      >
        {direction === "up" ? "▲" : "▼"}
      </button>
    </form>
  );
}

// Opened and closed through the URL (?edit=...), so it needs no client-side state.
function FinalistDrawer({
  poll,
  finalist,
  photoUrl,
}: {
  poll: Poll;
  finalist: Finalist | null;
  photoUrl: string | null;
}) {
  const closeHref = `/admin/polls?poll=${poll.id}`;
  return (
    <div className="fixed inset-0 z-20">
      <Link href={closeHref} aria-label="Close" className="absolute inset-0 bg-ink/35" />
      <form
        action={saveFinalist}
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-2xl"
      >
        <input type="hidden" name="poll_id" value={poll.id} />
        <input type="hidden" name="finalist_id" value={finalist?.id ?? ""} />
        <div className="flex items-center justify-between border-b border-latte px-6 py-5">
          <h2 className="text-2xl">{finalist ? "Edit finalist" : "Add finalist"}</h2>
          <Link href={closeHref} aria-label="Close" className="text-2xl leading-none text-ink">
            ×
          </Link>
        </div>
        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          <div className={labelClass}>
            Photo
            <div className="grid grid-cols-[96px_1fr] items-center gap-4 rounded-xl border border-dashed border-sand p-3">
              <div className="relative size-24 overflow-hidden rounded-lg bg-gold">
                {photoUrl && <Image src={photoUrl} alt="" fill sizes="96px" className="object-cover" />}
              </div>
              <div className="space-y-2 font-normal text-foreground">
                <input type="file" name="photo" accept="image/*" className="w-full text-xs" />
                <p className="text-xs">Up to 4MB. Portrait photos look best.</p>
                {photoUrl && (
                  <label className="flex items-center gap-2 text-xs">
                    <input type="checkbox" name="remove_photo" /> Remove current photo
                  </label>
                )}
              </div>
            </div>
          </div>
          <label className={labelClass}>
            Wish title
            <input name="name" required defaultValue={finalist?.name} className={inputClass} />
          </label>
          <label className={labelClass}>
            Story
            <textarea name="story" required rows={8} defaultValue={finalist?.story} className={inputClass} />
          </label>
        </div>
        <div className="flex justify-end gap-3 border-t border-latte px-6 py-4">
          <Link href={closeHref} className={secondaryButtonClass}>
            Cancel
          </Link>
          <button type="submit" className={primaryButtonClass}>
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
