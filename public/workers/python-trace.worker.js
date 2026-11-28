/* eslint-disable no-restricted-globals */
// Dedicated Web Worker for AlgoUZ Code Execution Visualizer.
// Runs CPython (Pyodide) off the main thread and streams TraceStep batches.

const PYODIDE_VERSION = "0.26.4";
const PYODIDE_INDEX_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

// Capture the native Worker postMessage BEFORE any defense-in-depth shadowing.
const postToMain = self.postMessage.bind(self);

let pyodide = null;
let initPromise = null;
let tracerInitialized = false;

function lockGlobal(name, replacement) {
  try {
    Object.defineProperty(globalThis, name, {
      value: replacement,
      writable: false,
      configurable: false,
    });
  } catch {
    try {
      globalThis[name] = replacement;
    } catch {
      // Ignore non-configurable globals in specific browsers
    }
  }
}

/**
 * Defense-in-depth hardening inside the Worker after Pyodide WASM finishes loading.
 * Note: This is NOT a formal cryptographic security sandbox, but prevents accidental
 * or casual user-code access to same-origin APIs, storage, or Worker postMessage.
 */
function hardenWorkerGlobals() {
  const blocked = (apiName) => () => {
    throw new Error(`SecurityError: ${apiName} is disabled in trace worker`);
  };

  lockGlobal("fetch", blocked("fetch"));
  lockGlobal("XMLHttpRequest", blocked("XMLHttpRequest"));
  lockGlobal("WebSocket", blocked("WebSocket"));
  lockGlobal("EventSource", blocked("EventSource"));
  lockGlobal("importScripts", blocked("importScripts"));
  lockGlobal("postMessage", blocked("postMessage"));
  lockGlobal("indexedDB", undefined);
  lockGlobal("caches", undefined);
}

