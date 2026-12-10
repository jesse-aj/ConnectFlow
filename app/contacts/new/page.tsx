import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Notice from "@/components/Notice";
import { addContact } from "@/app/actions";

export default async function NewContactPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <>
      <PageHeader
        title="New contact"
        subtitle="Takes about ten seconds."
        action={
          <Link href="/contacts" className="flex shrink-0 items-center gap-1 text-sm font-bold text-white/85">
            <ArrowLeft size={16} aria-hidden="true" />
            Back
          </Link>
        }
      />

      <main className="mx-auto max-w-md p-4">
        <form action={addContact} className="space-y-5 bg-white p-5 shadow-sm ring-1 ring-blue-100">
          <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
            Full name
            <input
              name="full_name"
              required
              autoComplete="off"
              className="border border-slate-300 p-3 text-base focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
            Phone number
            <input
              name="phone"
              type="tel"
              required
              inputMode="tel"
              placeholder="024 412 3456"
              className="border border-slate-300 p-3 text-base focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </label>

          <label className="flex items-start gap-3 border-2 border-blue-100 bg-blue-50 p-3 text-sm text-slate-700">
            <input name="consent" type="checkbox" required className="mt-0.5 h-5 w-5 accent-blue-700" />
            <span>This person agreed to receive follow-up messages from us.</span>
          </label>

          {error && <Notice tone="error">{error}</Notice>}

          <button className="w-full bg-blue-700 p-3 text-base font-bold text-white active:bg-blue-900">
            Save contact
          </button>
          <p className="flex items-center justify-center gap-2 text-sm text-slate-500">
            <Clock size={16} aria-hidden="true" />
            Follow-up scheduled for 2 days from today
          </p>
        </form>
      </main>
    </>
  );
}
