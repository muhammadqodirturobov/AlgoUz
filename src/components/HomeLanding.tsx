"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  GitBranch,
  Globe,
  Layers,
  LayoutDashboard,
  MessageSquareCode,
  Play,
  Terminal,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import { SUPPORTED_LANGS, type Lang } from "@/lib/i18n/config";

const MODULE_CARDS = [
  {
    key: "dsa",
    href: "/dsa",
    icon: GitBranch,
    status: "active" as const,
    accent: "text-blue-400 border-blue-500/30 bg-blue-500/10",
  },
  {
    key: "codeViz",
    href: "/code-viz",
    icon: Terminal,
    status: "active" as const,
    accent: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
  },
  {
    key: "practice",
    href: "/practice",
    icon: Code2,
    status: "active" as const,
    accent: "text-indigo-400 border-indigo-500/30 bg-indigo-500/10",
  },
  {
    key: "systemDesign",
    href: "/system-design",
    icon: Layers,
    status: "planned" as const,
    accent: "text-slate-300 border-slate-700 bg-slate-800/70",
  },
  {
    key: "interview",
    href: "/interview",
    icon: MessageSquareCode,
    status: "planned" as const,
    accent: "text-slate-300 border-slate-700 bg-slate-800/70",
  },
  {
    key: "dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    status: "auth" as const,
    accent: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
  },
] as const;

const FLOW_STEPS = ["learn", "visualize", "solve", "track"] as const;

const HIGHLIGHT_ITEMS = [
  { key: "pythonViz", icon: Cpu },
  { key: "algoExplore", icon: GitBranch },
  { key: "localPractice", icon: Code2 },
  { key: "multilingual", icon: Globe },
] as const;

const PREVIEW_LINES = [
  { num: 1, code: "def two_sum(nums, target):", active: false },
  { num: 2, code: "    seen = {}", active: false },
  { num: 3, code: "    for i, x in enumerate(nums):", active: false },
  { num: 4, code: "        need = target - x", active: true },
  { num: 5, code: "        if need in seen:", active: false },
  { num: 6, code: "            return [seen[need], i]", active: false },
  { num: 7, code: "        seen[x] = i", active: false },
];

