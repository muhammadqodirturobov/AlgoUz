import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]">
        <Compass className="h-6 w-6" />
      </div>
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-text)]">
        404
      </p>
      <h1 className="mt-2 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
        Sahifa topilmadi / Page Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm text-[var(--text-secondary)]">
        So&apos;ralgan sahifa mavjud emas yoki ko&apos;chirilgan. / The requested
        page could not be found.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2.5 font-mono text-xs font-semibold text-white transition hover:bg-[var(--accent-hover)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>AlgoUZ Home</span>
        </Link>
        <Link
          href="/practice"
          className="inline-flex items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-xs font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-surface-hover)]"
        >
          <span>Practice</span>
        </Link>
      </div>
    </div>
  );
}
