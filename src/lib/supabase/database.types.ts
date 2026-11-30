// Mirrors supabase/schema.sql. Can be regenerated with
// `npx supabase gen types typescript --project-id <id>`.

export type PollStatus = "draft" | "open" | "closed";
export type ShowResults = "after_vote" | "always" | "closed";
export type SubmissionKind = "wish" | "event" | "careers" | "contact";
export type SubmissionStatus = "new" | "read" | "archived";
export type Answer = { label: string; value: string };

export type Database = {
  public: {
    Tables: {
      polls: {
        Row: {
          id: string;
          title: string;
          status: PollStatus;
          intro: string | null;
          closes_on: string | null;
          show_results: ShowResults;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          status?: PollStatus;
          intro?: string | null;
          closes_on?: string | null;
          show_results?: ShowResults;
          created_at?: string;
        };
        Update: {
          title?: string;
          status?: PollStatus;
          intro?: string | null;
          closes_on?: string | null;
          show_results?: ShowResults;
        };
        Relationships: [];
      };
      finalists: {
        Row: {
          id: string;
          poll_id: string;
          name: string;
          story: string;
          image_path: string | null;
          position: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          poll_id: string;
          name: string;
          story: string;
          image_path?: string | null;
          position?: number;
          created_at?: string;
        };
        Update: { name?: string; story?: string; image_path?: string | null; position?: number };
        Relationships: [];
      };
      votes: {
        Row: { poll_id: string; user_id: string; finalist_id: string; created_at: string };
        Insert: { poll_id: string; finalist_id: string; user_id?: string; created_at?: string };
        Update: never;
        Relationships: [];
      };
      submissions: {
        Row: {
          id: string;
          kind: SubmissionKind;
          name: string;
          email: string;
          phone: string | null;
          answers: Answer[];
          file_path: string | null;
          status: SubmissionStatus;
          created_at: string;
        };
        Insert: {
          kind: SubmissionKind;
          name: string;
          email: string;
          phone?: string | null;
          answers?: Answer[];
          file_path?: string | null;
        };
        Update: { status?: SubmissionStatus };
        Relationships: [];
      };
      admins: {
        Row: { user_id: string };
        Insert: { user_id: string };
        Update: never;
        Relationships: [];
      };
    };
    Views: Record<never, never>;
    Functions: {
      is_admin: { Args: Record<never, never>; Returns: boolean };
      poll_results: {
        Args: { target_poll: string };
        Returns: { finalist_id: string; vote_count: number }[];
      };
    };
  };
};
