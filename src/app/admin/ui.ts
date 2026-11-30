// Class names shared by the admin pages, so the dashboard stays visually consistent.
export const cardClass = "rounded-2xl border border-latte bg-white";
export const inputClass =
  "w-full rounded-lg border border-latte bg-white px-3 py-2.5 text-ink focus:border-gold focus:outline-none";
export const labelClass = "flex flex-col gap-1.5 text-xs font-semibold text-ink";
export const primaryButtonClass =
  "rounded-lg bg-gold px-5 py-2.5 text-sm font-semibold text-white hover:bg-gold-dark";
export const secondaryButtonClass =
  "rounded-lg border border-latte bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-sand";
export const dangerButtonClass = "text-sm font-semibold text-terracotta hover:underline";
export const eyebrowClass = "text-xs font-semibold tracking-widest text-gold-dark uppercase";

export const statusPillClass = {
  open: "bg-[#e2f0e5] text-[#3f7a52]",
  draft: "border border-latte bg-cream/40 text-foreground",
  closed: "bg-[#f6e7e1] text-terracotta",
};
export const statusLabels = { open: "Voting open", draft: "Draft", closed: "Closed" };

export const kindLabels = {
  wish: "Wish",
  event: "Event inquiry",
  careers: "Job application",
  contact: "Feedback",
};
export const kindTagClass = {
  wish: "bg-gold/15 text-gold-dark",
  event: "bg-sage/15 text-sage",
  careers: "bg-[#ece6f3] text-[#6d5a8a]",
  contact: "bg-terracotta/15 text-terracotta",
};

export function formatSubmittedAt(timestamp: string) {
  return new Date(timestamp).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "America/New_York",
  });
}
