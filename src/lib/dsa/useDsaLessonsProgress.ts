"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { subscribeToAuth } from "@/lib/supabaseClient";
import {
  EMPTY_DSA_LESSONS_PROGRESS,
  readScopedDsaLessonsProgress,
  writeScopedDsaLessonsProgress,
  type DsaLessonsProgressState,
} from "@/lib/storageIsolation";

export function useDsaLessonsProgress() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [progress, setProgress] = useState<DsaLessonsProgressState>(
    EMPTY_DSA_LESSONS_PROGRESS
  );
  const userIdRef = useRef<string | null>(null);
  const isLoadedRef = useRef(false);

  useEffect(() => {
    const unsubscribe = subscribeToAuth((currentUser) => {
      const uid = currentUser?.id ?? null;
      userIdRef.current = uid;
      isLoadedRef.current = true;
      setUser(currentUser);
      setProgress(readScopedDsaLessonsProgress(uid));
      setIsLoaded(true);
    });
    return () => unsubscribe();
  }, []);

  const persist = useCallback(
    (updater: (prev: DsaLessonsProgressState) => DsaLessonsProgressState) => {
      if (!isLoadedRef.current) return;
      const base = readScopedDsaLessonsProgress(userIdRef.current);
      const next = updater(base);
      writeScopedDsaLessonsProgress(userIdRef.current, next);
      setProgress(next);
    },
    []
  );

  const toggleLessonCompleted = useCallback(
    (slug: string) => {
      persist((prev) => {
        const exists = prev.completedSlugs.includes(slug);
        return {
          ...prev,
          lastLessonSlug: slug,
          completedSlugs: exists
            ? prev.completedSlugs.filter((s) => s !== slug)
            : [...prev.completedSlugs, slug],
        };
      });
    },
    [persist]
  );

  const markLessonVisited = useCallback(
    (slug: string) => {
      persist((prev) => ({
        ...prev,
        lastLessonSlug: slug,
      }));
    },
    [persist]
  );

  return {
    user,
    isLoaded,
    progress,
    toggleLessonCompleted,
    markLessonVisited,
  };
}
