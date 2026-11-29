"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  JUDGE_EXEC_TIMEOUT_MS,
  JUDGE_INIT_TIMEOUT_MS,
  type JudgeCaseResult,
  type JudgeRunResult,
  type JudgeVerdict,
  type JudgeWorkerState,
  type ProblemTestCase,
} from "@/lib/practice/types";

const WORKER_PATH = "/workers/python-judge.worker.js";

interface QueuedJudgeRun {
  runId: number;
  mode: "sample" | "submit";
  code: string;
  functionName: string;
  cases: (ProblemTestCase & { isHidden: boolean })[];
  onFinish?: (result: JudgeRunResult) => void;
}

export function usePythonJudge() {
  const [workerState, setWorkerState] =
    useState<JudgeWorkerState>("uninitialized");
  const [initError, setInitError] = useState<string | null>(null);
  const [runResult, setRunResult] = useState<JudgeRunResult | null>(null);

  const workerRef = useRef<Worker | null>(null);
  const workerStateRef = useRef<JudgeWorkerState>("uninitialized");
  const activeRunIdRef = useRef<number>(0);
  const activeModeRef = useRef<"sample" | "submit">("sample");
  const onFinishRef = useRef<((result: JudgeRunResult) => void) | undefined>(
    undefined
  );
  const initTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const execTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingRunRef = useRef<QueuedJudgeRun | null>(null);

  const updateState = useCallback((next: JudgeWorkerState) => {
    workerStateRef.current = next;
    setWorkerState(next);
  }, []);

  const clearTimers = useCallback(() => {
    if (initTimerRef.current !== null) {
      clearTimeout(initTimerRef.current);
      initTimerRef.current = null;
    }
    if (execTimerRef.current !== null) {
      clearTimeout(execTimerRef.current);
      execTimerRef.current = null;
    }
  }, []);

  const terminateWorker = useCallback(() => {
    clearTimers();
    if (workerRef.current) {
      workerRef.current.terminate();
      workerRef.current = null;
    }
  }, [clearTimers]);

  const dispatchRun = useCallback(
    (worker: Worker, job: QueuedJudgeRun) => {
      if (execTimerRef.current !== null) clearTimeout(execTimerRef.current);
      activeModeRef.current = job.mode;
      onFinishRef.current = job.onFinish;
      updateState("running");

      execTimerRef.current = setTimeout(() => {
        if (activeRunIdRef.current !== job.runId) return;
        terminateWorker();
        updateState("terminated");
        const timeoutRes: JudgeRunResult = {
          runId: job.runId,
          mode: job.mode,
          verdict: "timeout",
          passedCount: 0,
          totalCount: job.cases.length,
          results: [],
          errorMessage: `Time Limit Exceeded (${JUDGE_EXEC_TIMEOUT_MS / 1000}s).`,
        };
        setRunResult(timeoutRes);
        onFinishRef.current?.(timeoutRes);
      }, JUDGE_EXEC_TIMEOUT_MS);

      worker.postMessage({
        type: "RUN_JUDGE",
        runId: job.runId,
        code: job.code,
        functionName: job.functionName,
        cases: job.cases,
      });
    },
    [terminateWorker, updateState]
  );

  const spawnAndInitWorker = useCallback(() => {
    terminateWorker();
    setInitError(null);
    updateState("initializing");

    const worker = new Worker(WORKER_PATH);
    workerRef.current = worker;

    initTimerRef.current = setTimeout(() => {
      if (workerRef.current !== worker) return;
      terminateWorker();
      updateState("error");
      setInitError("Python judge runtime initialization timed out.");
      pendingRunRef.current = null;
    }, JUDGE_INIT_TIMEOUT_MS);

    worker.onmessage = (
      event: MessageEvent<
        | { type: "READY" }
        | { type: "INIT_ERROR"; message: string }
        | {
            type: "JUDGE_RESULT";
            runId: number;
            verdict: JudgeVerdict;
            errorMessage?: string;
            results: JudgeCaseResult[];
          }
      >
    ) => {
      const msg = event.data;
      if (!msg) return;

      if (msg.type === "READY") {
        if (initTimerRef.current !== null) {
          clearTimeout(initTimerRef.current);
          initTimerRef.current = null;
        }
        updateState("ready");
        const queued = pendingRunRef.current;
        pendingRunRef.current = null;
        if (queued && queued.runId === activeRunIdRef.current) {
          dispatchRun(worker, queued);
        }
        return;
      }

      if (msg.type === "INIT_ERROR") {
        clearTimers();
        pendingRunRef.current = null;
        updateState("error");
        setInitError(msg.message);
        return;
      }

      if (msg.type === "JUDGE_RESULT") {
        if (msg.runId !== activeRunIdRef.current) return;
        if (execTimerRef.current !== null) {
          clearTimeout(execTimerRef.current);
          execTimerRef.current = null;
        }
        updateState("ready");
        const passedCount = msg.results.filter((r) => r.passed).length;
        const resultObj: JudgeRunResult = {
          runId: msg.runId,
          mode: activeModeRef.current,
          verdict: msg.verdict,
          passedCount,
          totalCount: msg.results.length,
          results: msg.results,
          errorMessage: msg.errorMessage,
        };
        setRunResult(resultObj);
        onFinishRef.current?.(resultObj);
      }
    };

    worker.onerror = (err) => {
      clearTimers();
      pendingRunRef.current = null;
      updateState("error");
      setInitError(err.message || "Judge worker error.");
    };

    worker.postMessage({ type: "INIT" });
    return worker;
  }, [clearTimers, dispatchRun, terminateWorker, updateState]);

  const executeJudge = useCallback(
    (params: {
      mode: "sample" | "submit";
      code: string;
      functionName: string;
      sampleCases: ProblemTestCase[];
      hiddenCases?: ProblemTestCase[];
      onFinish?: (result: JudgeRunResult) => void;
    }) => {
      const nextRunId = activeRunIdRef.current + 1;
      activeRunIdRef.current = nextRunId;

      const cases: (ProblemTestCase & { isHidden: boolean })[] = [
        ...params.sampleCases.map((c) => ({ ...c, isHidden: false })),
        ...(params.mode === "submit" && params.hiddenCases
          ? params.hiddenCases.map((c) => ({ ...c, isHidden: true }))
          : []),
      ];

      const job: QueuedJudgeRun = {
        runId: nextRunId,
        mode: params.mode,
        code: params.code,
        functionName: params.functionName,
        cases,
        onFinish: params.onFinish,
      };

      const st = workerStateRef.current;
      if (
        !workerRef.current ||
        st === "terminated" ||
        st === "error" ||
        st === "uninitialized" ||
        st === "running"
      ) {
        pendingRunRef.current = job;
        spawnAndInitWorker();
        return;
      }

      if (st === "initializing") {
        pendingRunRef.current = job;
        return;
      }

      dispatchRun(workerRef.current, job);
    },
    [dispatchRun, spawnAndInitWorker]
  );

  useEffect(() => {
    return () => {
      terminateWorker();
    };
  }, [terminateWorker]);

  return {
    workerState,
    initError,
    runResult,
    executeJudge,
    clearResult: () => setRunResult(null),
  };
}
