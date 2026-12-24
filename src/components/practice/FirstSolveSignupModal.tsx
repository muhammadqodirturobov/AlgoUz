"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  Sparkles,
  X,
} from "lucide-react";
import {
  buildPracticeAuthHref,
  FREE_PRACTICE_PROBLEM_SLUG,
  NEXT_AFTER_FIRST_PROBLEM_PATH,
} from "@/lib/practice/accessGate";

interface FirstSolveSignupModalProps {
  open: boolean;
  mode: "celebration" | "locked";
  remainingCount: number;
  targetPath?: string;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function FirstSolveSignupModal({
  open,
  mode,
  remainingCount,
  targetPath = NEXT_AFTER_FIRST_PROBLEM_PATH,
  onClose,
}: FirstSolveSignupModalProps) {
  const { t } = useTranslation("modules");
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const primaryCtaRef = useRef<HTMLAnchorElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const getFocusable = (): HTMLElement[] => {
      const dialog = dialogRef.current;
      if (!dialog) return [];
      return Array.from(
        dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.getClientRects().length > 0);
    };

    const initialTarget = primaryCtaRef.current ?? getFocusable()[0];
    initialTarget?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }

      if (e.key !== "Tab") return;

      const focusables = getFocusable();
      if (focusables.length === 0) {
        e.preventDefault();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      const dialog = dialogRef.current;

      if (e.shiftKey) {
        if (active === first || !dialog?.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last || !dialog?.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      const prev = previousFocusRef.current;
      previousFocusRef.current = null;
      if (prev && prev.isConnected) {
        prev.focus();
      }
    };
  }, [open]);

  if (!open) return null;

  const isCelebration = mode === "celebration";
  const reason = isCelebration ? "first_solve" : "unlock_practice";
  const nextPath = isCelebration ? NEXT_AFTER_FIRST_PROBLEM_PATH : targetPath;
  const signupHref = buildPracticeAuthHref("signup", nextPath, reason);
  const loginHref = buildPracticeAuthHref("signin", nextPath, reason);

  const benefits = [
    t("practiceLab.gate.benefits.unlock", { count: remainingCount }),
    t("practiceLab.gate.benefits.saved"),
    t("practiceLab.gate.benefits.continue"),
  ];

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#05070a]/75 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="presentation"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="practice-gate-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-xl border border-[#252c37] bg-[#141920] p-6 text-zinc-100 shadow-2xl sm:p-7"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t("practiceLab.gate.closeAria")}
          className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-md border border-transparent text-zinc-400 transition-colors hover:border-[#252c37] hover:bg-[#1a212b] hover:text-zinc-100"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
          {isCelebration ? (
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Lock className="h-5 w-5" aria-hidden="true" />
          )}
        </div>

        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
          {isCelebration
            ? t("practiceLab.gate.celebrationEyebrow")
            : t("practiceLab.gate.lockedEyebrow")}
        </p>

        <h2
          id="practice-gate-modal-title"
          className="mt-1.5 pr-6 text-xl font-semibold tracking-tight text-white"
        >
          {isCelebration
            ? t("practiceLab.gate.celebrationTitle")
            : t("practiceLab.gate.lockedTitle")}
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          {isCelebration
            ? t("practiceLab.gate.celebrationSubtitle", {
                count: remainingCount,
              })
            : t("practiceLab.gate.lockedSubtitle", {
                count: remainingCount + 1,
              })}
        </p>

        <ul className="mt-5 space-y-2.5 border-y border-[#252c37] py-4 text-xs text-zinc-300">
          {benefits.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 space-y-2.5">
          <Link
            ref={primaryCtaRef}
            href={signupHref}
            className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md bg-[#10b981] px-4 text-sm font-semibold text-[#062016] transition-colors hover:bg-[#34d399] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]/60"
          >
            <span>{t("practiceLab.gate.createFreeAccount")}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          {!isCelebration && (
            <Link
              href={`/practice/${FREE_PRACTICE_PROBLEM_SLUG}`}
              onClick={onClose}
              className="flex min-h-[40px] w-full items-center justify-center rounded-md border border-[#252c37] bg-[#0d1015] px-4 text-xs font-medium text-zinc-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
            >
              {t("practiceLab.gate.tryFirstFree")}
            </Link>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
          <span>
            {t("practiceLab.gate.alreadyHaveAccount")}{" "}
            <Link
              href={loginHref}
              className="font-medium text-emerald-400 hover:underline"
            >
              {t("practiceLab.gate.logIn")}
            </Link>
          </span>

          {isCelebration && (
            <button
              type="button"
              onClick={onClose}
              className="text-zinc-500 transition-colors hover:text-zinc-300"
            >
              {t("practiceLab.gate.stayHere")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
