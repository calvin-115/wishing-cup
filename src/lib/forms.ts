// Field lists for the public forms. The submit actions store each answer
// next to its label, so the inbox shows the question that was asked.

export type FormState = { status: "idle" | "sent" } | { status: "error"; message: string };

export type FormField = { name: string; label: string; required?: boolean };

// Filled in only by bots: the input is hidden from people.
export const honeypotField = "company_website";

export const contactFields: FormField[] = [
  { name: "first_name", label: "First name" },
  { name: "last_name", label: "Last name" },
  { name: "phone", label: "Phone", required: true },
  { name: "email", label: "Email", required: true },
  { name: "message", label: "Message" },
];

export const eventInquiryFields: FormField[] = [
  { name: "full_name", label: "Full name", required: true },
  { name: "phone", label: "Phone", required: true },
  { name: "email", label: "Email", required: true },
  { name: "event_type", label: "Event type", required: true },
];

export const wishFields: FormField[] = [
  { name: "full_name", label: "Your name", required: true },
  { name: "email", label: "Email", required: true },
  { name: "phone", label: "Phone" },
  { name: "wish_for", label: "Who is this wish for?", required: true },
  { name: "wish_title", label: "Your wish in one sentence", required: true },
  { name: "story", label: "Tell us the story", required: true },
];

export const wishForOptions = ["Myself", "Someone I love", "My community"];

type CareerQuestion = FormField &
  (
    | { type: "text" | "tel" | "email" | "date" | "textarea" }
    | { type: "radio"; options: string[] }
    | { type: "file"; accept: string }
  );

export const careerQuestions: CareerQuestion[] = [
  { name: "full_name", label: "Full Name", type: "text", required: true },
  { name: "phone", label: "Phone", type: "tel", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "position", label: "What position are you applying for?", type: "text" },
  { name: "employment_type", label: "Are you applying for full-time or part-time?", type: "text" },
  { name: "availability", label: "What’s your availability? (Days & Times)", type: "textarea", required: true },
  {
    name: "experience",
    label: "Do you have prior experience in food service or hospitality?",
    type: "radio",
    options: ["Yes", "No", "Somewhat / Limited"],
    required: true,
  },
  { name: "previous_roles", label: "If yes, where have you worked? What was your role?", type: "textarea", required: true },
  { name: "strengths", label: "What strengths do you bring to a team environment?", type: "textarea", required: true },
  { name: "customer_service", label: "How would you describe excellent customer service?", type: "textarea", required: true },
  {
    name: "mission",
    label: "Wishing Cup is a mission-led café. What does “every sip is a wish” mean to you?",
    type: "textarea",
    required: true,
  },
  { name: "start_date", label: "What’s your ideal start date?", type: "date", required: true },
  {
    name: "work_authorization",
    label: "Are you legally authorized to work in the U.S.?",
    type: "radio",
    options: ["Yes", "No"],
    required: true,
  },
  { name: "over_18", label: "Are you 18 years or older?", type: "radio", options: ["Yes", "No"], required: true },
  { name: "resume", label: "Upload your resume (PDF only, up to 4MB)", type: "file", accept: ".pdf", required: true },
  { name: "referral_source", label: "How did you hear about us?", type: "text", required: true },
  {
    name: "admired_business",
    label: "Tell us about a cafe, brand, or business you admire — and why",
    type: "textarea",
    required: true,
  },
  { name: "social_profile", label: "Instagram or LinkedIn (optional)", type: "text" },
  { name: "anything_else", label: "Anything else you’d like us to know?", type: "textarea" },
];