export default function HomeLanding() {
  const { t } = useTranslation("modules");
  const { t: tc } = useTranslation("common");
  const { lang, setLang } = useI18n();

  return (
    <div className="space-y-20 pb-8">
      {/* ── 1. Hero Section ─────────────────────────────────────────────── */}
      <section
        aria-labelledby="hero-heading"
        className="pt-4 sm:pt-8 lg:pt-12"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 font-mono text-xs font-medium text-blue-300">
              <Terminal className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              <span>{t("home.badge")}</span>
            </div>

            <h1
              id="hero-heading"
              className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:leading-[1.12]"
            >
              {t("home.heroTitle")}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {t("home.heroSubtitle")}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/dsa"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>{t("home.primaryCta")}</span>
              </Link>

              <Link
                href="/practice"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-600 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                <span>{t("home.secondaryCta")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Column: Visual Product Preview Mockup */}
          <div className="lg:col-span-6">
            <div
              aria-label={t("home.preview.label")}
              className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 shadow-2xl shadow-black/50"
            >
              {/* Window Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-950/90 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="ml-2 font-mono text-xs text-slate-300">
                    {t("home.preview.fileName")}
                  </span>
                </div>
                <div className="flex items-center gap-2 font-mono text-[11px]">
                  <span className="rounded-md border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 text-blue-300">
                    {t("home.preview.stepLabel")}
                  </span>
                  <span className="rounded-md border border-slate-700 bg-slate-900 px-2 py-0.5 text-slate-400">
                    {t("home.preview.runtimeTag")}
                  </span>
                </div>
              </div>

              {/* Preview Body: Code + Stack/Memory */}
              <div className="grid grid-cols-1 divide-y divide-slate-800 sm:grid-cols-12 sm:divide-x sm:divide-y-0">
                {/* Code Panel */}
                <div className="bg-slate-950/70 p-4 font-mono text-xs sm:col-span-7">
                  <div className="space-y-1">
                    {PREVIEW_LINES.map((line) => (
                      <div
                        key={line.num}
                        className={`flex items-center gap-3 rounded px-2 py-1 ${
                          line.active
                            ? "border-l-2 border-blue-400 bg-blue-500/15 text-blue-100"
                            : "text-slate-400"
                        }`}
                      >
                        <span className="w-4 select-none text-right text-[11px] text-slate-600">
                          {line.num}
                        </span>
                        <code className="whitespace-pre">{line.code}</code>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2 text-[11px] text-slate-300">
                    {t("home.preview.activeLineNote")}
                  </div>
                </div>

                {/* Stack & Memory Panel */}
                <div className="flex flex-col justify-between space-y-4 bg-slate-900/50 p-4 sm:col-span-5">
                  <div>
                    <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {t("home.preview.callStackTitle")}
                    </div>
                    <div className="rounded-xl border border-blue-500/30 bg-slate-950/80 p-3 font-mono text-xs">
                      <div className="font-semibold text-blue-300">
                        two_sum(nums, 9)
                      </div>
                      <div className="mt-2 space-y-1 text-[11px] text-slate-300">
                        <div>
                          <span className="text-slate-500">i:</span> 1
                        </div>
                        <div>
                          <span className="text-slate-500">x:</span> 7
                        </div>
                        <div>
                          <span className="text-slate-500">need:</span>{" "}
                          <span className="text-emerald-300">2</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {t("home.preview.memoryTitle")}
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3 font-mono text-[11px] text-slate-300">
                      <div>
                        <span className="text-cyan-400">nums</span>:{" "}
                        <span className="text-slate-200">[2, 7, 11, 15]</span>
                      </div>
                      <div className="mt-1">
                        <span className="text-cyan-400">seen</span>:{" "}
                        <span className="text-emerald-300">{"{2: 0}"}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Preview Footer */}
              <div className="flex items-center justify-between border-t border-slate-800 bg-slate-950/90 px-4 py-2.5">
                <span className="font-mono text-[11px] text-slate-500">
                  {t("home.preview.label")}
                </span>
                <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full w-[44%] rounded-full bg-blue-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Learning Modules (6 Core Cards) ──────────────────────────── */}
      <section aria-labelledby="modules-heading" className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
            {t("home.modules.eyebrow")}
          </p>
          <h2
            id="modules-heading"
            className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {t("home.modules.title")}
          </h2>
          <p className="text-sm text-slate-400 sm:text-base">
            {t("home.modules.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {MODULE_CARDS.map((mod) => {
            const Icon = mod.icon;
            const isPlanned = mod.status === "planned";
            return (
              <Link
                key={mod.key}
                href={mod.href}
                className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-blue-500/40 hover:bg-slate-900/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${mod.accent}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${
                        isPlanned
                          ? "border-slate-700 bg-slate-800/80 text-slate-400"
                          : mod.status === "auth"
                          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                          : "border-blue-500/30 bg-blue-500/10 text-blue-300"
                      }`}
                    >
                      {t(`home.modules.status.${mod.status}`)}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-white transition group-hover:text-blue-300">
                    {t(`home.modules.items.${mod.key}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {t(`home.modules.items.${mod.key}.description`)}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-blue-400 transition group-hover:translate-x-0.5">
                  <span>
                    {isPlanned
                      ? t("home.modules.viewOverview")
                      : t("home.modules.openModule")}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── 3. How It Works (4-Step Flow) ───────────────────────────────── */}
      <section
        aria-labelledby="how-it-works-heading"
        className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8"
      >
        <div className="mb-8 max-w-2xl space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
            {t("home.howItWorks.eyebrow")}
          </p>
          <h2
            id="how-it-works-heading"
            className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {t("home.howItWorks.title")}
          </h2>
          <p className="text-sm text-slate-400 sm:text-base">
            {t("home.howItWorks.subtitle")}
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FLOW_STEPS.map((step, idx) => (
            <li
              key={step}
              className="relative rounded-xl border border-slate-800 bg-slate-950/70 p-5"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="rounded-md border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 font-mono text-xs font-bold text-blue-300">
                  0{idx + 1}
                </span>
                {idx < FLOW_STEPS.length - 1 && (
                  <ArrowRight
                    className="hidden h-4 w-4 text-slate-600 lg:block"
                    aria-hidden="true"
                  />
                )}
              </div>
              <h3 className="text-base font-semibold text-white">
                {t(`home.howItWorks.steps.${step}.title`)}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                {t(`home.howItWorks.steps.${step}.description`)}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── 4. Feature Highlights ───────────────────────────────────────── */}
      <section aria-labelledby="highlights-heading" className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
            {t("home.highlights.eyebrow")}
          </p>
          <h2
            id="highlights-heading"
            className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {t("home.highlights.title")}
          </h2>
          <p className="text-sm text-slate-400 sm:text-base">
            {t("home.highlights.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {HIGHLIGHT_ITEMS.map(({ key, icon: Icon }) => (
            <div
              key={key}
              className="flex items-start gap-4 rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-semibold text-white">
                    {t(`home.highlights.items.${key}.title`)}
                  </h3>
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {t(`home.highlights.items.${key}.description`)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 5. Final CTA ────────────────────────────────────────────────── */}
      <section
        aria-labelledby="final-cta-heading"
        className="rounded-2xl border border-blue-500/30 bg-slate-900/70 p-8 text-center sm:p-10"
      >
        <h2
          id="final-cta-heading"
          className="mx-auto max-w-2xl text-2xl font-bold tracking-tight text-white sm:text-3xl"
        >
          {t("home.finalCta.title")}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
          {t("home.finalCta.subtitle")}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/code-viz"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            <Terminal className="h-4 w-4" aria-hidden="true" />
            <span>{t("home.finalCta.primary")}</span>
          </Link>
          <Link
            href="/practice"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950/80 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-600 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            <span>{t("home.finalCta.secondary")}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ── 6. Footer ───────────────────────────────────────────────────── */}
      <footer className="border-t border-slate-800 pt-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600">
                <Cpu className="h-4 w-4 text-white" aria-hidden="true" />
              </div>
              <span className="text-base font-bold tracking-tight text-white">
                Algo<span className="text-blue-400">UZ</span>
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              {t("home.footer.description")}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
              {t("home.footer.modulesTitle")}
            </h3>
            <ul className="grid grid-cols-2 gap-2 text-sm text-slate-400">
              {MODULE_CARDS.map((mod) => (
                <li key={mod.key}>
                  <Link
                    href={mod.href}
                    className="transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    {tc(`nav.${mod.key === "systemDesign" ? "systemDesign" : mod.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
              {t("home.footer.languagesTitle")}
            </h3>
            <div className="flex flex-wrap gap-2">
              {SUPPORTED_LANGS.map((code: Lang) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    lang === code
                      ? "border-blue-500/50 bg-blue-500/15 font-semibold text-blue-300"
                      : "border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-white"
                  }`}
                >
                  {tc(`languages.${code}`)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-900 pt-6 text-xs text-slate-500">
          {t("home.footer.copyright")}
        </div>
      </footer>
    </div>
  );
}
