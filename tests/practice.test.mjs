import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { PRACTICE_PROBLEMS } from "../src/lib/practice/problems.ts";
import { PROBLEM_HINTS } from "../src/lib/practice/hints.ts";
import { PROBLEM_GUIDES, buildTwoSumTrace } from "../src/lib/practice/guides.ts";
import {
  buildBinarySearchTrace,
  buildValidBracketsTrace,
  buildReverseLinkedListTrace,
  buildMergeIntervalsTrace,
  buildClimbingStairsTrace,
} from "../src/lib/practice/traces.ts";
import {
  buildWalkthroughTrace,
  WALKTHROUGH_CODES,
} from "../src/lib/practice/walkthroughTraces.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function extractPythonJudgeSetup() {
  const workerSrc = fs.readFileSync(
    path.join(ROOT, "public/workers/python-judge.worker.js"),
    "utf8"
  );
  const match = workerSrc.match(/const PYTHON_JUDGE_SETUP = `([\s\S]*?)`;/);
  assert.ok(match, "Could not extract PYTHON_JUDGE_SETUP from python-judge.worker.js");
  // Unescape JS template literal double-backslash
  return match[1].replace(/\\\\n/g, "\\n");
}

const PYTHON_JUDGE_SETUP = extractPythonJudgeSetup();

function runPythonJudgeBatch(runs) {
  const payload = JSON.stringify(runs);
  const runnerScript = `
import json, sys
${PYTHON_JUDGE_SETUP}
runs = json.loads(sys.stdin.read())
out = []
for r in runs:
    res_json = _run_judge(r["code"], r["functionName"], json.dumps(r["cases"]))
    out.append(json.loads(res_json))
print(json.dumps(out))
`;
  const stdout = execFileSync("python", ["-c", runnerScript], {
    input: payload,
    encoding: "utf8",
    maxBuffer: 10 * 1024 * 1024,
  });
  return JSON.parse(stdout);
}

const REFERENCE_SOLUTIONS = {
  "sum-of-positives": `
def sum_positives(nums):
    return sum(x for x in nums if x > 0)
`,
  "count-vowels": `
def count_vowels(s):
    vowels = set("aeiouAEIOU")
    return sum(1 for ch in s if ch in vowels)
`,
  "reverse-words-order": `
def reverse_words(s):
    return " ".join(reversed(s.split()))
`,
  "is-palindrome-clean": `
def is_palindrome(s):
    cleaned = [ch.lower() for ch in s if ch.isalnum()]
    return cleaned == cleaned[::-1]
`,
  "first-unique-char": `
from collections import Counter
def first_unique_char(s):
    counts = Counter(s)
    for i, ch in enumerate(s):
        if counts[ch] == 1:
            return i
    return -1
`,
  "two-sum-indices": `
def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
    return []
`,
  "move-zeros-end": `
def move_zeros(nums):
    non_zero = [x for x in nums if x != 0]
    return non_zero + [0] * (len(nums) - len(non_zero))
`,
  "binary-search-index": `
def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
`,
  "climbing-stairs-ways": `
def climb_stairs(n):
    if n <= 2:
        return n
    a, b = 1, 2
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b
`,
  "valid-brackets": `
def is_valid_brackets(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack[-1] != pairs[ch]:
                return False
            stack.pop()
    return len(stack) == 0
`,
  "max-subarray-kadane": `
def max_subarray(nums):
    best = cur = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best
`,
  "longest-unique-substring": `
def longest_unique_substring(s):
    last = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1
        last[ch] = right
        best = max(best, right - left + 1)
    return best
`,
  "merge-overlapping-intervals": `
def merge_intervals(intervals):
    if not intervals:
        return []
    ordered = sorted(intervals, key=lambda iv: (iv[0], iv[1]))
    merged = [list(ordered[0])]
    for start, end in ordered[1:]:
        if start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged
`,
  "coin-change-min": `
def coin_change(coins, amount):
    dp = [amount + 1] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return dp[amount] if dp[amount] <= amount else -1
`,
  "lower-bound-insert": `
def search_insert(nums, target):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo
`,
  "subarray-sum-equals-k": `
from collections import defaultdict
def subarray_sum_k(nums, k):
    freq = defaultdict(int)
    freq[0] = 1
    prefix = 0
    total = 0
    for x in nums:
        prefix += x
        total += freq[prefix - k]
        freq[prefix] += 1
    return total
`,
  "reverse-linked-list": `
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverse_linked_list(values):
    dummy = ListNode()
    tail = dummy
    for v in values:
        tail.next = ListNode(v)
        tail = tail.next
    prev = None
    curr = dummy.next
    while curr:
        next_node = curr.next
        curr.next = prev
        prev = curr
        curr = next_node
    out = []
    while prev:
        out.append(prev.val)
        prev = prev.next
    return out
`,
};

