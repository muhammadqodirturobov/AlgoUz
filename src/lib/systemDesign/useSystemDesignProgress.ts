"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { subscribeToAuth } from "@/lib/supabaseClient";
import {
  EMPTY_SYSTEM_DESIGN_PROGRESS,
  readScopedSystemDesignProgress,
  SyncGenerationGuard,
  writeScopedSystemDesignProgress,
  type SystemDesignProgressState,
} from "@/lib/storageIsolation";

export function useSystemDesignProgress() {
  const [progress, setProgress] = useState<SystemDesignProgressState>(
    EMPTY_SYSTEM_DESIGN_PROGRESS
  );
  const [user, setUser] = useState<User | null>(null);
  const guardRef = useRef<SyncGenerationGuard>(new SyncGenerationGuard());

  useEffect(() => {
    setProgress(readScopedSystemDesignProgress(null));
  }, []);

  useEffect(() => {
    const unsub = subscribeToAuth((currentUser) => {
      const nextUid = currentUser?.id ?? null;
      if (guardRef.current.currentUserId !== nextUid) {
        guardRef.current.switchUser(nextUid);
        setProgress(readScopedSystemDesignProgress(nextUid));
      }
      setUser(currentUser);
    });
    return () => unsub();
  }, []);

  const updateState = useCallback(
    (updater: (prev: SystemDesignProgressState) => SystemDesignProgressState) => {
      const uid = guardRef.current.currentUserId;
      const gen = guardRef.current.currentGeneration;
      const current = readScopedSystemDesignProgress(uid);
      const next = {
        ...updater(current),
        updatedAt: new Date().toISOString(),
      };
      writeScopedSystemDesignProgress(uid, next);
      if (guardRef.current.isCurrent(gen, uid)) {
        setProgress(next);
      }
    },
    []
  );

  const toggleLessonCompleted = useCallback(
    (lessonId: string) => {
      updateState((prev) => {
        const exists = prev.completedLessons.includes(lessonId);
        return {
          ...prev,
          completedLessons: exists
            ? prev.completedLessons.filter((id) => id !== lessonId)
            : [...prev.completedLessons, lessonId],
        };
      });
    },
    [updateState]
  );

  const toggleCaseStudyCompleted = useCallback(
    (caseStudyId: string) => {
      updateState((prev) => {
        const exists = prev.completedCaseStudies.includes(caseStudyId);
        return {
          ...prev,
          completedCaseStudies: exists
            ? prev.completedCaseStudies.filter((id) => id !== caseStudyId)
            : [...prev.completedCaseStudies, caseStudyId],
        };
      });
    },
    [updateState]
  );

  const markVisited = useCallback(
    (topicId: string) => {
      updateState((prev) => ({
        ...prev,
        lastVisitedId: topicId,
      }));
    },
    [updateState]
  );

  return {
    progress,
    user,
    toggleLessonCompleted,
    toggleCaseStudyCompleted,
    markVisited,
  };
}
