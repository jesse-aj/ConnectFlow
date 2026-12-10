import Link from "next/link";
import { Search, UserPlus } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import PageHeader from "@/components/PageHeader";
import { getContacts } from "@/lib/data/queries";
import { formatDay } from "@/lib/domain/dates";
import Notice from "@/components/Notice";

function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

export default async function ContactsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; deleted?: string }>;
}) {
  const { q = "", deleted } = await searchParams;
  const contacts = await getContacts(q);

  return (
    <>
      <PageHeader
        title="Contacts"
        subtitle={`${contacts.length} ${contacts.length === 1 ? "person" : "people"}${q ? " found" : " saved"}`}
        action={
          <Link
            href="/contacts/new"
            className="flex shrink-0 items-center gap-2 bg-white px-4 py-2 text-sm font-bold text-blue-700 active:bg-blue-100"
          >
            <UserPlus size={18} aria-hidden="true" />
            Add
          </Link>
        }
      />

      <main className="mx-auto max-w-md space-y-4 p-4 pb-28">
        {deleted && <Notice tone="success">Contact deleted.</Notice>}
        <form className="relative">
          <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-blue-600" aria-hidden="true" />
          <input
            name="q"
            defaultValue={q}
            placeholder="Search name or phone"
            type="search"
            aria-label="Search contacts"
            className="w-full border border-slate-300 bg-white py-3 pl-10 pr-3 text-base focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
        </form>

        {contacts.length === 0 ? (
          <p className="border border-dashed border-blue-300 p-4 text-sm text-slate-500">
            {q ? "No contacts match your search." : "No contacts yet. Tap Add to save someone from outreach."}
          </p>
        ) : (
          <ul className="divide-y divide-blue-100 ring-1 ring-blue-100">
            {contacts.map((c) => (
              <li key={c.id}>
                <Link href={`/contacts/${c.id}`} className="flex items-center gap-3 bg-white p-3 active:bg-blue-50">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-blue-100 text-sm font-extrabold text-blue-800">
                    {initials(c.full_name)}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-bold">{c.full_name}</span>
                    <span className="block truncate text-sm text-slate-600">
                      {c.phone} · added {formatDay(c.date_added)}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>

      <BottomNav />
    </>
  );
}