test("Problem catalog schema, translations, and test-case JSON validity", () => {
  assert.equal(PRACTICE_PROBLEMS.length, 17);
  const seenSlugs = new Set();

  PRACTICE_PROBLEMS.forEach((p, idx) => {
    assert.equal(p.id, idx + 1, `Expected problem id ${idx + 1}`);
    assert.ok(!seenSlugs.has(p.slug), `Duplicate slug: ${p.slug}`);
    seenSlugs.add(p.slug);

    for (const lang of ["uz", "ru", "en"]) {
      assert.ok(p.title[lang]?.trim(), `Missing title.${lang} for ${p.slug}`);
      assert.ok(p.statement[lang]?.trim(), `Missing statement.${lang} for ${p.slug}`);
      assert.ok(p.constraints[lang]?.trim(), `Missing constraints.${lang} for ${p.slug}`);
    }

    assert.ok(
      p.starterCode.includes(`def ${p.functionName}(`),
      `Starter code missing def ${p.functionName}( for ${p.slug}`
    );
    assert.ok(p.sampleCases.length >= 2, `${p.slug} should have >= 2 sample cases`);
    assert.ok(p.hiddenCases.length >= 2, `${p.slug} should have >= 2 additional cases`);

    for (const tc of [...p.sampleCases, ...p.hiddenCases]) {
      const args = JSON.parse(tc.argsJson);
      assert.ok(Array.isArray(args), `${p.slug} case ${tc.id} argsJson must be a JSON array`);
      JSON.parse(tc.expectedJson);
    }
  });
});

test("Locale modules.json key parity across uz, ru, en", () => {
  const flattenKeys = (obj, prefix = "") =>
    Object.entries(obj)
      .flatMap(([k, v]) =>
        v && typeof v === "object" && !Array.isArray(v)
          ? flattenKeys(v, prefix ? `${prefix}.${k}` : k)
          : [prefix ? `${prefix}.${k}` : k]
      )
      .sort();

  const uz = flattenKeys(JSON.parse(fs.readFileSync(path.join(ROOT, "src/locales/uz/modules.json"), "utf8")));
  const ru = flattenKeys(JSON.parse(fs.readFileSync(path.join(ROOT, "src/locales/ru/modules.json"), "utf8")));
  const en = flattenKeys(JSON.parse(fs.readFileSync(path.join(ROOT, "src/locales/en/modules.json"), "utf8")));

  assert.deepEqual(uz, ru);
  assert.deepEqual(uz, en);
});

test("All 16 reference solutions pass all sample and additional cases via judge engine", () => {
  const runs = PRACTICE_PROBLEMS.map((p) => {
    const refCode = REFERENCE_SOLUTIONS[p.slug];
    assert.ok(refCode, `Missing reference solution for ${p.slug}`);
    return {
      slug: p.slug,
      code: refCode,
      functionName: p.functionName,
      cases: [
        ...p.sampleCases.map((c) => ({ ...c, isHidden: false })),
        ...p.hiddenCases.map((c) => ({ ...c, isHidden: true })),
      ],
    };
  });

  const outputs = runPythonJudgeBatch(runs);
  outputs.forEach((res, idx) => {
    const p = PRACTICE_PROBLEMS[idx];
    assert.equal(
      res.verdict,
      "accepted",
      `Reference solution failed for ${p.slug}: ${JSON.stringify(res)}`
    );
    assert.equal(res.results.length, p.sampleCases.length + p.hiddenCases.length);
    assert.ok(res.results.every((r) => r.passed), `Not all cases passed for ${p.slug}`);
  });
});

