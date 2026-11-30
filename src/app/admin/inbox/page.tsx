import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import type { SubmissionKind } from "@/lib/supabase/database.types";
import { createClient } from "@/lib/supabase/server";
import { addWishToPoll, setSubmissionStatus } from "../actions";
import {
  cardClass,
  eyebrowClass,
  formatSubmittedAt,
  inputClass,
  kindLabels,
  kindTagClass,
  primaryButtonClass,
  secondaryButtonClass,
} from "../ui";

export const metadata: Metadata = { title: "Inbox" };

// The layout swaps admin pages for a sign-in form when signed out, so Next
// can't validate them for instant navigation; they need live data anyway.
export const instant = false;

const tabs = [
  { key: "all", label: "All" },
  { key: "wish", label: "Wishes" },
  { key: "event", label: "Events" },
  { key: "careers", label: "Careers" },
  { key: "contact", label: "Feedback" },
  { key: "archived", label: "Archived" },
] as const;
type TabKey = (typeof tabs)[number]["key"];

function isKind(value: string): value is SubmissionKind {
  return value in kindLabels;
}

function inboxUrl(tab: TabKey, id?: string) {
  const params = new URLSearchParams({ tab });
  if (id) params.set("id", id);
  return `/admin/inbox?${params}`;
}

export default async function InboxPage({ searchParams }: PageProps<"/admin/inbox">) {
  // See the comment in layout.tsx: keeps Supabase calls to real requests.
  await connection();
  const params = await searchParams;
  const tab = tabs.find((t) => t.key === params.tab)?.key ?? "all";
  const supabase = await createClient();

  let query = supabase.from("submissions").select().order("created_at", { ascending: false }).limit(200);
  query = tab === "archived" ? query.eq("status", "archived") : query.neq("status", "archived");
  if (isKind(tab)) query = query.eq("kind", tab);

  const [submissions, unread, polls] = await Promise.all([
    query,
    supabase.from("submissions").select("kind").eq("status", "new"),
    supabase.from("polls").select("id, title").neq("status", "closed").order("created_at", { ascending: false }),
  ]);
  if (submissions.error) throw submissions.error;
  if (unread.error) throw unread.error;
  if (polls.error) throw polls.error;

  const unreadCount = (key: TabKey) =>
    unread.data.filter((row) => key === "all" || row.kind === key).length;
  const selected = submissions.data.find((s) => s.id === params.id) ?? submissions.data[0];

  // Resumes are private; a signed link lets the admin open one for an hour.
  let resumeUrl: string | null = null;
  if (selected?.file_path) {
    const signed = await supabase.storage.from("resumes").createSignedUrl(selected.file_path, 3600);
    if (signed.error) throw signed.error;
    resumeUrl = signed.data.signedUrl;
  }

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <p className={eyebrowClass}>Customers</p>
        <h1 className="text-4xl">Inbox</h1>
      </header>

      <nav className="flex flex-wrap gap-1 border-b border-latte" aria-label="Inbox filters">
        {tabs.map((t) => {
          const count = t.key === "archived" ? 0 : unreadCount(t.key);
          return (
            <Link
              key={t.key}
              href={inboxUrl(t.key)}
              aria-current={t.key === tab ? "page" : undefined}
              className={`-mb-px border-b-2 px-3 py-2.5 text-sm font-semibold ${t.key === tab ? "border-gold text-ink" : "border-transparent hover:text-ink"}`}
            >
              {t.label}
              {count > 0 && <span className="ml-1.5 text-terracotta">{count}</span>}
            </Link>
          );
        })}
      </nav>

      {!selected ? (
        <p className={`${cardClass} p-10 text-center`}>
          {tab === "archived" ? "Nothing archived." : "No messages here yet."}
        </p>
      ) : (
        <div className={`${cardClass} grid overflow-hidden lg:grid-cols-[360px_1fr]`}>
          <ul className="max-h-[70vh] divide-y divide-latte overflow-y-auto border-b border-latte lg:border-r lg:border-b-0">
            {submissions.data.map((s) => {
              const preview = s.answers.map((a) => a.value).join(" · ");
              return (
                <li key={s.id}>
                  <Link
                    href={inboxUrl(tab, s.id)}
                    aria-current={s.id === selected.id ? "true" : undefined}
                    className={`block px-4 py-3.5 ${s.id === selected.id ? "bg-gold/15 shadow-[inset_3px_0_0_var(--color-gold)]" : "hover:bg-cream/40"}`}
                  >
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="flex min-w-0 items-center gap-2 font-semibold text-ink">
                        {s.status === "new" && (
                          <span className="size-2 flex-none rounded-full bg-terracotta" aria-label="Unread" />
                        )}
                        <span className="truncate">{s.name}</span>
                      </span>
                      <span className="flex-none text-xs">{formatSubmittedAt(s.created_at)}</span>
                    </span>
                    <span className="mt-0.5 line-clamp-2 text-sm">{preview}</span>
                    <span className={`mt-1.5 inline-block rounded px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase ${kindTagClass[s.kind]}`}>
                      {kindLabels[s.kind]}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <article className="space-y-6 p-6 lg:p-8">
            <header className="space-y-2 border-b border-latte pb-5">
              <span className={`inline-block rounded px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase ${kindTagClass[selected.kind]}`}>
                {kindLabels[selected.kind]}
              </span>
              <h2 className="text-2xl">{selected.name}</h2>
              <p className="text-sm">
                <a href={`mailto:${selected.email}`} className="text-gold-dark underline">
                  {selected.email}
                </a>
                {selected.phone && (
                  <>
                    {" · "}
                    <a href={`tel:${selected.phone}`} className="text-gold-dark underline">
                      {selected.phone}
                    </a>
                  </>
                )}
                {" · "}
                {formatSubmittedAt(selected.created_at)}
              </p>
            </header>

            <dl className="space-y-4">
              {selected.answers.map((answer) => (
                <div key={answer.label}>
                  <dt className="text-xs font-semibold tracking-wide uppercase">{answer.label}</dt>
                  <dd className="mt-1 whitespace-pre-line text-ink">{answer.value}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap items-center gap-3 border-t border-latte pt-5">
              {resumeUrl && (
                <a href={resumeUrl} target="_blank" rel="noreferrer" className={primaryButtonClass}>
                  Open resume (PDF)
                </a>
              )}
              <a href={`mailto:${selected.email}`} className={secondaryButtonClass}>
                Reply by email
              </a>
              {selected.status === "new" && (
                <StatusButton id={selected.id} status="read" label="Mark as read" />
              )}
              {selected.status === "read" && (
                <StatusButton id={selected.id} status="new" label="Mark as unread" />
              )}
              {selected.status === "archived" ? (
                <StatusButton id={selected.id} status="read" label="Move back to inbox" />
              ) : (
                <StatusButton id={selected.id} status="archived" label="Archive" />
              )}
            </div>

            {selected.kind === "wish" && (
              <form action={addWishToPoll} className="space-y-3 rounded-xl bg-gold/10 p-4">
                <input type="hidden" name="submission_id" value={selected.id} />
                <p className="font-semibold text-ink">Make this wish a finalist</p>
                {polls.data.length === 0 ? (
                  <p className="text-sm">
                    Create a draft or open poll first in{" "}
                    <Link href="/admin/polls" className="underline">
                      Wish Polls
                    </Link>
                    .
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-3">
                    <select name="poll_id" aria-label="Poll" className={`${inputClass} w-auto flex-1`}>
                      {polls.data.map((poll) => (
                        <option key={poll.id} value={poll.id}>
                          {poll.title}
                        </option>
                      ))}
                    </select>
                    <button type="submit" className={primaryButtonClass}>
                      Add to poll
                    </button>
                  </div>
                )}
              </form>
            )}
          </article>
        </div>
      )}
    </div>
  );
}

function StatusButton({ id, status, label }: { id: string; status: "new" | "read" | "archived"; label: string }) {
  return (
    <form action={setSubmissionStatus}>
      <input type="hidden" name="submission_id" value={id} />
      <input type="hidden" name="status" value={status} />
      <button type="submit" className={secondaryButtonClass}>
        {label}
      </button>
    </form>
  );
}
