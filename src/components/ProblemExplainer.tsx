"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  Sparkles,
  Code2,
  FileText,
  Play,
  RotateCcw,
  Copy,
  Check,
  ChevronRight,
  ChevronLeft,
  Activity,
  Layers,
  AlertCircle,
  HelpCircle,
  Cpu,
  Terminal,
  Bookmark,
  BookmarkCheck,
  History,
  Trash2,
  Bot,
  Zap,
} from "lucide-react";
import type { User } from "@supabase/supabase-js";
import { useTranslation } from "react-i18next";
import { useI18n } from "@/lib/I18nProvider";
import { supabase, subscribeToAuth } from "@/lib/supabaseClient";
import {
  claimLegacySavedProblems,
  discardLegacySavedProblems,
  hasLegacySavedProblems,
  readScopedSavedProblems,
  SyncGenerationGuard,
  writeScopedSavedProblems,
} from "@/lib/storageIsolation";

export interface StepExplanation {
  stepNumber: number;
  descriptionUz?: string;
  descriptionRu?: string;
  descriptionEn?: string;
  stateSnapshot: string;
  highlightedLine?: number;
  titleUz?: string;
  titleRu?: string;
  titleEn?: string;
  explanationUz?: string;
  explanationRu?: string;
  explanationEn?: string;
  activeLine?: number;
}

export interface ProblemAnalysisResponse {
  title: string;
  detectedAlgorithm?: string;
  timeComplexity?: string;
  spaceComplexity?: string;
  complexityExplanationUz?: string;
  complexityExplanationRu?: string;
  complexityExplanationEn?: string;
  steps: StepExplanation[];
  referenceSolutionCpp?: string;
  referenceSolutionPython?: string;
  provider?: "gemini-live" | "algo-engine-offline";
  note?: string;
  noteUz?: string;
  noteRu?: string;
  noteEn?: string;
  // Aliases for compatibility
  algorithmName?: string;
  algorithmCategory?: string;
  approachSummaryUz?: string;
  approachSummaryRu?: string;
  approachSummaryEn?: string;
  complexity?: {
    timeWorst: string;
    timeAverage: string;
    space: string;
    edgeCasesUz: string[];
    edgeCasesRu?: string[];
    edgeCasesEn: string[];
    breakdownUz: string;
    breakdownRu?: string;
    breakdownEn: string;
  };
  referenceCode?: {
    python: string;
    cpp: string;
  };
}

type PresetId = "kadane" | "twoSum" | "binarySearch";

function pickLocalized<T>(
  lang: "uz" | "ru" | "en",
  values: { uz?: T; ru?: T; en?: T },
  fallback: T
): T {
  return values[lang] ?? values.en ?? values.uz ?? fallback;
}

interface SavedProblemItem {
  id: string;
  title: string;
  mode: "problem" | "code";
  createdAt: string;
  analysis: ProblemAnalysisResponse;
}

const PRESET_EXAMPLES = [
  {
    title: "Maximum Subarray (Kadane's Algorithm)",
    mode: "problem" as const,
    content:
      "Given an integer array nums, find the subarray with the largest sum, and return its sum. Solve in optimal O(N) linear time using Kadane's Algorithm or Dynamic Programming.",
    testCase: "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]",
  },
  {
    title: "Two Sum: Target Pair Finder",
    mode: "problem" as const,
    content:
      "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. Each input has exactly one solution in O(N) time.",
    testCase: "nums = [2, 7, 11, 15], target = 9",
  },
  {
    title: "Binary Search on Sorted Range",
    mode: "problem" as const,
    content:
      "Given an array of integers nums sorted in ascending order, and an integer target, write a function to search target in nums. Return its index or -1 in O(log n) runtime.",
    testCase: "nums = [-1, 0, 3, 5, 9, 12], target = 9",
  },
];

