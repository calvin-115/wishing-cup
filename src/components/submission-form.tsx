"use client";

import { startTransition, useActionState } from "react";
import { honeypotField, type FormState } from "@/lib/forms";

type SubmissionFormProps = {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  submitLabel: string;
  successMessage: string;
  className?: string;
  buttonClassName: string;
  children: React.ReactNode;
};

const initialState: FormState = { status: "idle" };

export function SubmissionForm({
  action,
  submitLabel,
  successMessage,
  className,
  buttonClassName,
  children,
}: SubmissionFormProps) {
  const [state, formAction, pending] = useActionState(action, initialState);

  if (state.status === "sent") {
    return (
      <p role="status" className="bg-white p-6 text-center font-semibold text-ink">
        {successMessage}
      </p>
    );
  }

  return (
    <form
      // Submitting through onSubmit instead of the action prop stops React
      // from clearing every field when the server sends back an error.
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        startTransition(() => formAction(formData));
      }}
      className={className}
    >
      {children}
      <input
        type="text"
        name={honeypotField}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
      />
      <button type="submit" disabled={pending} className={buttonClassName}>
        {pending ? "Sending…" : submitLabel}
      </button>
      {state.status === "error" && (
        <p role="alert" className="col-span-full bg-white p-3 text-terracotta">
          {state.message}
        </p>
      )}
    </form>
  );
}
