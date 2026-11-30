"use server";

import { refresh } from "next/cache";
import { createClient } from "@/lib/supabase/server";

// Postgres unique_violation: this person already voted in this poll.
const alreadyVoted = "23505";

export async function castVote(formData: FormData) {
  const pollId = formData.get("poll_id");
  const finalistId = formData.get("finalist_id");
  if (typeof pollId !== "string" || typeof finalistId !== "string") {
    throw new Error("Vote is missing poll_id or finalist_id");
  }

  // Row-level security rejects voters who aren't signed in and closed polls.
  const supabase = await createClient();
  const { error } = await supabase
    .from("votes")
    .insert({ poll_id: pollId, finalist_id: finalistId });
  // A double-click submits twice; the first vote stands, so that's not an error.
  if (error && error.code !== alreadyVoted) throw error;
  refresh();
}
