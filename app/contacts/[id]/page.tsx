import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCheck, History, Pencil, Phone } from "lucide-react";
import WhatsAppButton from "@/components/WhatsAppButton";
import BottomNav from "@/components/BottomNav";
import PageHeader from "@/components/PageHeader";
import Notice from "@/components/Notice";
import { confirmSent, updateContact } from "@/app/actions";
import DeleteContactForm from "@/components/DeleteContactForm";
import { getContact, getContactFollowUps, getTemplate } from "@/lib/data/queries";
import { buildMessage, whatsappLink } from "@/lib/domain/message";
import { formatDay } from "@/lib/domain/dates";

export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; updated?: string; error?: string }>;
}) {
  const { id } = await params;
  const { saved, updated, error } = await searchParams;

  const [contact, history, template] = await Promise.all([
    getContact(id),
    getContactFollowUps(id),
    getTemplate(),
  ]);
  if (!contact) notFound();

  const openFollowUp = history.find((f) => f.status === "open");
  const message = buildMessage(template, contact.full_name);
  const initials = contact.full_name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <>
      <PageHeader
        title={contact.full_name}
        subtitle={`Added ${formatDay(contact.date_added)}`}
        action={
          <Link href="/contacts" className="flex shrink-0 items-center gap-1 text-sm font-bold text-white/85">
            <ArrowLeft size={16} aria-hidden="true" />
            Back
          </Link>
        }
      />

      <main className="mx-auto max-w-md space-y-6 p-4 pb-28">
        {saved && <Notice tone="success">Contact saved. Follow-up set for 2 days from today.</Notice>}
        {updated && <Notice tone="success">Changes saved.</Notice>}
        {error && <Notice tone="error">{error}</Notice>}

        <section className="flex items-center gap-4 bg-white p-4 shadow-sm ring-1 ring-blue-100">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center bg-blue-700 text-lg font-extrabold text-white">
            {initials}
          </span>
          <div className="min-w-0">
            <a href={`tel:${contact.phone}`} className="inline-flex items-center gap-2 font-semibold text-blue-700">
              <Phone size={16} aria-hidden="true" />
              {contact.phone}
            </a>
            <p className="text-xs text-slate-500">Agreed to follow-ups on {formatDay(contact.consent_date)}</p>
          </div>
        </section>

        <DeleteContactForm contactId={contact.id} name={contact.full_name} />

        {openFollowUp && (
          <section className="space-y-3 border-l-4 border-blue-600 bg-white p-4 shadow-sm ring-1 ring-blue-100">
            <h2 className="text-sm font-bold uppercase tracking-wide text-blue-800">
              Next follow-up · {formatDay(openFollowUp.due_date)}
            </h2>
            <p className="border-l-2 border-blue-300 bg-blue-50 p-3 text-sm leading-relaxed text-slate-700">{message}</p>
            <WhatsAppButton href={whatsappLink(contact.phone, message)} followUpId={openFollowUp.id} className="w-full" />
            <form action={confirmSent}>
              <input type="hidden" name="follow_up_id" value={openFollowUp.id} />
              <input type="hidden" name="contact_id" value={contact.id} />
              <button className="flex w-full items-center justify-center gap-2 border-2 border-blue-600 p-3 text-base font-bold text-blue-700 active:bg-blue-50">
                <CheckCheck size={18} aria-hidden="true" />
                I sent it
              </button>
            </form>
          </section>
        )}

        <section className="space-y-2">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-blue-800">
            <History size={16} aria-hidden="true" />
            Follow-up history
          </h2>
          {history.length === 0 ? (
            <p className="text-sm text-slate-500">No follow-ups yet.</p>
          ) : (
            <ul className="divide-y divide-blue-100 ring-1 ring-blue-100">
              {history.map((f) => (
                <li key={f.id} className="bg-white p-3 text-sm">
                  <p className="font-bold">Due {formatDay(f.due_date)}</p>
                  <p className="text-slate-600">
                    {f.status === "completed"
                      ? `Sent. You confirmed on ${formatDay(f.sent_confirmed_at!.slice(0, 10))}.`
                      : f.message_opened_at
                        ? "WhatsApp opened. Not yet confirmed as sent."
                        : "Not contacted yet."}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>

        <form action={updateContact} className="space-y-4 bg-white p-5 shadow-sm ring-1 ring-blue-100">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-blue-800">
            <Pencil size={16} aria-hidden="true" />
            Edit contact
          </h2>
          <input type="hidden" name="id" value={contact.id} />
          <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
            Full name
            <input
              name="full_name"
              defaultValue={contact.full_name}
              required
              className="border border-slate-300 p-3 text-base focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
            Phone number
            <input
              name="phone"
              type="tel"
              defaultValue={contact.phone}
              required
              className="border border-slate-300 p-3 text-base focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </label>
          <button className="w-full bg-blue-700 p-3 font-bold text-white active:bg-blue-900">Save changes</button>
        </form>

      </main>

      <BottomNav />
    </>
  );
}
