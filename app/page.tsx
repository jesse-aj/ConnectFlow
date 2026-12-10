import FollowUpCard from "@/components/FollowUpCard";
import BottomNav from "@/components/BottomNav";
import PageHeader from "@/components/PageHeader";
import { getOpenFollowUps, getTemplate } from "@/lib/data/queries";
import { classifyDue, todayIn, type DueStatus } from "@/lib/domain/dates";

export default async function DashboardPage() {
  const today = todayIn();
  const [rows, template] = await Promise.all([getOpenFollowUps(), getTemplate()]);

  const groups: Record<DueStatus, typeof rows> = { overdue: [], today: [], upcoming: [] };
  for (const row of rows) groups[classifyDue(row.due_date, today)].push(row);

  const sections: { key: DueStatus; title: string; empty: string }[] = [
    { key: "overdue", title: "Overdue", empty: "Nothing overdue. Well done." },
    { key: "today", title: "Due today", empty: "No follow-ups due today." },
    { key: "upcoming", title: "Coming up", empty: "No upcoming follow-ups." },
  ];

  const stats: { label: string; value: number; tone: string }[] = [
    { label: "Overdue", value: groups.overdue.length, tone: "text-cardinal" },
    { label: "Today", value: groups.today.length, tone: "text-gold-dark" },
    { label: "Coming", value: groups.upcoming.length, tone: "text-blue-700" },
  ];

  return (
    <>
      <PageHeader title="Today" subtitle="Who needs a message from you." />

      <main className="mx-auto max-w-md space-y-6 p-4 pb-28">
        <div className="grid grid-cols-3 gap-px bg-blue-200 ring-1 ring-blue-200">
          {stats.map((s) => (
            <div key={s.label} className="bg-white p-3 text-center">
              <p className={`text-2xl font-extrabold ${s.tone}`}>{s.value}</p>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>

        {sections.map((s) => (
          <section key={s.key} className="space-y-3">
            <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-blue-800">
              <span className="inline-block h-3 w-3 bg-cranberry" aria-hidden="true" />
              {s.title} ({groups[s.key].length})
            </h2>
            {groups[s.key].length === 0 ? (
              <p className="border border-dashed border-blue-300 p-4 text-sm text-slate-500">{s.empty}</p>
            ) : (
              groups[s.key].map((row) => (
                <FollowUpCard key={row.id} row={row} template={template} dueStatus={s.key} />
              ))
            )}
          </section>
        ))}
      </main>

      <BottomNav />
    </>
  );
}