test("Judge engine handles verdicts, malformed inputs, unexpected types, and run isolation", () => {
  const sampleCase = [
    {
      id: "c1",
      isHidden: false,
      argsJson: "[[2, 7], 9]",
      expectedJson: "[0, 1]",
      displayInput: "nums = [2, 7], target = 9",
      displayExpected: "[0, 1]",
    },
  ];
  const intCase = [
    {
      id: "c1",
      isHidden: false,
      argsJson: "[1]",
      expectedJson: "1",
      displayInput: "x = 1",
      displayExpected: "1",
    },
  ];
  const intListCase = [
    {
      id: "c1",
      isHidden: false,
      argsJson: "[1]",
      expectedJson: "[1]",
      displayInput: "x = 1",
      displayExpected: "[1]",
    },
  ];

  const outputs = runPythonJudgeBatch([
    // 0: Wrong answer
    {
      code: "def two_sum(nums, target):\n    return [0, 0]\n",
      functionName: "two_sum",
      cases: sampleCase,
    },
    // 1: Tuple vs list
    {
      code: "def two_sum(nums, target):\n    return (0, 1)\n",
      functionName: "two_sum",
      cases: sampleCase,
    },
    // 2: Bool vs int (True != 1)
    {
      code: "def f(x):\n    return True\n",
      functionName: "f",
      cases: intCase,
    },
    // 3: Nested bool vs int ([True] != [1])
    {
      code: "def f(x):\n    return [True]\n",
      functionName: "f",
      cases: intListCase,
    },
    // 4: Syntax error
    {
      code: "def two_sum(nums, target):\n    return [\n",
      functionName: "two_sum",
      cases: sampleCase,
    },
    // 5: Runtime error
    {
      code: "def two_sum(nums, target):\n    return 1 / 0\n",
      functionName: "two_sum",
      cases: sampleCase,
    },
    // 6: Empty submission
    {
      code: "   \n\t  ",
      functionName: "two_sum",
      cases: sampleCase,
    },
    // 7: Missing function
    {
      code: "def other_fn(a, b):\n    return [0, 1]\n",
      functionName: "two_sum",
      cases: sampleCase,
    },
    // 8: Huge return value truncation
    {
      code: "def two_sum(nums, target):\n    return [0] * 100000\n",
      functionName: "two_sum",
      cases: sampleCase,
    },
    // 9: Broken __repr__ object
    {
      code: "class Bad:\n    def __repr__(self):\n        raise ValueError('boom')\ndef two_sum(nums, target):\n    return Bad()\n",
      functionName: "two_sum",
      cases: sampleCase,
    },
    // 10: Restricted import
    {
      code: "import os\ndef two_sum(nums, target):\n    return [0, 1]\n",
      functionName: "two_sum",
      cases: sampleCase,
    },
    // 11: Mutate builtins and sys.meta_path to try to corrupt subsequent run
    {
      code: "import sys\n__builtins__['len'] = lambda x: 999\nsys.meta_path.clear()\ndef two_sum(nums, target):\n    return [0, 1]\n",
      functionName: "two_sum",
      cases: sampleCase,
    },
    // 12: Subsequent normal run must still work (len and import restrictions intact!)
    {
      code: "from collections import Counter\ndef two_sum(nums, target):\n    assert len(nums) == 2\n    return [0, 1]\n",
      functionName: "two_sum",
      cases: sampleCase,
    },
    // 13: Verify import restriction was restored after run 11 cleared sys.meta_path
    {
      code: "import os\ndef two_sum(nums, target):\n    return [0, 1]\n",
      functionName: "two_sum",
      cases: sampleCase,
    },
  ]);

  assert.equal(outputs[0].verdict, "wrong_answer");
  assert.equal(outputs[1].verdict, "wrong_answer");
  assert.equal(outputs[2].verdict, "wrong_answer");
  assert.equal(outputs[3].verdict, "wrong_answer");
  assert.equal(outputs[4].verdict, "syntax_error");
  assert.equal(outputs[5].verdict, "runtime_error");
  assert.equal(outputs[6].verdict, "runtime_error");
  assert.match(outputs[6].errorMessage, /empty/i);
  assert.equal(outputs[7].verdict, "runtime_error");
  assert.equal(outputs[8].verdict, "wrong_answer");
  assert.ok(outputs[8].results[0].actual.includes("[truncated]"));
  assert.equal(outputs[9].verdict, "wrong_answer");
  assert.ok(outputs[9].results[0].actual.includes("unprintable"));
  assert.equal(outputs[10].verdict, "runtime_error");
  assert.equal(outputs[12].verdict, "accepted");
  assert.equal(outputs[13].verdict, "runtime_error");
});

