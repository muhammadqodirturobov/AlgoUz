/* eslint-disable no-restricted-globals */
// Dedicated Web Worker for AlgoUZ Practice Online Judge (client-side Pyodide).

const PYODIDE_VERSION = "0.26.4";
const PYODIDE_INDEX_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

const postToMain = self.postMessage.bind(self);

let pyodide = null;
let initPromise = null;
let judgeInitialized = false;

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
      // Ignore
    }
  }
}

function hardenWorkerGlobals() {
  const blocked = (apiName) => () => {
    throw new Error(`SecurityError: ${apiName} is disabled in judge worker`);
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

const PYTHON_JUDGE_SETUP = `
import sys
import io
import json
import math
import time
import builtins

USER_FILENAME = "<user_solution>"
MAX_STDOUT_CHARS = 8000
MAX_REPR_CHARS = 500

ALLOWED_STDLIB = frozenset({
    "math", "random", "collections", "itertools", "functools",
    "heapq", "bisect", "string", "re", "typing", "dataclasses",
    "enum", "copy", "statistics", "decimal", "fractions", "json",
    "abc", "operator", "numbers",
})

BLOCKED_MODULES = (
    "js", "pyodide", "pyodide_js", "urllib", "http", "socket",
    "micropip", "ssl", "ctypes", "subprocess", "multiprocessing",
    "os", "pathlib", "shutil", "importlib",
)

class _RestrictedImportFinder:
    def find_spec(self, fullname, path=None, target=None):
        root = fullname.split(".")[0]
        if root not in ALLOWED_STDLIB:
            raise ImportError(f"Module '{fullname}' is restricted.")
        return None

def _install_restrictions():
    for mod_name in list(sys.modules.keys()):
        if mod_name.split(".")[0] in BLOCKED_MODULES:
            sys.modules.pop(mod_name, None)
    sys.meta_path[:] = [
        f for f in sys.meta_path if not isinstance(f, _RestrictedImportFinder)
    ]
    sys.meta_path.insert(0, _RestrictedImportFinder())

def _disabled_open(*args, **kwargs):
    raise PermissionError("File I/O (open) is disabled.")

def _disabled_input(*args, **kwargs):
    raise RuntimeError("Interactive input() is disabled.")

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

def _values_equal(actual, expected):
    if isinstance(actual, bool) or isinstance(expected, bool):
        return isinstance(actual, bool) and isinstance(expected, bool) and actual == expected
    if isinstance(actual, list) and isinstance(expected, list):
        return len(actual) == len(expected) and all(_values_equal(a, b) for a, b in zip(actual, expected))
    if isinstance(actual, dict) and isinstance(expected, dict):
        return actual.keys() == expected.keys() and all(_values_equal(actual[k], expected[k]) for k in actual)
    if isinstance(actual, float) or isinstance(expected, float):
        if not isinstance(actual, (int, float)) or not isinstance(expected, (int, float)):
            return False
        if math.isnan(actual) or math.isnan(expected):
            return False
        return actual == expected
    if type(actual) is not type(expected):
        return False
    return actual == expected

def _safe_repr(value):
    try:
        text = repr(value)
    except BaseException as exc:
        text = f"<unprintable {type(value).__name__}: {exc}>"
    if len(text) > MAX_REPR_CHARS:
        return text[:MAX_REPR_CHARS] + "... [truncated]"
    return text

def _run_judge(code_str, function_name, cases_json):
    _install_restrictions()

    if not isinstance(code_str, str) or not code_str.strip():
        return json.dumps({
            "verdict": "runtime_error",
            "errorMessage": "Submission is empty.",
            "results": [],
        })

    try:
        cases = json.loads(cases_json)
    except BaseException as exc:
        return json.dumps({
            "verdict": "runtime_error",
            "errorMessage": f"Malformed test cases payload: {exc}",
            "results": [],
        })

    if not isinstance(cases, list) or len(cases) == 0:
        return json.dumps({
            "verdict": "runtime_error",
            "errorMessage": "No test cases provided.",
            "results": [],
        })

    try:
        compiled = compile(code_str, USER_FILENAME, "exec")
    except SyntaxError as exc:
        return json.dumps({
            "verdict": "syntax_error",
            "errorMessage": f"SyntaxError (line {exc.lineno or 1}): {exc.msg or str(exc)}",
            "results": [],
        })

    user_globals = {
        "__name__": "__main__",
        "__builtins__": dict(SAFE_BUILTINS),
    }

    old_stdout = sys.stdout
    old_stderr = sys.stderr
    try:
        sys.stdout = io.StringIO()
        sys.stderr = io.StringIO()
        exec(compiled, user_globals, user_globals)
    except BaseException as exc:
        return json.dumps({
            "verdict": "runtime_error",
            "errorMessage": f"{type(exc).__name__}: {str(exc)}",
            "results": [],
        })
    finally:
        sys.stdout = old_stdout
        sys.stderr = old_stderr

    fn = user_globals.get(function_name)
    if not callable(fn):
        return json.dumps({
            "verdict": "runtime_error",
            "errorMessage": f"Function '{function_name}' is not defined.",
            "results": [],
        })

    results = []
    all_passed = True
    had_runtime_error = False

    for c in cases:
        args = json.loads(c["argsJson"])
        expected = json.loads(c["expectedJson"])
        buf = io.StringIO()
        err_buf = io.StringIO()
        t0 = time.perf_counter()
        passed = False
        actual_repr = None
        err_msg = None

        try:
            sys.stdout = buf
            sys.stderr = err_buf
            actual = fn(*args)
            passed = _values_equal(actual, expected)
            actual_repr = _safe_repr(actual)
        except BaseException as exc:
            had_runtime_error = True
            err_msg = f"{type(exc).__name__}: {str(exc)}"
        finally:
            sys.stdout = old_stdout
            sys.stderr = old_stderr

        elapsed_ms = round((time.perf_counter() - t0) * 1000, 2)
        if not passed:
            all_passed = False

        out_str = buf.getvalue()
        if len(out_str) > MAX_STDOUT_CHARS:
            out_str = out_str[:MAX_STDOUT_CHARS] + "\\n[output truncated]"

        results.append({
            "id": c["id"],
            "isHidden": bool(c.get("isHidden", False)),
            "passed": bool(passed),
            "displayInput": c["displayInput"],
            "displayExpected": c["displayExpected"],
            "actual": actual_repr,
            "stdout": out_str,
            "error": err_msg,
            "durationMs": elapsed_ms,
        })

    verdict = "accepted" if all_passed else ("runtime_error" if had_runtime_error else "wrong_answer")
    return json.dumps({
        "verdict": verdict,
        "results": results,
    })

_install_restrictions()
`;

async function initializeRuntime() {
  if (pyodide && judgeInitialized) return;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    try {
      importScripts(`${PYODIDE_INDEX_URL}pyodide.js`);
      pyodide = await loadPyodide({ indexURL: PYODIDE_INDEX_URL });
      pyodide.runPython(PYTHON_JUDGE_SETUP);
      hardenWorkerGlobals();
      judgeInitialized = true;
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

  if (msg.type === "RUN_JUDGE") {
    const { runId, code, functionName, cases } = msg;
    if (!pyodide || !judgeInitialized) {
      await initializeRuntime();
    }
    if (!pyodide || !judgeInitialized) {
      postToMain({
        type: "JUDGE_RESULT",
        runId,
        verdict: "runtime_error",
        errorMessage: "Python runtime failed to initialize.",
        results: [],
      });
      return;
    }

    try {
      const runJudgePy = pyodide.globals.get("_run_judge");
      const rawJson = runJudgePy(code, functionName, JSON.stringify(cases));
      runJudgePy.destroy();
      const parsed = JSON.parse(rawJson);
      postToMain({
        type: "JUDGE_RESULT",
        runId,
        verdict: parsed.verdict,
        errorMessage: parsed.errorMessage,
        results: parsed.results || [],
      });
    } catch (err) {
      postToMain({
        type: "JUDGE_RESULT",
        runId,
        verdict: "runtime_error",
        errorMessage: err instanceof Error ? err.message : String(err),
        results: [],
      });
    }
  }
};
