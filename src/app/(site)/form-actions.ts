"use server";

import {
  careerQuestions,
  contactFields,
  eventInquiryFields,
  honeypotField,
  wishFields,
  type FormField,
  type FormState,
} from "@/lib/forms";
import type { SubmissionKind } from "@/lib/supabase/database.types";
import { createClient } from "@/lib/supabase/server";

// Shown in the inbox's header rather than repeated in the answers.
const identityFields = new Set(["full_name", "first_name", "last_name", "email", "phone"]);
const maxResumeBytes = 4 * 1024 * 1024;
const failureMessage =
  "Sorry, something went wrong sending this. Please try again, or call us at (617) 982-6773.";

async function saveSubmission(
  kind: SubmissionKind,
  fields: FormField[],
  formData: FormData,
  filePath: string | null = null,
): Promise<FormState> {
  const values = new Map<string, string>();
  for (const field of fields) {
    const raw = formData.get(field.name);
    // Files are uploaded by the caller and passed in as filePath.
    if (raw instanceof File) continue;
    const value = raw?.trim() ?? "";
    if (field.required && !value) {
      return { status: "error", message: `Please fill in “${field.label}”.` };
    }
    values.set(field.name, value);
  }

  const email = values.get("email") ?? "";
  const fullName =
    values.get("full_name") ||
    [values.get("first_name"), values.get("last_name")].filter(Boolean).join(" ");
  const answers = fields
    .filter((field) => !identityFields.has(field.name) && values.get(field.name))
    .map((field) => ({ label: field.label, value: values.get(field.name) ?? "" }));

  const supabase = await createClient();
  const { error } = await supabase.from("submissions").insert({
    kind,
    // The contact form's name fields are optional, so fall back to the email.
    name: fullName || email,
    email,
    phone: values.get("phone") || null,
    answers,
    file_path: filePath,
  });
  if (error) {
    console.error(`Saving ${kind} submission failed`, error);
    return { status: "error", message: failureMessage };
  }
  return { status: "sent" };
}

// Bots fill every field, including the hidden one; report success so they move on.
function isBot(formData: FormData) {
  return Boolean(formData.get(honeypotField));
}

export async function submitContact(_prev: FormState, formData: FormData) {
  if (isBot(formData)) return { status: "sent" } as const;
  return saveSubmission("contact", contactFields, formData);
}

export async function submitEventInquiry(_prev: FormState, formData: FormData) {
  if (isBot(formData)) return { status: "sent" } as const;
  return saveSubmission("event", eventInquiryFields, formData);
}

export async function submitWish(_prev: FormState, formData: FormData) {
  if (isBot(formData)) return { status: "sent" } as const;
  return saveSubmission("wish", wishFields, formData);
}

export async function submitCareers(_prev: FormState, formData: FormData): Promise<FormState> {
  if (isBot(formData)) return { status: "sent" };

  const resume = formData.get("resume");
  if (!(resume instanceof File) || resume.size === 0) {
    return { status: "error", message: "Please attach your resume as a PDF." };
  }
  if (resume.type !== "application/pdf") {
    return { status: "error", message: "Your resume needs to be a PDF file." };
  }
  if (resume.size > maxResumeBytes) {
    return { status: "error", message: "Your resume is over 4MB. Please upload a smaller PDF." };
  }

  const supabase = await createClient();
  const path = `${crypto.randomUUID()}.pdf`;
  const { error } = await supabase.storage
    .from("resumes")
    .upload(path, resume, { contentType: "application/pdf" });
  if (error) {
    console.error("Uploading resume failed", error);
    return { status: "error", message: failureMessage };
  }

  return saveSubmission("careers", careerQuestions, formData, path);
}