const PYTHON_TRACER_SETUP = `
import sys
import io
import json
import builtins
import __algouz_bridge

_emit_batch_js = __algouz_bridge.emitBatch
_emit_done_js = __algouz_bridge.emitDone

USER_FILENAME = "<user_code>"
MAX_STEPS = 1000
BATCH_SIZE = 25
MAX_RECURSION_DEPTH = 64
MAX_STDOUT_CHARS = 10000
MAX_COLLECTION_ITEMS = 50
MAX_REPR_CHARS = 120
MAX_HEAP_OBJECTS = 200

ALLOWED_STDLIB = frozenset({
    "math", "random", "collections", "itertools", "functools",
    "heapq", "bisect", "string", "re", "typing", "dataclasses",
    "enum", "copy", "statistics", "decimal", "fractions", "json",
    "abc", "operator", "numbers",
})

BLOCKED_MODULES = (
    "js", "pyodide", "pyodide_js", "urllib", "http", "socket",
    "micropip", "ssl", "ctypes", "subprocess", "multiprocessing",
    "os", "pathlib", "shutil", "importlib", "__algouz_bridge",
)

class _RestrictedImportFinder:
    def find_spec(self, fullname, path=None, target=None):
        root = fullname.split(".")[0]
        if root not in ALLOWED_STDLIB:
            raise ImportError(
                f"Module '{fullname}' is restricted in the Code Execution Visualizer."
            )
        return None

def _install_restrictions():
    for mod_name in list(sys.modules.keys()):
        root = mod_name.split(".")[0]
        if root in BLOCKED_MODULES:
            sys.modules.pop(mod_name, None)
    sys.meta_path[:] = [
        f for f in sys.meta_path if not isinstance(f, _RestrictedImportFinder)
    ]
    sys.meta_path.insert(0, _RestrictedImportFinder())

def _disabled_open(*args, **kwargs):
    raise PermissionError("File I/O (open) is disabled in the trace sandbox.")

def _disabled_input(*args, **kwargs):
    raise RuntimeError("Interactive input() is not supported in the trace sandbox.")

def _make_safe_builtins():
    safe = {}
    for name in dir(builtins):
        if name in ("open", "input", "breakpoint", "exit", "quit"):
            continue
        safe[name] = getattr(builtins, name)
    safe["open"] = _disabled_open
    safe["input"] = _disabled_input
    return safe

SAFE_BUILTINS = _make_safe_builtins()

class _TraceLimitError(Exception):
    pass

class _CappedStringIO(io.StringIO):
    def __init__(self):
        super().__init__()
        self._truncated = False
        self._length = 0

    def write(self, s):
        if self._truncated:
            return 0
        remaining = MAX_STDOUT_CHARS - self._length
        if remaining <= 0:
            super().write("\\n[output truncated]")
            self._truncated = True
            return 0
        if len(s) > remaining:
            super().write(s[:remaining])
            super().write("\\n[output truncated]")
            self._length = MAX_STDOUT_CHARS
            self._truncated = True
            return remaining
        self._length += len(s)
        return super().write(s)

def _safe_repr(val):
    try:
        text = repr(val)
    except Exception:
        text = f"<{type(val).__name__}>"
    if len(text) > MAX_REPR_CHARS:
        return text[: MAX_REPR_CHARS - 3] + "..."
    return text

def _is_heap_container(val):
    return isinstance(val, (list, dict, set, tuple)) or (
        hasattr(val, "__dict__") and not callable(val) and not isinstance(val, type)
    )

def _serialize_value(val, heap, seen_ids, depth=0):
    type_name = type(val).__name__
    if not _is_heap_container(val):
        return {"value": _safe_repr(val), "type": type_name}

    ref_id = str(id(val))
    if ref_id in heap or ref_id in seen_ids or len(heap) >= MAX_HEAP_OBJECTS or depth > 3:
        return {"value": _safe_repr(val), "type": type_name, "refId": ref_id}

    seen_ids.add(ref_id)
    entries = []
    truncated = False

    if isinstance(val, (list, tuple, set)):
        items = list(val)
        if len(items) > MAX_COLLECTION_ITEMS:
            items = items[:MAX_COLLECTION_ITEMS]
            truncated = True
        for idx, item in enumerate(items):
            sub = _serialize_value(item, heap, seen_ids, depth + 1)
            entry = {"value": sub["value"], "type": sub["type"]}
            if isinstance(val, (list, tuple)):
                entry["key"] = str(idx)
            if "refId" in sub:
                entry["refId"] = sub["refId"]
            entries.append(entry)
    elif isinstance(val, dict):
        items = list(val.items())
        if len(items) > MAX_COLLECTION_ITEMS:
            items = items[:MAX_COLLECTION_ITEMS]
            truncated = True
        for k, v in items:
            sub = _serialize_value(v, heap, seen_ids, depth + 1)
            entry = {"key": _safe_repr(k), "value": sub["value"], "type": sub["type"]}
            if "refId" in sub:
                entry["refId"] = sub["refId"]
            entries.append(entry)
    elif hasattr(val, "__dict__"):
        attrs = [(k, v) for k, v in val.__dict__.items() if not str(k).startswith("__")]
        if len(attrs) > MAX_COLLECTION_ITEMS:
            attrs = attrs[:MAX_COLLECTION_ITEMS]
            truncated = True
        for k, v in attrs:
            sub = _serialize_value(v, heap, seen_ids, depth + 1)
            entry = {"key": str(k), "value": sub["value"], "type": sub["type"]}
            if "refId" in sub:
                entry["refId"] = sub["refId"]
            entries.append(entry)

    heap[ref_id] = {
        "id": ref_id,
        "type": type_name,
        "repr": _safe_repr(val),
        "truncated": truncated,
        "entries": entries,
    }
    return {"value": _safe_repr(val), "type": type_name, "refId": ref_id}

_SKIP_LOCALS = frozenset({
    "__builtins__", "__name__", "__doc__", "__package__",
    "__loader__", "__spec__", "__annotations__", "__cached__",
})

def _snapshot_frame(frame, heap, seen_ids):
    locals_list = []
    for name, val in list(frame.f_locals.items()):
        if name in _SKIP_LOCALS:
            continue
        if callable(val) and getattr(val, "__module__", None) == "__main__":
            continue
        ser = _serialize_value(val, heap, seen_ids)
        var_obj = {"name": str(name), "value": ser["value"], "type": ser["type"]}
        if "refId" in ser:
            var_obj["refId"] = ser["refId"]
        locals_list.append(var_obj)
    return {
        "frameId": str(id(frame)),
        "funcName": frame.f_code.co_name,
        "line": frame.f_lineno,
        "locals": locals_list,
    }

def _run_user_trace(run_id, code_str):
    try:
        compiled = compile(code_str, USER_FILENAME, "exec")
    except SyntaxError as exc:
        err = {
            "type": "SyntaxError",
            "message": exc.msg or str(exc),
            "line": exc.lineno or 1,
            "offset": exc.offset or 0,
        }
        _emit_done_js(run_id, "syntax_error", json.dumps(err))
        return

    stdout_buf = _CappedStringIO()
    old_stdout = sys.stdout
    old_reclimit = sys.getrecursionlimit()

    step_index = 0
    batch_seq = 0
    batch_buf = []
    last_error = None
    hit_limit = False

    def flush_batch():
        nonlocal batch_seq, batch_buf
        if batch_buf:
            _emit_batch_js(run_id, batch_seq, json.dumps(batch_buf))
            batch_seq += 1
            batch_buf = []

    def trace_fn(frame, event, arg):
        nonlocal step_index, last_error, hit_limit
        if frame.f_code.co_filename != USER_FILENAME:
            return None

        if event not in ("call", "line", "return", "exception"):
            return trace_fn

        if step_index >= MAX_STEPS:
            hit_limit = True
            raise _TraceLimitError("MAX_STEPS")

        # Walk complete active user call stack
        frames_raw = []
        curr = frame
        while curr is not None:
            if curr.f_code.co_filename == USER_FILENAME:
                frames_raw.append(curr)
            curr = curr.f_back
        frames_raw.reverse()

        if len(frames_raw) > MAX_RECURSION_DEPTH:
            raise RecursionError(f"Maximum recursion depth exceeded ({MAX_RECURSION_DEPTH})")

        heap = {}
        seen_ids = set()
        call_stack = [_snapshot_frame(f, heap, seen_ids) for f in frames_raw]

        step_error = None
        if event == "return" and call_stack:
            ret_ser = _serialize_value(arg, heap, seen_ids)
            ret_obj = {"value": ret_ser["value"], "type": ret_ser["type"]}
            if "refId" in ret_ser:
                ret_obj["refId"] = ret_ser["refId"]
            call_stack[-1]["returnValue"] = ret_obj
        elif event == "exception":
            exc_type, exc_val, _tb = arg
            step_error = {
                "type": exc_type.__name__,
                "message": str(exc_val),
                "line": frame.f_lineno,
            }
            last_error = step_error
            if call_stack:
                call_stack[-1]["isUnwinding"] = True

        step = {
            "stepIndex": step_index,
            "event": event,
            "line": frame.f_lineno,
            "callStack": call_stack,
            "heap": heap,
            "stdout": stdout_buf.getvalue(),
        }
        if step_error is not None:
            step["error"] = step_error

        batch_buf.append(step)
        step_index += 1

        if len(batch_buf) >= BATCH_SIZE or event in ("return", "exception"):
            flush_batch()

        return trace_fn

    user_globals = {
        "__name__": "__main__",
        "__builtins__": SAFE_BUILTINS,
    }

    status = "completed"
    final_error = None

    try:
        sys.stdout = stdout_buf
        sys.setrecursionlimit(MAX_RECURSION_DEPTH + 12)
        sys.settrace(trace_fn)
        exec(compiled, user_globals, user_globals)
    except _TraceLimitError:
        status = "truncated"
    except BaseException as exc:
        status = "runtime_error"
        final_error = last_error or {
            "type": type(exc).__name__,
            "message": str(exc),
        }
    finally:
        sys.settrace(None)
        sys.stdout = old_stdout
        sys.setrecursionlimit(old_reclimit)
        flush_batch()

    _emit_done_js(
        run_id,
        status,
        json.dumps(final_error) if final_error is not None else "",
    )

_install_restrictions()
`;

