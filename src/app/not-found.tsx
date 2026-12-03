import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
        <Compass className="h-6 w-6" />
      </div>
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400">
        404
      </p>
      <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
        Sahifa topilmadi / Page Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-400">
        So&apos;ralgan sahifa mavjud emas yoki ko&apos;chirilgan. / The requested
        page could not be found.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 font-mono text-xs font-semibold text-white transition hover:bg-blue-500"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>AlgoUZ Home</span>
        </Link>
        <Link
          href="/practice"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 font-mono text-xs font-semibold text-slate-200 transition hover:bg-slate-800"
        >
          <span>Practice</span>
        </Link>
      </div>
    </div>
  );
}
