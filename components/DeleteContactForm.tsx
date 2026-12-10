"use client";

import { Trash2 } from "lucide-react";
import { deleteContact } from "@/app/actions";

export default function DeleteContactForm({ contactId, name }: { contactId: string; name: string }) {
  return (
    <form
      action={deleteContact}
      onSubmit={(e) => {
        if (!window.confirm(`Delete ${name}? Their follow-up history will be removed too. This cannot be undone.`)) {
          e.preventDefault();
        }
      }}
      className="pt-2"
    >
      <input type="hidden" name="id" value={contactId} />
      <button className="flex w-full items-center justify-center gap-2 border-2 border-cardinal p-3 font-bold text-cardinal active:bg-cardinal/10">
        <Trash2 size={18} aria-hidden="true" />
        Delete contact
      </button>
    </form>
  );
}
