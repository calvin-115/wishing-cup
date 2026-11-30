"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { wishFields } from "@/lib/forms";
import type { PollStatus, ShowResults, SubmissionStatus } from "@/lib/supabase/database.types";
import { createClient } from "@/lib/supabase/server";

const bucket = "finalist-photos";
const statuses: PollStatus[] = ["draft", "open", "closed"];
const showResultsOptions: ShowResults[] = ["after_vote", "always", "closed"];
const submissionStatuses: SubmissionStatus[] = ["new", "read", "archived"];

// Row-level security also enforces this, but a denied update there affects
// zero rows without erroring, so check up front to fail loudly instead.
async function adminClient() {
  const supabase = await createClient();
  const { data: isAdmin, error } = await supabase.rpc("is_admin");
  if (error) throw error;
  if (!isAdmin) throw new Error("Not authorized");
  return supabase;
}

type AdminClient = Awaited<ReturnType<typeof adminClient>>;

function requiredField(formData: FormData, name: string) {
  const value = formData.get(name);
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`Missing form field: ${name}`);
  }
  return value.trim();
}

function optionalField(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function oneOf<T extends string>(value: string, options: readonly T[]): T {
  const match = options.find((option) => option === value);
  if (!match) throw new Error(`Unexpected value: ${value}`);
  return match;
}

function editorUrl(pollId: string) {
  return `/admin/polls?poll=${pollId}`;
}

async function uploadPhoto(supabase: AdminClient, pollId: string, photo: File) {
  const extension = photo.name.split(".").pop();
  const path = `${pollId}/${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage
    .from(bucket)
    .upload(path, photo, { contentType: photo.type });
  if (error) throw error;
  return path;
}

async function removePhotos(supabase: AdminClient, paths: string[]) {
  if (paths.length === 0) return;
  const { error } = await supabase.storage.from(bucket).remove(paths);
  if (error) throw error;
}

export async function createPoll() {
  const supabase = await adminClient();
  const { data, error } = await supabase
    .from("polls")
    .insert({ title: "Untitled poll" })
    .select("id")
    .single();
  if (error) throw error;
  redirect(editorUrl(data.id));
}

export async function updatePoll(formData: FormData) {
  const pollId = requiredField(formData, "poll_id");
  const status = oneOf(requiredField(formData, "status"), statuses);
  const supabase = await adminClient();

  if (status === "open") {
    // The schema allows one open poll at a time, so close the current one first.
    const closed = await supabase
      .from("polls")
      .update({ status: "closed" })
      .eq("status", "open")
      .neq("id", pollId);
    if (closed.error) throw closed.error;
  }

  const { error } = await supabase
    .from("polls")
    .update({
      title: requiredField(formData, "title"),
      intro: optionalField(formData, "intro"),
      closes_on: optionalField(formData, "closes_on"),
      show_results: oneOf(requiredField(formData, "show_results"), showResultsOptions),
      status,
    })
    .eq("id", pollId);
  if (error) throw error;
  refresh();
}

// Only drafts can be deleted, so votes are never thrown away.
export async function deleteDraftPoll(formData: FormData) {
  const pollId = requiredField(formData, "poll_id");
  const supabase = await adminClient();

  const finalists = await supabase.from("finalists").select("image_path").eq("poll_id", pollId);
  if (finalists.error) throw finalists.error;

  const { data: deleted, error } = await supabase
    .from("polls")
    .delete()
    .eq("id", pollId)
    .eq("status", "draft")
    .select("id");
  if (error) throw error;
  if (deleted.length === 0) throw new Error("Only draft polls can be deleted");

  await removePhotos(
    supabase,
    finalists.data.flatMap((finalist) => (finalist.image_path ? [finalist.image_path] : [])),
  );
  redirect("/admin/polls");
}

// Adds a finalist when finalist_id is empty, otherwise edits it.
export async function saveFinalist(formData: FormData) {
  const pollId = requiredField(formData, "poll_id");
  const finalistId = optionalField(formData, "finalist_id");
  const removeExistingPhoto = formData.get("remove_photo") === "on";
  const photo = formData.get("photo");
  const newPhoto = photo instanceof File && photo.size > 0 ? photo : null;
  const supabase = await adminClient();

  const fields = {
    name: requiredField(formData, "name"),
    story: requiredField(formData, "story"),
  };

  if (!finalistId) {
    const { count, error: countError } = await supabase
      .from("finalists")
      .select("*", { count: "exact", head: true })
      .eq("poll_id", pollId);
    if (countError) throw countError;

    const { error } = await supabase.from("finalists").insert({
      ...fields,
      poll_id: pollId,
      position: count ?? 0,
      image_path: newPhoto && (await uploadPhoto(supabase, pollId, newPhoto)),
    });
    if (error) throw error;
    redirect(editorUrl(pollId));
  }

  const existing = await supabase
    .from("finalists")
    .select("image_path")
    .eq("id", finalistId)
    .single();
  if (existing.error) throw existing.error;
  const oldPath = existing.data.image_path;

  let imagePath = oldPath;
  if (newPhoto) imagePath = await uploadPhoto(supabase, pollId, newPhoto);
  else if (removeExistingPhoto) imagePath = null;

  const { error } = await supabase
    .from("finalists")
    .update({ ...fields, image_path: imagePath })
    .eq("id", finalistId);
  if (error) throw error;

  // Delete the old file only after the row points away from it.
  if (oldPath && oldPath !== imagePath) await removePhotos(supabase, [oldPath]);
  redirect(editorUrl(pollId));
}

export async function moveFinalist(formData: FormData) {
  const pollId = requiredField(formData, "poll_id");
  const finalistId = requiredField(formData, "finalist_id");
  const direction = oneOf(requiredField(formData, "direction"), ["up", "down"] as const);
  const supabase = await adminClient();

  const { data: finalists, error } = await supabase
    .from("finalists")
    .select("id")
    .eq("poll_id", pollId)
    .order("position")
    .order("created_at");
  if (error) throw error;

  const ids = finalists.map((finalist) => finalist.id);
  const from = ids.indexOf(finalistId);
  const to = direction === "up" ? from - 1 : from + 1;
  if (from === -1 || to < 0 || to >= ids.length) return;
  [ids[from], ids[to]] = [ids[to], ids[from]];

  // Renumber everything, since finalists added before ordering existed all share position 0.
  const updates = await Promise.all(
    ids.map((id, position) => supabase.from("finalists").update({ position }).eq("id", id)),
  );
  const failed = updates.find((update) => update.error);
  if (failed?.error) throw failed.error;
  refresh();
}

export async function deleteFinalist(formData: FormData) {
  const supabase = await adminClient();
  const { data: finalist, error } = await supabase
    .from("finalists")
    .delete()
    .eq("id", requiredField(formData, "finalist_id"))
    .select("image_path")
    .single();
  if (error) throw error;

  if (finalist.image_path) await removePhotos(supabase, [finalist.image_path]);
  refresh();
}

export async function setSubmissionStatus(formData: FormData) {
  const supabase = await adminClient();
  const { error } = await supabase
    .from("submissions")
    .update({ status: oneOf(requiredField(formData, "status"), submissionStatuses) })
    .eq("id", requiredField(formData, "submission_id"));
  if (error) throw error;
  refresh();
}

// Turns a wish from the inbox into a finalist, then opens it in the editor
// so the owner can tidy the wording and add a photo.
export async function addWishToPoll(formData: FormData) {
  const submissionId = requiredField(formData, "submission_id");
  const pollId = requiredField(formData, "poll_id");
  const supabase = await adminClient();

  const { data: submission, error } = await supabase
    .from("submissions")
    .select()
    .eq("id", submissionId)
    .eq("kind", "wish")
    .single();
  if (error) throw error;

  const answer = (name: string) => {
    const label = wishFields.find((field) => field.name === name)?.label;
    return submission.answers.find((a) => a.label === label)?.value ?? "";
  };

  const { count, error: countError } = await supabase
    .from("finalists")
    .select("*", { count: "exact", head: true })
    .eq("poll_id", pollId);
  if (countError) throw countError;

  const { data: finalist, error: insertError } = await supabase
    .from("finalists")
    .insert({
      poll_id: pollId,
      name: answer("wish_title") || `${submission.name}'s wish`,
      story: answer("story"),
      position: count ?? 0,
    })
    .select("id")
    .single();
  if (insertError) throw insertError;

  const read = await supabase.from("submissions").update({ status: "read" }).eq("id", submissionId);
  if (read.error) throw read.error;
  redirect(`${editorUrl(pollId)}&edit=${finalist.id}`);
}
