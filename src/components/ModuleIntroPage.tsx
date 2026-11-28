"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Compass } from "lucide-react";
import { useTranslation } from "react-i18next";

export type IntroModuleKey =
  | "codeViz"
  | "practice"
  | "systemDesign"
  | "interview"
  | "dashboard"
  | "pricing";

interface ModuleIntroPageProps {
  moduleKey: IntroModuleKey;
  statusType?: "planned" | "preview";
}

export default function ModuleIntroPage({
  moduleKey,
  statusType = "planned",
}: ModuleIntroPageProps) {
  const { t } = useTranslation("modules");

  const capabilities = t(`intro.${moduleKey}.capabilities`, {
    returnObjects: true,
  }) as string[];

  const statusLabel =
    statusType === "preview"
      ? t("intro.statusPreview")
      : t("intro.statusPlanned");

  return (
    <div className="w-full max-w-4xl mx-auto py-4 sm:py-8 flex flex-col gap-6">
      {/* Header Card */}
      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-8 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-mono uppercase tracking-wider text-indigo-300 bg-indigo-500/10 border border-indigo-500/30 px-3 py-1 rounded-lg">
            {t(`intro.${moduleKey}.badge`)}
          </span>

          <span
            className={`inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-lg border ${
              statusType === "preview"
                ? "bg-sky-500/10 text-sky-300 border-sky-500/30"
                : "bg-zinc-800 text-slate-300 border-zinc-700"
            }`}
          >
            {statusType === "preview" ? (
              <Compass className="w-3.5 h-3.5" />
            ) : (
              <Clock className="w-3.5 h-3.5 text-slate-400" />
            )}
            <span>{statusLabel}</span>
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {t(`intro.${moduleKey}.title`)}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            {t(`intro.${moduleKey}.subtitle`)}
          </p>
        </div>
      </section>

      {/* Availability Notice */}
      <section className="rounded-xl border border-zinc-800 bg-slate-900/70 px-5 py-4 flex flex-col gap-1.5">
        <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
          {t("intro.statusNoticeLabel")}
        </span>
        <p className="text-sm text-slate-200 leading-relaxed">
          {t(`intro.${moduleKey}.availability`)}
        </p>
      </section>

      {/* Planned Scope */}
      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 flex flex-col gap-4">
        <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
          {t("intro.plannedScopeTitle")}
        </h2>

        <ul className="flex flex-col gap-3">
          {Array.isArray(capabilities) &&
            capabilities.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm text-slate-200 leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
        </ul>
      </section>

      {/* Navigation Actions */}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Link
          href="/dsa"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-mono font-semibold transition-colors"
        >
          <span>{t("intro.ctaDsa")}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-slate-300 hover:text-white text-xs sm:text-sm font-mono transition-colors"
        >
          <span>{t("intro.ctaHome")}</span>
        </Link>
      </div>
    </div>
  );
}