export default function ProblemExplainer() {
  const { lang } = useI18n();
  const { t } = useTranslation("modules");

  // Current user state
  const [user, setUser] = useState<User | null>(null);

  // Mode and form states (default to localized Kadane preset)
  const [activePreset, setActivePreset] = useState<PresetId | null>("kadane");
  const [mode, setMode] = useState<"problem" | "code">("problem");
  const [title, setTitle] = useState<string>(() =>
    t("aiSolver.presets.kadane.title")
  );
  const [content, setContent] = useState<string>(() =>
    t("aiSolver.presets.kadane.content")
  );
  const [testCase, setTestCase] = useState<string>(() =>
    t("aiSolver.presets.kadane.testCase")
  );

  // Keep unmodified preset fields synchronized when language changes
  useEffect(() => {
    if (!activePreset) return;
    setTitle(t(`aiSolver.presets.${activePreset}.title`));
    setContent(t(`aiSolver.presets.${activePreset}.content`));
    setTestCase(t(`aiSolver.presets.${activePreset}.testCase`));
  }, [lang, activePreset, t]);

  // Analysis Result and UI states
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [result, setResult] = useState<ProblemAnalysisResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Active step in timeline
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [activeCodeTab, setActiveCodeTab] = useState<"python" | "cpp">("python");
  const [isCopied, setIsCopied] = useState<boolean>(false);

  // Saved Problems History
  const [savedHistory, setSavedHistory] = useState<SavedProblemItem[]>([]);
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [hasLegacySaved, setHasLegacySaved] = useState<boolean>(false);
  const authGuardRef = useRef<SyncGenerationGuard>(new SyncGenerationGuard());

  // Track auth state with unified listener
  useEffect(() => {
    setHasLegacySaved(hasLegacySavedProblems());
    const unsubscribe = subscribeToAuth((currentUser) => {
      const nextUid = currentUser?.id ?? null;
      if (authGuardRef.current.currentUserId !== nextUid) {
        authGuardRef.current.switchUser(nextUid);
        // Clear previous user's in-memory history and load only the new user's scope
        setSavedHistory(readScopedSavedProblems<SavedProblemItem>(nextUid));
      }
      setUser(currentUser);
      setHasLegacySaved(hasLegacySavedProblems());
    });
    return () => unsubscribe();
  }, []);

  // Load history from user-scoped localStorage / Supabase
  const loadSavedHistory = useCallback(async () => {
    if (typeof window === "undefined") return;

    const uid = user?.id ?? null;
    const gen = authGuardRef.current.currentGeneration;
    const items = readScopedSavedProblems<SavedProblemItem>(uid);
    if (authGuardRef.current.isCurrent(gen, uid)) {
      setSavedHistory(items);
    }

    // If user is authenticated, query Supabase user_problems table
    if (user && !user.user_metadata?.is_local_bypass) {
      try {
        const { data, error } = await supabase
          .from("user_problems")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });

        if (!authGuardRef.current.isCurrent(gen, uid)) return;

        if (!error && data && data.length > 0) {
          const formatted: SavedProblemItem[] = data.map((d) => ({
            id: d.id,
            title: d.title,
            mode: d.mode || "problem",
            createdAt: d.created_at,
            analysis: d.analysis_json,
          }));
          const combined = [
            ...formatted,
            ...items.filter((i) => !formatted.some((f) => f.title === i.title)),
          ];
          writeScopedSavedProblems(uid, combined);
          setSavedHistory(combined);
        }
      } catch {
        // Fallback to user-scoped local storage
      }
    }
  }, [user]);

  useEffect(() => {
    loadSavedHistory();
  }, [loadSavedHistory]);

  const handleApplyPreset = (presetId: PresetId) => {
    setMode("problem");
    setActivePreset(presetId);
    setTitle(t(`aiSolver.presets.${presetId}.title`));
    setContent(t(`aiSolver.presets.${presetId}.content`));
    setTestCase(t(`aiSolver.presets.${presetId}.testCase`));
    setErrorMsg(null);
    setIsSaved(false);
  };

  // 1-Click Olympiad Task Loader (Two Sum / Maximum Subarray toggle)
  const handleLoadSampleOlympiad = () => {
    if (activePreset === "kadane" || title.includes("Maximum Subarray")) {
      handleApplyPreset("twoSum");
    } else {
      handleApplyPreset("kadane");
    }
  };

  const handleAnalyze = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!title.trim() && !content.trim()) {
      setErrorMsg(t("aiSolver.errEmptyInput"));
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    setIsSaved(false);

    try {
      const res = await fetch("/api/explain-problem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, title, content, testCase, lang }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to analyze problem");
      }

      const data: ProblemAnalysisResponse = await res.json();
      setResult(data);
      setActiveStepIdx(0);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Error analyzing problem";
      setErrorMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

  // Save to Supabase and LocalStorage
  const handleSaveProblem = async () => {
    if (!result) return;

    const newItem: SavedProblemItem = {
      id: `${Date.now()}`,
      title: title || result.title || result.detectedAlgorithm || "Problem Explanation",
      mode,
      createdAt: new Date().toISOString(),
      analysis: result,
    };

    // 1. Save to user-scoped LocalStorage
    const targetUserId = authGuardRef.current.currentUserId;
    const currentScoped = readScopedSavedProblems<SavedProblemItem>(targetUserId);
    const updated = [
      newItem,
      ...currentScoped.filter((i) => i.title !== newItem.title),
    ].slice(0, 20);
    setSavedHistory(updated);
    writeScopedSavedProblems(targetUserId, updated);

    // 2. Save to Supabase user_problems table if authenticated
    if (user && user.id === targetUserId) {
      try {
        await supabase.from("user_problems").insert([
          {
            user_id: user.id,
            title: newItem.title,
            mode: newItem.mode,
            content: content,
            test_case: testCase,
            algorithm_name: result.detectedAlgorithm || result.algorithmName,
            analysis_json: result,
          },
        ]);
      } catch {
        // Fallback already saved locally
      }
    }

    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleLoadSavedItem = (item: SavedProblemItem) => {
    setTitle(item.title);
    setMode(item.mode);
    setResult(item.analysis);
    setActiveStepIdx(0);
    setShowHistory(false);
  };

  const handleDeleteSavedItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const targetUserId = authGuardRef.current.currentUserId;
    const updated = savedHistory.filter((i) => i.id !== id);
    setSavedHistory(updated);
    writeScopedSavedProblems(targetUserId, updated);
  };

  const handleClaimLegacySaved = () => {
    const targetUserId = authGuardRef.current.currentUserId;
    const gen = authGuardRef.current.currentGeneration;
    if (!targetUserId) return;
    const merged = claimLegacySavedProblems<SavedProblemItem>(targetUserId);
    setHasLegacySaved(false);
    if (authGuardRef.current.isCurrent(gen, targetUserId)) {
      setSavedHistory(merged);
    }
  };

  const handleDiscardLegacySaved = () => {
    discardLegacySavedProblems();
    setHasLegacySaved(false);
  };

  const activeReferenceCode =
    activeCodeTab === "python"
      ? result?.referenceSolutionPython || result?.referenceCode?.python || ""
      : result?.referenceSolutionCpp || result?.referenceCode?.cpp || "";

  const handleCopyCode = () => {
    if (!activeReferenceCode) return;
    navigator.clipboard.writeText(activeReferenceCode);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const currentStep = result?.steps?.[activeStepIdx];
  const totalSteps = result?.steps?.length || 0;
  const currentHighlightLine =
    currentStep?.highlightedLine ?? currentStep?.activeLine;

  return (
    <div suppressHydrationWarning className="w-full flex flex-col gap-8">
      {/* ── Top Header Banner ────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-5 rounded-2xl bg-zinc-900/70 border border-zinc-800 shadow-xl">
        <div className="flex items-center gap-3.5">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 shadow-lg shadow-indigo-900/30">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span>{t("aiSolver.headerTitle")}</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1">
                <Bot className="w-3 h-3 text-cyan-400" />
                GEMINI 2.5 FLASH
              </span>
            </h2>
            <p className="text-xs text-slate-400 font-sans">
              {t("aiSolver.headerSubtitle")}
            </p>
          </div>
        </div>

        {/* Action Controls: 1-Click Sample & History Toggle */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Signature 1-Click Quick-Load Button */}
          <button
            onClick={handleLoadSampleOlympiad}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-xs font-mono font-medium text-amber-300 transition-all shadow-sm"
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>{t("aiSolver.loadSampleBtn")}</span>
          </button>

          {savedHistory.length > 0 && (
            <button
              onClick={() => setShowHistory((h) => !h)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-700 bg-zinc-800 text-xs font-mono text-slate-300 hover:text-white transition-colors"
            >
              <History className="w-3.5 h-3.5 text-indigo-400" />
              <span>{t("aiSolver.historyBtn")}</span>
              <span className="w-4 h-4 rounded-full bg-indigo-600 text-[10px] text-white flex items-center justify-center font-bold">
                {savedHistory.length}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* ── Explicit Legacy Saved Problems Ownership Banner ───────────────── */}
      {user && hasLegacySaved && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
          <span>{t("aiSolver.legacySync.prompt")}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleClaimLegacySaved}
              className="rounded-lg bg-amber-500/20 px-3 py-1.5 font-semibold text-amber-100 transition hover:bg-amber-500/30"
            >
              {t("aiSolver.legacySync.claim")}
            </button>
            <button
              type="button"
              onClick={handleDiscardLegacySaved}
              className="rounded-lg border border-zinc-700 bg-zinc-900/70 px-3 py-1.5 text-zinc-300 transition hover:bg-zinc-800"
            >
              {t("aiSolver.legacySync.dismiss")}
            </button>
          </div>
        </div>
      )}

      {/* ── Saved History Drawer (Collapsible) ─────────────────────────── */}
      {showHistory && savedHistory.length > 0 && (
        <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl flex flex-col gap-3 animate-in fade-in duration-150">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
            <span className="text-xs font-mono font-semibold uppercase text-slate-300 flex items-center gap-2">
              <History className="w-4 h-4 text-indigo-400" />
              {t("aiSolver.historyDrawerTitle")}
            </span>
            <button
              onClick={() => setShowHistory(false)}
              className="text-xs font-mono text-slate-400 hover:text-white"
            >
              {t("aiSolver.close")}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-h-48 overflow-y-auto">
            {savedHistory.map((item) => (
              <div
                key={item.id}
                onClick={() => handleLoadSavedItem(item)}
                className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-indigo-500/50 cursor-pointer flex items-start justify-between group transition-all"
              >
                <div className="flex flex-col gap-1 overflow-hidden pr-2">
                  <span className="text-xs font-mono font-semibold text-white truncate">
                    {item.title}
                  </span>
                  <span className="text-[10px] font-mono text-indigo-400">
                    {item.analysis.detectedAlgorithm ||
                      item.analysis.algorithmName ||
                      "Algorithm"}
                  </span>
                </div>
                <button
                  onClick={(e) => handleDeleteSavedItem(item.id, e)}
                  title="Delete"
                  className="opacity-0 group-hover:opacity-100 p-1 text-slate-500 hover:text-rose-400 transition-opacity"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Input Section: Two Modes ────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Form (lg:col-span-6) */}
        <form
          onSubmit={handleAnalyze}
          className="lg:col-span-6 flex flex-col gap-4 p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800 shadow-lg"
        >
          {/* Mode Switcher Tabs */}
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <div className="inline-flex rounded-xl bg-zinc-950 border border-zinc-800 p-1">
              <button
                type="button"
                onClick={() => setMode("problem")}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                  mode === "problem"
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-900/40"
                    : "text-slate-400 hover:text-white hover:bg-zinc-800"
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{t("aiSolver.modeProblem")}</span>
              </button>

              <button
                type="button"
                onClick={() => setMode("code")}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                  mode === "code"
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-900/40"
                    : "text-slate-400 hover:text-white hover:bg-zinc-800"
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>{t("aiSolver.modeCode")}</span>
              </button>
            </div>

            {/* Presets shortcut pills */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleApplyPreset("kadane")}
                className="px-2 py-0.5 rounded text-[10px] font-mono border border-zinc-700 bg-zinc-800 text-slate-300 hover:text-white hover:border-zinc-500 transition-colors"
              >
                Kadane
              </button>
              <button
                type="button"
                onClick={() => handleApplyPreset("twoSum")}
                className="px-2 py-0.5 rounded text-[10px] font-mono border border-zinc-700 bg-zinc-800 text-slate-300 hover:text-white hover:border-zinc-500 transition-colors"
              >
                Two Sum
              </button>
            </div>
          </div>

          {/* Problem Title Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-mono font-semibold text-slate-300">
              {t("aiSolver.labelTitle")}
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setActivePreset(null);
                setTitle(e.target.value);
              }}
              placeholder={t("aiSolver.placeholderTitle")}
              className="px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            />
          </div>

          {/* Description or Code Textarea */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-mono font-semibold text-slate-300">
                {mode === "problem"
                  ? t("aiSolver.labelDescProblem")
                  : t("aiSolver.labelDescCode")}
              </label>
              <span className="text-[10px] font-mono text-slate-500">
                {mode === "code" ? t("aiSolver.formatCode") : t("aiSolver.formatText")}
              </span>
            </div>
            <textarea
              rows={mode === "code" ? 7 : 5}
              value={content}
              onChange={(e) => {
                setActivePreset(null);
                setContent(e.target.value);
              }}
              placeholder={
                mode === "problem"
                  ? t("aiSolver.placeholderDescProblem")
                  : t("aiSolver.placeholderDescCode")
              }
              className="px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-y leading-relaxed"
            />
          </div>

          {/* Optional Testcase Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-mono font-semibold text-slate-300">
              {t("aiSolver.labelTestcase")}
            </label>
            <input
              type="text"
              value={testCase}
              onChange={(e) => {
                setActivePreset(null);
                setTestCase(e.target.value);
              }}
              placeholder={t("aiSolver.placeholderTestcase")}
              className="px-3.5 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            />
          </div>

          {errorMsg && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs font-mono text-rose-300">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center justify-center gap-2 mt-1 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-mono font-semibold text-xs transition-all shadow-lg shadow-indigo-900/40 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>{t("aiSolver.submitting")}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-cyan-300" />
                <span>{t("aiSolver.submit")}</span>
              </>
            )}
          </button>
        </form>

        {/* Right Info / Quick Guide (lg:col-span-6) */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800 shadow-lg flex flex-col gap-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-indigo-400">
                <Cpu className="w-4 h-4" />
                <h3 className="text-xs font-mono font-semibold uppercase text-slate-200">
                  {t("aiSolver.guideTitle")}
                </h3>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {t("aiSolver.liveReady")}
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {t("aiSolver.guideDesc")}
            </p>

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex flex-col gap-1">
                <span className="text-[10px] font-mono text-cyan-400 uppercase font-semibold">
                  {t("aiSolver.featureScrubberTitle")}
                </span>
                <span className="text-xs text-slate-400">
                  {t("aiSolver.featureScrubberDesc")}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex flex-col gap-1">
                <span className="text-[10px] font-mono text-amber-400 uppercase font-semibold">
                  {t("aiSolver.featureDualTitle")}
                </span>
                <span className="text-xs text-slate-400">
                  {t("aiSolver.featureDualDesc")}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Tip */}
          <div className="p-4 rounded-xl border border-dashed border-zinc-800 bg-zinc-950/60 flex items-start gap-3">
            <HelpCircle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
            <p className="text-xs text-slate-400 font-mono leading-relaxed">
              {t("aiSolver.tip")}
            </p>
          </div>
        </div>
      </div>

      {/* ── Generated Result Section ────────────────────────────────────── */}
      {result && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-300">
          {/* Algorithm Badge & Summary Card */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-zinc-900 to-indigo-950/40 border border-zinc-800 shadow-xl flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  {t("aiSolver.identifiedAlgo")}
                </span>
                <span className="text-sm font-bold font-mono text-cyan-300">
                  {result.detectedAlgorithm ||
                    result.algorithmName ||
                    t("aiSolver.defaultAlgo")}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                {result.provider === "gemini-live" ? (
                  <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    {t("aiSolver.geminiBadge")}
                  </span>
                ) : (
                  <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-indigo-600/30 text-indigo-300 border border-indigo-500/40">
                    {t("aiSolver.offlineBadge")}
                  </span>
                )}

                {/* Save Explanation Button */}
                <button
                  onClick={handleSaveProblem}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-lg border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-xs font-mono text-slate-200 transition-colors"
                >
                  {isSaved ? (
                    <>
                      <BookmarkCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400 font-semibold">
                        {t("aiSolver.saved")}
                      </span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="w-3.5 h-3.5 text-amber-400" />
                      <span>{t("aiSolver.saveBtn")}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <p className="text-sm text-slate-200 leading-relaxed font-sans">
              {pickLocalized(
                lang,
                {
                  uz: result.complexityExplanationUz || result.approachSummaryUz,
                  ru: result.complexityExplanationRu || result.approachSummaryRu,
                  en: result.complexityExplanationEn || result.approachSummaryEn,
                },
                ""
              )}
            </p>

            {(result.note || result.noteUz || result.noteRu || result.noteEn) && (
              <p className="text-[11px] font-mono text-slate-500 italic">
                {pickLocalized(
                  lang,
                  {
                    uz: result.noteUz,
                    ru: result.noteRu,
                    en: result.noteEn,
                  },
                  result.note || ""
                )}
              </p>
            )}
          </div>

          {/* Multi-Stage Interactive Execution Timeline with Slider */}
          <div className="flex flex-col gap-4 p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-mono font-semibold uppercase text-slate-200">
                  {t("aiSolver.timelineTitle")}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveStepIdx((p) => Math.max(0, p - 1))}
                  disabled={activeStepIdx === 0}
                  className="p-1.5 rounded-lg border border-zinc-700 bg-zinc-800 text-slate-300 hover:text-white hover:border-zinc-600 transition-colors disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono font-bold text-amber-400 tabular-nums">
                  {activeStepIdx + 1} / {totalSteps}
                </span>
                <button
                  onClick={() =>
                    setActiveStepIdx((p) => Math.min(totalSteps - 1, p + 1))
                  }
                  disabled={activeStepIdx === totalSteps - 1}
                  className="p-1.5 rounded-lg border border-zinc-700 bg-zinc-800 text-slate-300 hover:text-white hover:border-zinc-600 transition-colors disabled:opacity-40"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Interactive Progress Slider Bar */}
            {totalSteps > 1 && (
              <div className="flex flex-col gap-1.5 px-1 py-1">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>{t("aiSolver.startStep")}</span>
                  <span className="text-amber-400 font-semibold">
                    {t("aiSolver.progressLabel", {
                      pct: Math.round(((activeStepIdx + 1) / totalSteps) * 100),
                    })}
                  </span>
                  <span>{t("aiSolver.endStep", { total: totalSteps })}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={totalSteps - 1}
                  value={activeStepIdx}
                  onChange={(e) => setActiveStepIdx(Number(e.target.value))}
                  className="w-full h-2 rounded-lg bg-zinc-800 accent-amber-400 cursor-pointer"
                />
              </div>
            )}

            {/* Step Bubbles Timeline */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 select-none">
              {result.steps.map((st, idx) => {
                const isActive = idx === activeStepIdx;
                const isPassed = idx < activeStepIdx;

                return (
                  <button
                    key={idx}
                    onClick={() => setActiveStepIdx(idx)}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono transition-all whitespace-nowrap ${
                      isActive
                        ? "bg-amber-500 text-zinc-950 font-bold shadow-lg shadow-amber-500/20"
                        : isPassed
                        ? "bg-zinc-800 text-slate-300 hover:text-white border border-zinc-700"
                        : "bg-zinc-950 text-slate-500 hover:text-slate-300 border border-zinc-900"
                    }`}
                  >
                    <span>{t("aiSolver.stepLabel", { num: st.stepNumber })}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Step Details */}
            {currentStep && (
              <div className="flex flex-col gap-3 p-4 rounded-xl bg-zinc-950/80 border border-zinc-800">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-mono font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    <span>
                      {pickLocalized(
                        lang,
                        {
                          uz: currentStep.titleUz || currentStep.descriptionUz,
                          ru: currentStep.titleRu || currentStep.descriptionRu,
                          en: currentStep.titleEn || currentStep.descriptionEn,
                        },
                        t("aiSolver.stepLabel", { num: currentStep.stepNumber })
                      )}
                    </span>
                  </h4>
                  <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
                    {currentHighlightLine !== undefined && (
                      <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                        {t("aiSolver.lineLabel", { line: currentHighlightLine })}
                      </span>
                    )}
                    <span>
                      {t("aiSolver.stepOf", {
                        num: currentStep.stepNumber,
                        total: totalSteps,
                      })}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
                  {pickLocalized(
                    lang,
                    {
                      uz: currentStep.descriptionUz || currentStep.explanationUz,
                      ru: currentStep.descriptionRu || currentStep.explanationRu,
                      en: currentStep.descriptionEn || currentStep.explanationEn,
                    },
                    ""
                  )}
                </p>

                {/* State Snapshot Card */}
                {currentStep.stateSnapshot && (
                  <div className="p-3 rounded-lg bg-zinc-900 border border-zinc-800 font-mono text-xs text-cyan-300 flex items-center gap-2">
                    <span className="text-[10px] uppercase text-slate-500 font-semibold shrink-0">
                      {t("aiSolver.stateSnapshot")}
                    </span>
                    <span className="truncate">{currentStep.stateSnapshot}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ── Side-by-side Complexity & Synchronized Reference Code ───────── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Complexity Breakdown (lg:col-span-5) */}
            <div className="lg:col-span-5 flex flex-col gap-4 p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 shadow-xl">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
                <Activity className="w-4 h-4 text-cyan-400" />
                <h3 className="text-xs font-mono font-semibold uppercase text-slate-200">
                  {t("aiSolver.complexityTitle")}
                </h3>
              </div>

              {/* Metric Badges */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex flex-col gap-0.5">
                  <span className="text-[10px] font-mono text-slate-500 uppercase">
                    {t("aiSolver.timeComplexity")}
                  </span>
                  <span className="text-sm font-bold font-mono text-rose-400">
                    {result.timeComplexity ||
                      result.complexity?.timeWorst ||
                      "O(N)"}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex flex-col gap-0.5">
                  <span className="text-[10px] font-mono text-slate-500 uppercase">
                    {t("aiSolver.spaceComplexity")}
                  </span>
                  <span className="text-sm font-bold font-mono text-cyan-400">
                    {result.spaceComplexity ||
                      result.complexity?.space ||
                      "O(1)"}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                {pickLocalized(
                  lang,
                  {
                    uz:
                      result.complexityExplanationUz ||
                      result.complexity?.breakdownUz,
                    ru:
                      result.complexityExplanationRu ||
                      result.complexity?.breakdownRu,
                    en:
                      result.complexityExplanationEn ||
                      result.complexity?.breakdownEn,
                  },
                  ""
                )}
              </p>

              {/* Edge Cases if available */}
              {(result.complexity?.edgeCasesUz ||
                result.complexity?.edgeCasesRu ||
                result.complexity?.edgeCasesEn) && (
                <div className="flex flex-col gap-1.5 pt-2 border-t border-zinc-800">
                  <span className="text-[11px] font-mono font-semibold text-slate-400 uppercase">
                    {t("aiSolver.edgeCases")}
                  </span>
                  <ul className="list-disc list-inside space-y-1 text-xs text-slate-300 font-sans">
                    {pickLocalized(
                      lang,
                      {
                        uz: result.complexity?.edgeCasesUz,
                        ru: result.complexity?.edgeCasesRu,
                        en: result.complexity?.edgeCasesEn,
                      },
                      []
                    ).map((ec, idx) => (
                      <li key={idx} className="leading-snug">
                        {ec}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Synchronized Reference Implementation (lg:col-span-7) */}
            <div className="lg:col-span-7 flex flex-col rounded-2xl bg-zinc-950 border border-zinc-800 shadow-xl overflow-hidden">
              {/* Code Header Bar */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-900/90 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-indigo-400" />
                  <span className="text-xs font-mono text-slate-300 font-semibold">
                    {t("aiSolver.referenceTitle")}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {/* Language switch */}
                  <div className="inline-flex rounded-lg bg-zinc-950 border border-zinc-800 p-0.5">
                    <button
                      type="button"
                      onClick={() => setActiveCodeTab("python")}
                      className={`px-2.5 py-1 rounded text-[10px] font-mono font-medium transition-all ${
                        activeCodeTab === "python"
                          ? "bg-indigo-600 text-white shadow-sm"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      Python
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveCodeTab("cpp")}
                      className={`px-2.5 py-1 rounded text-[10px] font-mono font-medium transition-all ${
                        activeCodeTab === "cpp"
                          ? "bg-indigo-600 text-white shadow-sm"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      C++
                    </button>
                  </div>

                  {/* Copy Button */}
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-zinc-700 bg-zinc-800 text-[11px] font-mono text-slate-300 hover:text-white hover:border-zinc-500 transition-colors"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">{t("aiSolver.copied")}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t("aiSolver.copy")}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Synchronized Line-Numbered Code Block */}
              <div className="p-4 font-mono text-xs overflow-x-auto max-h-[380px] overflow-y-auto leading-relaxed">
                <div className="w-full flex flex-col font-mono text-xs">
                  {activeReferenceCode.split("\n").map((lineText, lineIdx) => {
                    const lineNum = lineIdx + 1;
                    const isCurrentLine = currentHighlightLine === lineNum;

                    return (
                      <div
                        key={lineIdx}
                        className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                          isCurrentLine
                            ? "bg-indigo-500/25 border-l-2 border-indigo-400 text-indigo-200 font-semibold"
                            : "text-slate-300 hover:bg-zinc-900/50"
                        }`}
                      >
                        <span
                          className={`w-7 shrink-0 text-right pr-3 select-none text-[11px] ${
                            isCurrentLine
                              ? "text-indigo-400 font-bold"
                              : "text-zinc-600"
                          }`}
                        >
                          {lineNum}
                        </span>
                        <span className="whitespace-pre overflow-x-visible">
                          {lineText || " "}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
