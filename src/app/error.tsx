"use client";

import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-500/10 text-rose-400">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <h1 className="text-2xl font-bold text-white">
        Xatolik yuz berdi / Something went wrong
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-400">
        Sahifani qayta yuklab ko&apos;ring yoki bosh sahifaga qayting.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 font-mono text-xs font-semibold text-white transition hover:bg-blue-500"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Try again</span>
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 font-mono text-xs font-semibold text-slate-200 transition hover:bg-slate-800"
        >
          <span>Home</span>
        </Link>
      </div>
    </div>
  );
}