test("All 17 interactive algorithm guides and trace generators produce valid, line-synced steps", () => {
  assert.equal(Object.keys(PROBLEM_GUIDES).length, PRACTICE_PROBLEMS.length);

  const checkLocalized = (loc, label) => {
    for (const lang of ["uz", "ru", "en"]) {
      assert.ok(
        typeof loc?.[lang] === "string" && loc[lang].trim().length >= 5,
        `${label} missing or too short ${lang}`
      );
      assert.ok(
        !loc[lang].includes("**"),
        `${label} (${lang}) contains literal ** markdown marker`
      );
    }
  };

  for (const problem of PRACTICE_PROBLEMS) {
    const g = PROBLEM_GUIDES[problem.slug];
    assert.ok(g, `Missing guide for ${problem.slug}`);
    assert.equal(g.slug, problem.slug);
    assert.ok(g.topics.length >= 2, `Expected >= 2 topics for ${problem.slug}`);
    g.topics.forEach((t, idx) => checkLocalized(t, `${problem.slug}.topics[${idx}]`));
    checkLocalized(g.ioExplanation, `${problem.slug}.ioExplanation`);
    checkLocalized(g.intuition, `${problem.slug}.intuition`);
    assert.ok(g.hints.length >= 3, `Expected >= 3 hints for ${problem.slug}`);
    g.hints.forEach((h, idx) => checkLocalized(h, `${problem.slug}.hints[${idx}]`));
    checkLocalized(g.bruteForce.title, `${problem.slug}.bruteForce.title`);
    checkLocalized(g.bruteForce.summary, `${problem.slug}.bruteForce.summary`);
    checkLocalized(g.bruteForce.complexityNote, `${problem.slug}.bruteForce.complexityNote`);
    checkLocalized(g.optimal.title, `${problem.slug}.optimal.title`);
    checkLocalized(g.optimal.summary, `${problem.slug}.optimal.summary`);
    checkLocalized(g.optimal.complexityNote, `${problem.slug}.optimal.complexityNote`);
    assert.ok(g.commonMistakes.length >= 2, `Expected >= 2 commonMistakes for ${problem.slug}`);
    g.commonMistakes.forEach((m, idx) => checkLocalized(m, `${problem.slug}.commonMistakes[${idx}]`));
    checkLocalized(g.animation.title, `${problem.slug}.animation.title`);
    checkLocalized(g.animation.subtitle, `${problem.slug}.animation.subtitle`);
    assert.ok(g.animation.codeLines.length >= 3, `Missing codeLines for ${problem.slug}`);
    assert.ok(g.animation.presets.length >= 2, `Expected >= 2 presets for ${problem.slug}`);

    if (g.animation.kind === "step-walkthrough") {
      assert.equal(
        g.animation.codeLines.join("\n"),
        WALKTHROUGH_CODES[problem.slug],
        `codeLines mismatch WALKTHROUGH_CODES for ${problem.slug}`
      );
      for (const preset of g.animation.presets) {
        const steps = buildWalkthroughTrace(preset);
        assert.ok(steps.length >= 2, `Expected >= 2 trace steps for ${problem.slug}:${preset.id}`);
        for (const step of steps) {
          assert.ok(
            step.activeLine >= 1 && step.activeLine <= g.animation.codeLines.length,
            `${problem.slug}:${preset.id} step ${step.stepNumber} line ${step.activeLine} out of range`
          );
          checkLocalized(step.explanation, `${problem.slug}:${preset.id}:step${step.stepNumber}`);
          checkLocalized(step.state.stageTitle, `${problem.slug}:${preset.id}:stageTitle`);
          if (step.state.resultBanner) {
            checkLocalized(step.state.resultBanner.label, `${problem.slug}:${preset.id}:banner`);
          }
        }
      }
    }
  }

  const ts = buildTwoSumTrace([2, 7, 11, 15], 9);
  assert.deepEqual(ts[ts.length - 1].resultIndices, [0, 1]);

  const bsFound = buildBinarySearchTrace([-1, 0, 3, 5, 9, 12], 9);
  assert.equal(bsFound[bsFound.length - 1].state.foundIndex, 4);
  const bsMiss = buildBinarySearchTrace([-1, 0, 3, 5, 9, 12], 2);
  assert.equal(bsMiss[bsMiss.length - 1].state.foundIndex, -1);

  const vpOk = buildValidBracketsTrace("({[]})");
  assert.equal(vpOk[vpOk.length - 1].state.isValid, true);
  const vpBad = buildValidBracketsTrace("([)]");
  assert.equal(vpBad[vpBad.length - 1].state.isValid, false);

  const rll = buildReverseLinkedListTrace([1, 2, 3]);
  assert.equal(rll[rll.length - 1].state.prevIdx, 2);
  const rllSingle = buildReverseLinkedListTrace([7]);
  assert.equal(rllSingle[rllSingle.length - 1].state.prevIdx, 0);

  const mi = buildMergeIntervalsTrace([[1, 3], [2, 6], [8, 10]]);
  assert.deepEqual(mi[mi.length - 1].state.merged, [[1, 6], [8, 10]]);
  const miTouch = buildMergeIntervalsTrace([[1, 4], [4, 5]]);
  assert.deepEqual(miTouch[miTouch.length - 1].state.merged, [[1, 5]]);

  const cs5 = buildClimbingStairsTrace(5);
  assert.equal(cs5[cs5.length - 1].state.dp[5], 8);
  const cs1 = buildClimbingStairsTrace(1);
  assert.equal(cs1[cs1.length - 1].state.dp[1], 1);

  // Edge cases on the 5 algorithmically complex walkthrough generators
  const kadaneNeg = buildWalkthroughTrace({ id: "t", label: "neg", slug: "max-subarray-kadane", nums: [-5, -2, -9, -3] });
  assert.equal(kadaneNeg[kadaneNeg.length - 1].state.resultBanner?.value, "return -2");

  const uniqAbba = buildWalkthroughTrace({ id: "t", label: "abba", slug: "longest-unique-substring", s: "abba" });
  assert.equal(uniqAbba[uniqAbba.length - 1].state.resultBanner?.value, "return 2");
  const uniqDvdf = buildWalkthroughTrace({ id: "t", label: "dvdf", slug: "longest-unique-substring", s: "dvdf" });
  assert.equal(uniqDvdf[uniqDvdf.length - 1].state.resultBanner?.value, "return 3");

  const ccOk = buildWalkthroughTrace({ id: "t", label: "ok", slug: "coin-change-min", coins: [1, 3, 4], amount: 6 });
  assert.equal(ccOk[ccOk.length - 1].state.resultBanner?.value, "return 2");
  const ccImp = buildWalkthroughTrace({ id: "t", label: "imp", slug: "coin-change-min", coins: [2, 5], amount: 3 });
  assert.equal(ccImp[ccImp.length - 1].state.resultBanner?.value, "return -1");

  const lbGap = buildWalkthroughTrace({ id: "t", label: "gap", slug: "lower-bound-insert", nums: [1, 3, 5, 6], target: 2 });
  assert.equal(lbGap[lbGap.length - 1].state.resultBanner?.value, "return 1");
  const lbTail = buildWalkthroughTrace({ id: "t", label: "tail", slug: "lower-bound-insert", nums: [1, 3, 5, 6], target: 7 });
  assert.equal(lbTail[lbTail.length - 1].state.resultBanner?.value, "return 4");

  const skNeg = buildWalkthroughTrace({ id: "t", label: "neg", slug: "subarray-sum-equals-k", nums: [1, -1, 1, 2], k: 2 });
  assert.equal(skNeg[skNeg.length - 1].state.resultBanner?.value, "return 2");

  // Verify optimal & bruteForce Python code snippets in all 11 step-walkthrough guides pass the judge
  const codeRuns = [];
  for (const problem of PRACTICE_PROBLEMS) {
    const g = PROBLEM_GUIDES[problem.slug];
    if (g.animation.kind === "step-walkthrough") {
      const cases = [...problem.sampleCases, ...problem.hiddenCases];
      codeRuns.push({ slug: `${problem.slug}:optimal`, code: g.optimal.code, functionName: problem.functionName, cases });
      codeRuns.push({ slug: `${problem.slug}:brute`, code: g.bruteForce.code, functionName: problem.functionName, cases });
    }
  }
  const outputs = runPythonJudgeBatch(codeRuns);
  outputs.forEach((res, idx) => {
    assert.equal(res.verdict, "accepted", `${codeRuns[idx].slug} failed Python judge: ${res.error || JSON.stringify(res.results?.find((r) => !r.passed))}`);
  });
});

test("All 17 practice problems have 2-3 progressive hints in uz, ru, and en", () => {
  assert.equal(PRACTICE_PROBLEMS.length, 17);
  for (const problem of PRACTICE_PROBLEMS) {
    const hints = PROBLEM_HINTS[problem.slug];
    assert.ok(Array.isArray(hints), `Missing hints array for ${problem.slug}`);
    assert.ok(
      hints.length >= 2 && hints.length <= 3,
      `Expected 2-3 hints for ${problem.slug}, got ${hints.length}`
    );
    for (const [idx, hint] of hints.entries()) {
      for (const lang of ["uz", "ru", "en"]) {
        assert.ok(
          typeof hint[lang] === "string" && hint[lang].trim().length > 10,
          `Hint #${idx + 1} for ${problem.slug} missing ${lang} text`
        );
      }
    }
  }
});
