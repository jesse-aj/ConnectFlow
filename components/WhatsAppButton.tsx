"use client";

import { Send } from "lucide-react";
import { markOpened } from "@/app/actions";

/** Opens WhatsApp with the prefilled message and records that the chat was opened (not sent). */
export default function WhatsAppButton({
  href,
  followUpId,
  label = "Open WhatsApp",
  className = "",
}: {
  href: string;
  followUpId: string;
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        void markOpened(followUpId);
      }}
      className={`flex items-center justify-center gap-2 bg-blue-600 p-3 text-base font-bold text-white active:bg-blue-800 ${className}`}
    >
      <Send size={18} aria-hidden="true" />
      {label}
    </a>
  );
}
