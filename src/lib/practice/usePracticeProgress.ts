"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase, subscribeToAuth } from "@/lib/supabaseClient";
import {
  claimLegacyPracticeProgress,
  discardLegacyPracticeProgress,
  hasLegacyPracticeProgress,
  mergeUserProgressMaps,
  readScopedPracticeProgress,
  SyncGenerationGuard,
  writeScopedPracticeProgress,
  type RemoteDraftRow,
} from "@/lib/storageIsolation";
import { consumePendingFirstSolve } from "@/lib/practice/accessGate";
import type {
  JudgeVerdict,
  PracticeProgressMap,
  ProblemProgressEntry,
} from "@/lib/practice/types";

export type ProgressSyncStatus = "local" | "syncing" | "synced" | "offline_error";

export function createClientAttemptId(slug: string): string {
  const randomUuid = globalThis.crypto?.randomUUID?.();
  if (randomUuid) {
    return `${slug}:${randomUuid}`;
  }
  return `${slug}:${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function usePracticeProgress() {
  const [progress, setProgress] = useState<PracticeProgressMap>({});
  const [user, setUser] = useState<User | null>(null);
  const [authResolved, setAuthResolved] = useState(false);
  const [syncStatus, setSyncStatus] = useState<ProgressSyncStatus>("local");
  const [hasLegacyProgress, setHasLegacyProgress] = useState(false);

  const guardRef = useRef<SyncGenerationGuard>(new SyncGenerationGuard());
  const draftTimersRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  const clearPendingTimers = useCallback(() => {
    for (const timer of Object.values(draftTimersRef.current)) {
      clearTimeout(timer);
    }
    draftTimersRef.current = {};
  }, []);

  useEffect(() => {
    setProgress(readScopedPracticeProgress(null));
    setHasLegacyProgress(hasLegacyPracticeProgress());
  }, []);

  useEffect(() => {
    const unsub = subscribeToAuth((currentUser) => {
      const nextUid = currentUser?.id ?? null;
      if (guardRef.current.currentUserId !== nextUid) {
        clearPendingTimers();
        guardRef.current.switchUser(nextUid);
        // Immediately clear stale in-memory state and load only this user's local scope
        const scoped = readScopedPracticeProgress(nextUid);
        if (nextUid) {
          const pending = consumePendingFirstSolve();
          if (pending) {
            const existing = scoped[pending.slug];
            scoped[pending.slug] = {
              solved: true,
              attempts: Math.max(existing?.attempts ?? 0, pending.attempts),
              lastVerdict: "accepted",
              savedCode: existing?.solved
                ? existing.savedCode || pending.savedCode
                : pending.savedCode || existing?.savedCode,
              updatedAt: pending.updatedAt,
            };
            writeScopedPracticeProgress(nextUid, scoped);
          }
        }
        setProgress(scoped);
      }
      setUser(currentUser);
      setAuthResolved(true);
      setHasLegacyProgress(hasLegacyPracticeProgress());

      if (!currentUser) {
        setSyncStatus("local");
      }
    });

    return () => {
      clearPendingTimers();
      unsub();
    };
  }, [clearPendingTimers]);

  // Merge user's scoped localStorage with Supabase practice_drafts
  useEffect(() => {
    if (!user) return;
    const uid = user.id;
    const gen = guardRef.current.currentGeneration;

    const syncWithSupabase = async () => {
      if (!guardRef.current.isCurrent(gen, uid)) return;
      setSyncStatus("syncing");

      try {
        const { data, error } = await supabase
          .from("practice_drafts")
          .select(
            "problem_slug, draft_code, client_reported_solved, client_attempts, client_last_verdict, updated_at"
          )
          .eq("user_id", uid);

        if (error) throw error;
        if (!guardRef.current.isCurrent(gen, uid)) return;

        const localMap = readScopedPracticeProgress(uid);
        const { merged, rowsToUpsert } = mergeUserProgressMaps(
          localMap,
          (data ?? []) as RemoteDraftRow[]
        );

        if (!guardRef.current.isCurrent(gen, uid)) return;
        writeScopedPracticeProgress(uid, merged);
        setProgress(merged);

        if (rowsToUpsert.length > 0) {
          const payload = rowsToUpsert.map((row) => ({
            ...row,
            user_id: uid,
          }));
          const { error: upsertErr } = await supabase
            .from("practice_drafts")
            .upsert(payload, { onConflict: "user_id,problem_slug" });
          if (upsertErr) throw upsertErr;
        }

        if (guardRef.current.isCurrent(gen, uid)) {
          setSyncStatus("synced");
        }
      } catch {
        if (guardRef.current.isCurrent(gen, uid)) {
          setSyncStatus("offline_error");
        }
      }
    };

    syncWithSupabase();
  }, [user]);

  const recordSubmission = useCallback(
    (
      slug: string,
      verdict: JudgeVerdict,
      code: string,
      meta?: { passedCount?: number; totalCount?: number }
    ) => {
      const targetUserId = guardRef.current.currentUserId;
      const gen = guardRef.current.currentGeneration;
      const nowIso = new Date().toISOString();

      // Cancel any pending debounced draft write so stale pre-submit state
      // cannot overwrite this submission row in Supabase.
      if (draftTimersRef.current[slug]) {
        clearTimeout(draftTimersRef.current[slug]);
        delete draftTimersRef.current[slug];
      }

      const current = readScopedPracticeProgress(targetUserId);
      const existing = current[slug];
      const updatedEntry: ProblemProgressEntry = {
        solved: Boolean(existing?.solved || verdict === "accepted"),
        attempts: (existing?.attempts ?? 0) + 1,
        lastVerdict: verdict,
        savedCode: code,
        updatedAt: nowIso,
      };
      const next: PracticeProgressMap = {
        ...current,
        [slug]: updatedEntry,
      };

      writeScopedPracticeProgress(targetUserId, next);
      if (guardRef.current.isCurrent(gen, targetUserId)) {
        setProgress(next);
      }

      if (!targetUserId) return;

      const passedCount = meta?.passedCount ?? 0;
      const totalCount = meta?.totalCount ?? 0;
      const attemptId = createClientAttemptId(slug);

      setSyncStatus("syncing");
      Promise.all([
        supabase.from("practice_drafts").upsert(
          {
            user_id: targetUserId,
            problem_slug: slug,
            draft_code: code,
            client_reported_solved: updatedEntry.solved,
            client_attempts: updatedEntry.attempts,
            client_last_verdict: verdict,
            is_server_verified: false,
          },
          { onConflict: "user_id,problem_slug" }
        ),
        supabase.from("practice_submissions").upsert(
          {
            user_id: targetUserId,
            problem_slug: slug,
            source_code: code,
            client_reported_status: verdict === "idle" ? "unverified" : verdict,
            client_passed_count: passedCount,
            client_total_count: totalCount,
            is_server_verified: false,
            client_attempt_id: attemptId,
          },
          { onConflict: "user_id,client_attempt_id", ignoreDuplicates: true }
        ),
      ])
        .then(([draftRes, subRes]) => {
          if (!guardRef.current.isCurrent(gen, targetUserId)) return;
          setSyncStatus(
            draftRes.error || subRes.error ? "offline_error" : "synced"
          );
        })
        .catch(() => {
          if (!guardRef.current.isCurrent(gen, targetUserId)) return;
          setSyncStatus("offline_error");
        });
    },
    []
  );

  const saveDraftCode = useCallback((slug: string, code: string) => {
    const targetUserId = guardRef.current.currentUserId;
    const gen = guardRef.current.currentGeneration;
    const nowIso = new Date().toISOString();

    const current = readScopedPracticeProgress(targetUserId);
    const existing = current[slug];
    const nextEntry: ProblemProgressEntry = {
      solved: existing?.solved ?? false,
      attempts: existing?.attempts ?? 0,
      lastVerdict: existing?.lastVerdict,
      savedCode: code,
      updatedAt: nowIso,
    };
    const nextMap: PracticeProgressMap = {
      ...current,
      [slug]: nextEntry,
    };

    writeScopedPracticeProgress(targetUserId, nextMap);
    if (guardRef.current.isCurrent(gen, targetUserId)) {
      setProgress(nextMap);
    }

    if (!targetUserId) return;

    if (draftTimersRef.current[slug]) {
      clearTimeout(draftTimersRef.current[slug]);
    }

    draftTimersRef.current[slug] = setTimeout(async () => {
      delete draftTimersRef.current[slug];
      if (!guardRef.current.isCurrent(gen, targetUserId)) return;
      try {
        const { error } = await supabase.from("practice_drafts").upsert(
          {
            user_id: targetUserId,
            problem_slug: slug,
            draft_code: code,
            client_reported_solved: nextEntry.solved,
            client_attempts: nextEntry.attempts,
            client_last_verdict: nextEntry.lastVerdict ?? null,
            is_server_verified: false,
          },
          { onConflict: "user_id,problem_slug" }
        );
        if (guardRef.current.isCurrent(gen, targetUserId)) {
          setSyncStatus(error ? "offline_error" : "synced");
        }
      } catch {
        if (guardRef.current.isCurrent(gen, targetUserId)) {
          setSyncStatus("offline_error");
        }
      }
    }, 800);
  }, []);

  const clearDraftCode = useCallback((slug: string) => {
    const targetUserId = guardRef.current.currentUserId;
    const gen = guardRef.current.currentGeneration;
    const nowIso = new Date().toISOString();

    if (draftTimersRef.current[slug]) {
      clearTimeout(draftTimersRef.current[slug]);
      delete draftTimersRef.current[slug];
    }

    const current = readScopedPracticeProgress(targetUserId);
    const existing = current[slug];
    const nextMap: PracticeProgressMap = { ...current };

    if (existing && (existing.solved || existing.attempts > 0)) {
      nextMap[slug] = {
        ...existing,
        savedCode: undefined,
        updatedAt: nowIso,
      };
    } else {
      delete nextMap[slug];
    }

    writeScopedPracticeProgress(targetUserId, nextMap);
    if (guardRef.current.isCurrent(gen, targetUserId)) {
      setProgress(nextMap);
    }

    if (!targetUserId || !existing) return;

    setSyncStatus("syncing");
    void (async () => {
      try {
        const { error } = await supabase.from("practice_drafts").upsert(
          {
            user_id: targetUserId,
            problem_slug: slug,
            draft_code: "",
            client_reported_solved: existing.solved,
            client_attempts: existing.attempts,
            client_last_verdict: existing.lastVerdict ?? null,
            is_server_verified: false,
          },
          { onConflict: "user_id,problem_slug" }
        );
        if (!guardRef.current.isCurrent(gen, targetUserId)) return;
        setSyncStatus(error ? "offline_error" : "synced");
      } catch {
        if (!guardRef.current.isCurrent(gen, targetUserId)) return;
        setSyncStatus("offline_error");
      }
    })();
  }, []);

  const syncDraftMapToSupabase = useCallback(
    async (
      targetUserId: string,
      gen: number,
      map: PracticeProgressMap
    ): Promise<boolean> => {
      const rows = Object.entries(map).map(([slug, entry]) => ({
        user_id: targetUserId,
        problem_slug: slug,
        draft_code: entry.savedCode ?? "",
        client_reported_solved: entry.solved,
        client_attempts: entry.attempts,
        client_last_verdict: entry.lastVerdict ?? null,
        is_server_verified: false,
      }));

      if (rows.length === 0) {
        if (guardRef.current.isCurrent(gen, targetUserId)) {
          setSyncStatus("synced");
        }
        return true;
      }

      if (guardRef.current.isCurrent(gen, targetUserId)) {
        setSyncStatus("syncing");
      }

      try {
        const { error } = await supabase
          .from("practice_drafts")
          .upsert(rows, { onConflict: "user_id,problem_slug" });

        if (!guardRef.current.isCurrent(gen, targetUserId)) return false;

        if (error) {
          setSyncStatus("offline_error");
          return false;
        }
        setSyncStatus("synced");
        return true;
      } catch {
        if (guardRef.current.isCurrent(gen, targetUserId)) {
          setSyncStatus("offline_error");
        }
        return false;
      }
    },
    []
  );

  const claimLegacyProgress = useCallback(async () => {
    const targetUserId = guardRef.current.currentUserId;
    const gen = guardRef.current.currentGeneration;
    if (!targetUserId) return;

    const merged = claimLegacyPracticeProgress(targetUserId);
    setHasLegacyProgress(false);
    if (guardRef.current.isCurrent(gen, targetUserId)) {
      setProgress(merged);
    }

    await syncDraftMapToSupabase(targetUserId, gen, merged);
  }, [syncDraftMapToSupabase]);

  const retrySync = useCallback(async () => {
    const targetUserId = guardRef.current.currentUserId;
    const gen = guardRef.current.currentGeneration;
    if (!targetUserId) return;
    const localMap = readScopedPracticeProgress(targetUserId);
    await syncDraftMapToSupabase(targetUserId, gen, localMap);
  }, [syncDraftMapToSupabase]);

  const discardLegacyProgress = useCallback(() => {
    discardLegacyPracticeProgress();
    setHasLegacyProgress(false);
  }, []);

  return {
    progress,
    user,
    authResolved,
    syncStatus,
    hasLegacyProgress,
    recordSubmission,
    saveDraftCode,
    clearDraftCode,
    claimLegacyProgress,
    discardLegacyProgress,
    retrySync,
  };
}
