"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { subscribeToAuth } from "@/lib/supabaseClient";
import {
  EMPTY_INTERVIEW_PROGRESS,
  readScopedInterviewProgress,
  SyncGenerationGuard,
  writeScopedInterviewProgress,
  type InterviewProgressState,
} from "@/lib/storageIsolation";

export function useInterviewProgress() {
  const [progress, setProgress] = useState<InterviewProgressState>(
    EMPTY_INTERVIEW_PROGRESS
  );
  const [user, setUser] = useState<User | null>(null);
  const guardRef = useRef<SyncGenerationGuard>(new SyncGenerationGuard());

  useEffect(() => {
    setProgress(readScopedInterviewProgress(null));
  }, []);

  useEffect(() => {
    const unsub = subscribeToAuth((currentUser) => {
      const nextUid = currentUser?.id ?? null;
      if (guardRef.current.currentUserId !== nextUid) {
        guardRef.current.switchUser(nextUid);
        setProgress(readScopedInterviewProgress(nextUid));
      }
      setUser(currentUser);
    });
    return () => unsub();
  }, []);

  const updateState = useCallback(
    (updater: (prev: InterviewProgressState) => InterviewProgressState) => {
      const uid = guardRef.current.currentUserId;
      const gen = guardRef.current.currentGeneration;
      const current = readScopedInterviewProgress(uid);
      const next: InterviewProgressState = {
        ...updater(current),
        updatedAt: new Date().toISOString(),
      };
      writeScopedInterviewProgress(uid, next);
      if (guardRef.current.isCurrent(gen, uid)) {
        setProgress(next);
      }
    },
    []
  );

  const toggleQuestionReviewed = useCallback(
    (questionId: string) => {
      updateState((prev) => {
        const exists = prev.reviewedQuestionIds.includes(questionId);
        return {
          ...prev,
          reviewedQuestionIds: exists
            ? prev.reviewedQuestionIds.filter((id) => id !== questionId)
            : [...prev.reviewedQuestionIds, questionId],
        };
      });
    },
    [updateState]
  );

  const markQuestionsReviewed = useCallback(
    (questionIds: string[]) => {
      if (questionIds.length === 0) return;
      updateState((prev) => {
        const merged = Array.from(
          new Set([...prev.reviewedQuestionIds, ...questionIds])
        );
        return { ...prev, reviewedQuestionIds: merged };
      });
    },
    [updateState]
  );

  const toggleTrackCompleted = useCallback(
    (trackId: string) => {
      updateState((prev) => {
        const exists = prev.completedTracks.includes(trackId);
        return {
          ...prev,
          completedTracks: exists
            ? prev.completedTracks.filter((id) => id !== trackId)
            : [...prev.completedTracks, trackId],
        };
      });
    },
    [updateState]
  );

  const setLastVisitedTrack = useCallback(
    (trackId: string) => {
      updateState((prev) => ({
        ...prev,
        lastVisitedTrack: trackId,
      }));
    },
    [updateState]
  );

  const incrementMockCompleted = useCallback(
    (reviewedIds: string[]) => {
      updateState((prev) => ({
        ...prev,
        mockInterviewsCompleted: prev.mockInterviewsCompleted + 1,
        reviewedQuestionIds: Array.from(
          new Set([...prev.reviewedQuestionIds, ...reviewedIds])
        ),
      }));
    },
    [updateState]
  );

  return {
    progress,
    user,
    toggleQuestionReviewed,
    markQuestionsReviewed,
    toggleTrackCompleted,
    setLastVisitedTrack,
    incrementMockCompleted,
  };
}