async function initializeRuntime() {
  if (pyodide && tracerInitialized) return;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    try {
      importScripts(`${PYODIDE_INDEX_URL}pyodide.js`);
      pyodide = await loadPyodide({ indexURL: PYODIDE_INDEX_URL });

      // Private bridge for the trusted Python tracer only
      pyodide.registerJsModule("__algouz_bridge", {
        emitBatch: (runId, batchSeq, stepsJson) => {
          postToMain({
            type: "TRACE_BATCH",
            runId,
            batchSeq,
            steps: JSON.parse(stepsJson),
          });
        },
        emitDone: (runId, status, errorJson) => {
          postToMain({
            type: "TRACE_DONE",
            runId,
            status,
            error: errorJson ? JSON.parse(errorJson) : undefined,
          });
        },
      });

      // Install tracer and restrictions inside Python, then harden Worker JS globals
      pyodide.runPython(PYTHON_TRACER_SETUP);
      hardenWorkerGlobals();
      tracerInitialized = true;
      postToMain({ type: "READY" });
    } catch (err) {
      initPromise = null;
      postToMain({
        type: "INIT_ERROR",
        message: err instanceof Error ? err.message : String(err),
      });
    }
  })();

  return initPromise;
}

self.onmessage = async (event) => {
  const msg = event.data;
  if (!msg || typeof msg !== "object") return;

  if (msg.type === "INIT") {
    await initializeRuntime();
    return;
  }

  if (msg.type === "RUN_TRACE") {
    const { runId, code } = msg;
    if (!pyodide || !tracerInitialized) {
      await initializeRuntime();
    }
    if (!pyodide || !tracerInitialized) {
      postToMain({
        type: "TRACE_DONE",
        runId,
        status: "runtime_error",
        error: {
          type: "RuntimeInitError",
          message: "Python runtime failed to initialize.",
        },
      });
      return;
    }

    try {
      const runTracePy = pyodide.globals.get("_run_user_trace");
      runTracePy(runId, code);
      runTracePy.destroy();
    } catch (err) {
      postToMain({
        type: "TRACE_DONE",
        runId,
        status: "runtime_error",
        error: {
          type: "WorkerError",
          message: err instanceof Error ? err.message : String(err),
        },
      });
    }
  }
};
