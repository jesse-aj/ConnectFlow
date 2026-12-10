"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarClock, MessageSquareText, Users, type LucideIcon } from "lucide-react";

const items: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/", label: "Today", icon: CalendarClock },
  { href: "/contacts", label: "Contacts", icon: Users },
  { href: "/template", label: "Message", icon: MessageSquareText },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 border-t-2 border-blue-700 bg-white pb-[env(safe-area-inset-bottom)]">
      <ul className="mx-auto grid max-w-md grid-cols-3">
        {items.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex flex-col items-center gap-1 py-3 text-xs font-semibold ${
                  active ? "bg-blue-700 text-white" : "text-blue-800 active:bg-blue-50"
                }`}
              >
                <Icon size={22} strokeWidth={2.25} aria-hidden="true" />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
