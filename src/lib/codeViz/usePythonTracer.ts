"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  EXEC_TIMEOUT_MS,
  INIT_TIMEOUT_MS,
  type TraceResult,
  type TraceStep,
  type WorkerOutboundMessage,
  type WorkerRuntimeState,
} from "@/lib/codeViz/types";

const WORKER_PATH = "/workers/python-trace.worker.js";

export function usePythonTracer() {
  const [runtimeState, setRuntimeState] =
    useState<WorkerRuntimeState>("uninitialized");
  const [initError, setInitError] = useState<string | null>(null);
  const [traceResult, setTraceResult] = useState<TraceResult>({
    runId: 0,
    status: "idle",
    steps: [],
  });

  const workerRef = useRef<Worker | null>(null);
  const runtimeStateRef = useRef<WorkerRuntimeState>("uninitialized");
  const activeRunIdRef = useRef<number>(0);
  const expectedBatchSeqRef = useRef<number>(0);
  const accumulatedStepsRef = useRef<TraceStep[]>([]);
  const initTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const execTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingRunRef = useRef<{ runId: number; code: string } | null>(null);

  const updateRuntimeState = useCallback((next: WorkerRuntimeState) => {
    runtimeStateRef.current = next;
    setRuntimeState(next);
  }, []);

  const clearInitTimer = useCallback(() => {
    if (initTimerRef.current !== null) {
      clearTimeout(initTimerRef.current);
      initTimerRef.current = null;
    }
  }, []);

  const clearExecTimer = useCallback(() => {
    if (execTimerRef.current !== null) {
      clearTimeout(execTimerRef.current);
      execTimerRef.current = null;
    }
  }, []);

  const terminateWorker = useCallback(() => {
    clearInitTimer();
    clearExecTimer();
    if (workerRef.current) {
      workerRef.current.terminate();
      workerRef.current = null;
    }
  }, [clearExecTimer, clearInitTimer]);

  const dispatchRun = useCallback(
    (worker: Worker, runId: number, code: string) => {
      clearExecTimer();
      expectedBatchSeqRef.current = 0;
      accumulatedStepsRef.current = [];
      updateRuntimeState("tracing");
      setTraceResult({ runId, status: "idle", steps: [] });

      execTimerRef.current = setTimeout(() => {
        if (activeRunIdRef.current !== runId) return;
        // Hard-kill stalled Worker after EXEC_TIMEOUT_MS (5,000 ms) while
        // preserving all TRACE_BATCH snapshots already delivered to the main thread.
        terminateWorker();
        updateRuntimeState("terminated");
        setTraceResult({
          runId,
          status: "timeout",
          steps: [...accumulatedStepsRef.current],
          error: {
            type: "TimeoutError",
            message: `Execution timed out after ${EXEC_TIMEOUT_MS / 1000}s.`,
          },
        });
      }, EXEC_TIMEOUT_MS);

      worker.postMessage({ type: "RUN_TRACE", runId, code });
    },
    [clearExecTimer, terminateWorker, updateRuntimeState]
  );

  const spawnAndInitWorker = useCallback(() => {
    terminateWorker();
    setInitError(null);
    updateRuntimeState("initializing");

    const worker = new Worker(WORKER_PATH);
    workerRef.current = worker;

    initTimerRef.current = setTimeout(() => {
      if (workerRef.current !== worker) return;
      terminateWorker();
      updateRuntimeState("error");
      setInitError("Python runtime initialization timed out.");
      pendingRunRef.current = null;
    }, INIT_TIMEOUT_MS);

    worker.onmessage = (event: MessageEvent<WorkerOutboundMessage>) => {
      const msg = event.data;
      if (!msg) return;

      if (msg.type === "READY") {
        clearInitTimer();
        updateRuntimeState("ready");
        const queued = pendingRunRef.current;
        pendingRunRef.current = null;
        if (queued && queued.runId === activeRunIdRef.current) {
          dispatchRun(worker, queued.runId, queued.code);
        }
        return;
      }

      if (msg.type === "INIT_ERROR") {
        clearInitTimer();
        pendingRunRef.current = null;
        updateRuntimeState("error");
        setInitError(msg.message);
        return;
      }

      if (msg.runId !== activeRunIdRef.current) {
        return;
      }

      if (msg.type === "TRACE_BATCH") {
        if (msg.batchSeq === expectedBatchSeqRef.current) {
          expectedBatchSeqRef.current += 1;
          accumulatedStepsRef.current = [
            ...accumulatedStepsRef.current,
            ...msg.steps,
          ];
          setTraceResult((prev) =>
            prev.runId === msg.runId
              ? { ...prev, steps: accumulatedStepsRef.current }
              : prev
          );
        }
        return;
      }

      if (msg.type === "TRACE_DONE") {
        clearExecTimer();
        updateRuntimeState("ready");
        setTraceResult({
          runId: msg.runId,
          status: msg.status,
          steps: [...accumulatedStepsRef.current],
          error: msg.error,
        });
      }
    };

    worker.onerror = (err) => {
      clearInitTimer();
      clearExecTimer();
      pendingRunRef.current = null;
      updateRuntimeState("error");
      setInitError(err.message || "Worker error occurred.");
    };

    worker.postMessage({ type: "INIT" });
    return worker;
  }, [clearExecTimer, clearInitTimer, dispatchRun, terminateWorker, updateRuntimeState]);

  const runTrace = useCallback(
    (code: string) => {
      const nextRunId = activeRunIdRef.current + 1;
      activeRunIdRef.current = nextRunId;
      expectedBatchSeqRef.current = 0;
      accumulatedStepsRef.current = [];
      setTraceResult({ runId: nextRunId, status: "idle", steps: [] });

      const currentState = runtimeStateRef.current;
      if (
        !workerRef.current ||
        currentState === "terminated" ||
        currentState === "error" ||
        currentState === "uninitialized"
      ) {
        pendingRunRef.current = { runId: nextRunId, code };
        spawnAndInitWorker();
        return;
      }

      if (currentState === "initializing") {
        pendingRunRef.current = { runId: nextRunId, code };
        return;
      }

      if (currentState === "tracing") {
        // Supersede a currently running trace cleanly by respawning the worker
        pendingRunRef.current = { runId: nextRunId, code };
        spawnAndInitWorker();
        return;
      }

      dispatchRun(workerRef.current, nextRunId, code);
    },
    [dispatchRun, spawnAndInitWorker]
  );

  useEffect(() => {
    return () => {
      terminateWorker();
    };
  }, [terminateWorker]);

  return {
    runtimeState,
    initError,
    traceResult,
    runTrace,
    warmupRuntime: spawnAndInitWorker,
  };
}
