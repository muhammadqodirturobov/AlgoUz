"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Code2,
  LogOut,
  ShieldCheck,
  Sparkles,
  User as UserIcon,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { clearStoredLocalUser } from "@/lib/supabaseClient";

interface DashboardProps {
  userEmail: string;
  displayName: string;
  role: string;
  drafts: Array<{
    problem_slug: string;
    client_reported_solved: boolean;
    client_attempts: number;
    client_last_verdict: string | null;
    updated_at: string;
  }>;
  recentSubmissions: Array<{
    id: string;
    problem_slug: string;
    client_reported_status: string;
    client_passed_count: number;
    client_total_count: number;
    is_server_verified: boolean;
    created_at: string;
  }>;
  savedProblems: Array<{
    id: string;
    title: string;
    mode: string;
    algorithm_name: string | null;
    created_at: string;
  }>;
}

export default function DashboardClient({
  userEmail,
  displayName,
  role,
  drafts,
  recentSubmissions,
  savedProblems,
}: DashboardProps) {
  const router = useRouter();
  const supabase = createClient();

  const solvedCount = drafts.filter((d) => d.client_reported_solved).length;
  const totalAttempts = drafts.reduce(
    (sum, d) => sum + (d.client_attempts || 0),
    0
  );

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    clearStoredLocalUser();
    router.push("/");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-zinc-100">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-6">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-500/30 bg-indigo-600/20 text-indigo-300">
              <UserIcon className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-white">{displayName}</h1>
                <span className="rounded-md border border-zinc-700 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                  {role}
                </span>
              </div>
              <p className="font-mono text-xs text-zinc-400">{userEmail}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-xs font-mono font-semibold text-rose-300 transition hover:bg-rose-500/20"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Summary Stats */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-emerald-500/20 bg-zinc-900/60 p-5">
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>Client-Reported Solved</span>
            </div>
            <div className="mt-2 text-3xl font-bold text-emerald-400">
              {solvedCount}
            </div>
          </div>

          <div className="rounded-2xl border border-indigo-500/20 bg-zinc-900/60 p-5">
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <Code2 className="h-4 w-4 text-indigo-400" />
              <span>Synced Practice Attempts</span>
            </div>
            <div className="mt-2 text-3xl font-bold text-indigo-300">
              {totalAttempts}
            </div>
          </div>

          <div className="rounded-2xl border border-cyan-500/20 bg-zinc-900/60 p-5">
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <Sparkles className="h-4 w-4 text-cyan-400" />
              <span>Saved AI Analyses</span>
            </div>
            <div className="mt-2 text-3xl font-bold text-cyan-300">
              {savedProblems.length}
            </div>
          </div>
        </div>

        <div className="mb-8 rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-cyan-400" />
            <span>
              Protected by Supabase SSR Auth and PostgreSQL Row-Level Security (RLS).
              Practice outcomes are synced from local browser Pyodide runs and marked{" "}
              <code className="text-zinc-300">is_server_verified = false</code>.
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Recent Practice Submissions */}
          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
                Recent Practice Submissions
              </h2>
              <Link
                href="/practice"
                className="text-xs font-medium text-indigo-400 hover:text-indigo-300"
              >
                Open Practice →
              </Link>
            </div>
            {recentSubmissions.length === 0 ? (
              <p className="text-xs text-zinc-500">
                No synced practice submissions yet. Solve a problem in /practice to sync it here.
              </p>
            ) : (
              <div className="space-y-2.5">
                {recentSubmissions.map((sub) => (
                  <Link
                    key={sub.id}
                    href={`/practice/${sub.problem_slug}`}
                    className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/70 px-3.5 py-2.5 text-xs transition hover:border-zinc-700"
                  >
                    <div>
                      <div className="font-medium text-zinc-200">
                        {sub.problem_slug}
                      </div>
                      <div className="font-mono text-[11px] text-zinc-500">
                        {sub.client_passed_count}/{sub.client_total_count} cases •{" "}
                        {sub.is_server_verified ? "verified" : "client-evaluated"}
                      </div>
                    </div>
                    <span
                      className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${
                        sub.client_reported_status === "accepted"
                          ? "bg-emerald-500/15 text-emerald-300"
                          : "bg-rose-500/15 text-rose-300"
                      }`}
                    >
                      {sub.client_reported_status}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </section>

          {/* Saved AI Problem Solver Analyses */}
          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
                Saved AI Problem Analyses
              </h2>
              <Link
                href="/dsa?tab=aiSolver"
                className="text-xs font-medium text-indigo-400 hover:text-indigo-300"
              >
                Open AI Solver →
              </Link>
            </div>
            {savedProblems.length === 0 ? (
              <p className="text-xs text-zinc-500">
                No saved AI analyses yet.
              </p>
            ) : (
              <div className="space-y-2.5">
                {savedProblems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/70 px-3.5 py-2.5 text-xs"
                  >
                    <div>
                      <div className="font-medium text-zinc-200">
                        {item.title}
                      </div>
                      <div className="font-mono text-[11px] text-zinc-500">
                        {item.algorithm_name || item.mode}
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {new Date(item.created_at).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
