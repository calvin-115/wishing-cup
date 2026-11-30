"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

type AdminNavProps = { unreadWishes: number; unreadOther: number };

export function AdminNav({ unreadWishes, unreadOther }: AdminNavProps) {
  const pathname = usePathname();
  const tab = useSearchParams().get("tab");
  const onInbox = pathname === "/admin/inbox";

  const groups = [
    {
      label: null,
      links: [{ href: "/admin", label: "Overview", active: pathname === "/admin", count: 0 }],
    },
    {
      label: "Wishes",
      links: [
        { href: "/admin/polls", label: "Wish Polls", active: pathname === "/admin/polls", count: 0 },
        {
          href: "/admin/inbox?tab=wish",
          label: "Wish Submissions",
          active: onInbox && tab === "wish",
          count: unreadWishes,
        },
      ],
    },
    {
      label: "Customers",
      links: [
        {
          href: "/admin/inbox",
          label: "Inbox",
          active: onInbox && tab !== "wish",
          count: unreadWishes + unreadOther,
        },
      ],
    },
  ];

  return (
    <nav className="flex flex-col gap-6">
      {groups.map((group) => (
        <div key={group.label ?? "main"} className="flex flex-col gap-0.5">
          {group.label && (
            <p className="px-3 pb-1 text-[11px] font-semibold tracking-[0.12em] uppercase">
              {group.label}
            </p>
          )}
          {group.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={link.active ? "page" : undefined}
              className={`flex items-center rounded-lg px-3 py-2 text-sm font-medium ${link.active ? "bg-gold/15 font-semibold text-gold-dark" : "text-ink hover:bg-cream/50"}`}
            >
              {link.label}
              {link.count > 0 && (
                <span className="ml-auto rounded-full bg-terracotta px-2 text-[11px] font-semibold text-white">
                  {link.count}
                </span>
              )}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  );
}
