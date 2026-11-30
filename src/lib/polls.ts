import type { Database } from "@/lib/supabase/database.types";

export type Poll = Database["public"]["Tables"]["polls"]["Row"];
export type Finalist = Database["public"]["Tables"]["finalists"]["Row"];

// The cafe is in Boston, so close dates mean "end of that day in Boston".
// Must match the votes insert policy in supabase/002-poll-editor.sql.
function bostonToday() {
  // en-CA formats as YYYY-MM-DD, the same shape as Postgres dates.
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());
}

export function isVotingOpen(poll: Poll) {
  return poll.status === "open" && (poll.closes_on === null || bostonToday() <= poll.closes_on);
}

export function daysLeft(poll: Poll) {
  if (!isVotingOpen(poll) || poll.closes_on === null) return null;
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((Date.parse(poll.closes_on) - Date.parse(bostonToday())) / msPerDay) + 1;
}

export function formatCloseDate(closesOn: string) {
  // Parsed as UTC midnight, so format in UTC to keep the same calendar day.
  return new Date(closesOn).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function showsResults(poll: Poll, hasVoted: boolean) {
  if (!isVotingOpen(poll) || poll.show_results === "always") return true;
  return poll.show_results === "after_vote" && hasVoted;
}

export function tally(rows: { finalist_id: string; vote_count: number }[]) {
  const total = rows.reduce((sum, row) => sum + row.vote_count, 0);
  const top = Math.max(0, ...rows.map((row) => row.vote_count));
  const byFinalist = new Map(rows.map((row) => [row.finalist_id, row.vote_count]));
  return {
    total,
    for(finalistId: string) {
      const count = byFinalist.get(finalistId) ?? 0;
      return {
        count,
        percent: total === 0 ? 0 : Math.round((count / total) * 100),
        leading: count > 0 && count === top,
      };
    },
  };
}

export const showResultsLabels: Record<Poll["show_results"], string> = {
  after_vote: "After someone votes",
  always: "Always",
  closed: "Only when voting closes",
};
