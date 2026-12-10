import type { ReactNode } from "react";
import ClubMark from "./ClubMark";

export default function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden bg-cranberry px-5 pb-7 pt-8 text-white">
      {/* decorative blocks */}
      <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rotate-45 bg-blue-700" />
      <div className="pointer-events-none absolute bottom-3 right-10 h-10 w-10 bg-gold" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-gold" />
      <div className="pointer-events-none absolute left-1/2 top-4 h-2 w-16 bg-white/20" />

      <div className="relative mx-auto flex max-w-md items-end justify-between gap-3">
        <div className="flex min-w-0 items-end gap-3">
          <ClubMark size={44} />
          <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-white/75">ConnectFlow</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-white/85">{subtitle}</p>}
          </div>
        </div>
        {action}
      </div>
    </header>
  );
}
