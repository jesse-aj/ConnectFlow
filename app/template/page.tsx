import { PenLine } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import PageHeader from "@/components/PageHeader";
import Notice from "@/components/Notice";
import { saveTemplate } from "@/app/actions";
import { getTemplate } from "@/lib/data/queries";
import { buildMessage } from "@/lib/domain/message";

export default async function TemplatePage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const { saved, error } = await searchParams;
  const template = await getTemplate();

  return (
    <>
      <PageHeader title="Message" subtitle="Used for every follow-up." />

      <main className="mx-auto max-w-md space-y-6 p-4 pb-28">
        {saved && <Notice tone="success">Message saved.</Notice>}
        {error && <Notice tone="error">{error}</Notice>}

        <form action={saveTemplate} className="space-y-3">
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <PenLine size={16} className="text-blue-700" aria-hidden="true" />
            Your template
          </label>
          <textarea
            name="template"
            defaultValue={template}
            rows={7}
            required
            className="w-full border border-slate-300 p-3 text-base leading-relaxed focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
          <p className="text-xs text-slate-500">
            Type <span className="bg-blue-100 px-1 font-mono font-bold text-blue-800">{"{name}"}</span> where the
            person&apos;s first name should go.
          </p>
          <button className="w-full bg-blue-700 p-3 text-base font-bold text-white active:bg-blue-900">
            Save message
          </button>
        </form>

        <section className="space-y-2">
          <h2 className="text-sm font-bold uppercase tracking-wide text-blue-800">Preview</h2>
          <div className="bg-blue-100 p-4">
            <p className="max-w-[85%] bg-white p-3 text-sm leading-relaxed text-slate-800 shadow-sm">
              {buildMessage(template, "Ama Mensah")}
            </p>
          </div>
        </section>
      </main>

      <BottomNav />
    </>
  );
}
