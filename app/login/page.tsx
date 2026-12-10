import { Mail } from "lucide-react";
import ClubMark from "@/components/ClubMark";
import Notice from "@/components/Notice";
import { sendLoginLink } from "./actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; sent?: string }>;
}) {
  const { error, sent } = await searchParams;

  return (
    <main className="flex min-h-dvh flex-col bg-white">
      <section className="relative overflow-hidden bg-cranberry px-6 pb-14 pt-16 text-white">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rotate-45 bg-blue-700" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2 bg-gold" />
        <div className="pointer-events-none absolute bottom-5 left-6 h-6 w-6 bg-gold" />
        <div className="relative mx-auto max-w-md">
          <ClubMark size={56} />
          <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.25em] text-white/75">Rotaract UENR</p>
          <h1 className="mt-1 text-4xl font-extrabold tracking-tight">ConnectFlow</h1>
          <p className="mt-2 text-white/85">Never let a new face slip away.</p>
        </div>
      </section>

      <div className="relative z-10 mx-auto -mt-6 w-full max-w-md px-6">
        <div className="bg-white p-6 shadow-lg ring-1 ring-blue-100">
          {sent ? (
            <Notice tone="success">Check your email and tap the link to sign in.</Notice>
          ) : (
            <form action={sendLoginLink} className="space-y-4">
              <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
                Email
                <span className="relative">
                  <Mail size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-blue-600" aria-hidden="true" />
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="w-full border border-slate-300 py-3 pl-10 pr-3 text-base focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  />
                </span>
              </label>
              <button className="w-full bg-blue-700 p-3 text-base font-bold text-white active:bg-blue-900">
                Send sign-in link
              </button>
              {error && <Notice tone="error">{error}</Notice>}
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
