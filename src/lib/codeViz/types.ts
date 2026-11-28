export const INIT_TIMEOUT_MS = 30_000;
export const EXEC_TIMEOUT_MS = 5_000;
export const MAX_STEPS = 1_000;
export const BATCH_SIZE = 25;
export const MAX_RECURSION_DEPTH = 64;
export const MAX_STDOUT_CHARS = 10_000;

export type TraceEvent = "call" | "line" | "return" | "exception";

export type TraceStatus =
  | "idle"
  | "completed"
  | "truncated"
  | "runtime_error"
  | "syntax_error"
  | "timeout";

export type WorkerRuntimeState =
  | "uninitialized"
  | "initializing"
  | "ready"
  | "tracing"
  | "terminated"
  | "error";

export interface TraceError {
  type: string;
  message: string;
  line?: number;
  offset?: number;
}

export interface TraceVariable {
  name: string;
  value: string;
  type: string;
  refId?: string;
}

export interface HeapEntry {
  key?: string;
  value: string;
  type: string;
  refId?: string;
}

export interface HeapObject {
  id: string;
  type: string;
  repr: string;
  truncated?: boolean;
  entries?: HeapEntry[];
}

export interface StackFrameSnapshot {
  frameId: string;
  funcName: string;
  line: number;
  locals: TraceVariable[];
  returnValue?: {
    value: string;
    type: string;
    refId?: string;
  };
  isUnwinding?: boolean;
}

export interface TraceStep {
  stepIndex: number;
  event: TraceEvent;
  line: number;
  callStack: StackFrameSnapshot[];
  heap: Record<string, HeapObject>;
  stdout: string;
  error?: TraceError;
}

export interface TraceResult {
  runId: number;
  status: TraceStatus;
  steps: TraceStep[];
  error?: TraceError;
}

// ── Worker Message Protocol ─────────────────────────────────────────────────

export type WorkerInboundMessage =
  | { type: "INIT" }
  | { type: "RUN_TRACE"; runId: number; code: string };

export type WorkerOutboundMessage =
  | { type: "READY" }
  | { type: "INIT_ERROR"; message: string }
  | {
      type: "TRACE_BATCH";
      runId: number;
      batchSeq: number;
      steps: TraceStep[];
    }
  | {
      type: "TRACE_DONE";
      runId: number;
      status: Exclude<TraceStatus, "idle" | "timeout">;
      error?: TraceError;
    };
