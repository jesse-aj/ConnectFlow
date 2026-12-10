import Link from "next/link";
import { CheckCheck, Phone } from "lucide-react";
import type { FollowUpRow } from "@/lib/data/types";
import { buildMessage, whatsappLink } from "@/lib/domain/message";
import { formatDay, type DueStatus } from "@/lib/domain/dates";
import { confirmSent } from "@/app/actions";
import WhatsAppButton from "./WhatsAppButton";

const accent: Record<DueStatus, string> = {
  overdue: "border-cardinal",
  today: "border-gold",
  upcoming: "border-blue-600",
};

const badge: Record<DueStatus, string> = {
  overdue: "bg-cardinal text-white",
  today: "bg-gold text-slate-900",
  upcoming: "bg-blue-100 text-blue-800",
};

export default function FollowUpCard({
  row,
  template,
  dueStatus,
}: {
  row: FollowUpRow;
  template: string;
  dueStatus: DueStatus;
}) {
  const { contacts: contact } = row;
  const opened = row.message_opened_at !== null;
  const message = buildMessage(template, contact.full_name);
  const link = whatsappLink(contact.phone, message);

  const dueText =
    dueStatus === "overdue"
      ? `Due ${formatDay(row.due_date)}`
      : dueStatus === "today"
        ? "Due today"
        : `Due ${formatDay(row.due_date)}`;

  return (
    <article className={`border-l-4 bg-white p-4 shadow-sm ring-1 ring-slate-200 ${accent[dueStatus]}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link href={`/contacts/${contact.id}`} className="block truncate text-lg font-bold hover:underline">
            {contact.full_name}
          </Link>
          <a href={`tel:${contact.phone}`} className="mt-0.5 inline-flex items-center gap-1.5 text-sm text-slate-600">
            <Phone size={14} aria-hidden="true" />
            {contact.phone}
          </a>
        </div>
        <span className={`shrink-0 px-2 py-1 text-xs font-bold uppercase tracking-wide ${badge[dueStatus]}`}>
          {dueText}
        </span>
      </div>

      <p className="mt-3 border-l-2 border-blue-300 bg-blue-50 p-3 text-sm leading-relaxed text-slate-700">{message}</p>

      <div className="mt-3 space-y-2">
        <WhatsAppButton href={link} followUpId={row.id} className="w-full" />
        <form action={confirmSent}>
          <input type="hidden" name="follow_up_id" value={row.id} />
          <input type="hidden" name="contact_id" value={contact.id} />
          <button className="flex w-full items-center justify-center gap-2 border-2 border-blue-600 p-3 text-base font-bold text-blue-700 active:bg-blue-50">
            <CheckCheck size={18} aria-hidden="true" />
            I sent it
          </button>
        </form>
        <p className="text-center text-xs text-slate-500">
          {opened
            ? "WhatsApp was opened. Tap “I sent it” only after you have sent the message."
            : "Not contacted yet."}
        </p>
      </div>
    </article>
  );
}
