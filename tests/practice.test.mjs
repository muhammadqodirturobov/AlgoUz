import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { ARRAYS_PROBLEMS } from "../src/lib/practice/problems/arrays.ts";
import { STRINGS_PROBLEMS } from "../src/lib/practice/problems/strings.ts";
import { TWO_POINTERS_PROBLEMS } from "../src/lib/practice/problems/twoPointers.ts";
import { SLIDING_WINDOW_PROBLEMS } from "../src/lib/practice/problems/slidingWindow.ts";
import { BINARY_SEARCH_PROBLEMS } from "../src/lib/practice/problems/binarySearch.ts";
import { STACKS_QUEUES_PROBLEMS } from "../src/lib/practice/problems/stacksQueues.ts";
import { LINKED_LISTS_PROBLEMS } from "../src/lib/practice/problems/linkedLists.ts";
import { HASHING_PROBLEMS } from "../src/lib/practice/problems/hashing.ts";
import { TREES_PROBLEMS } from "../src/lib/practice/problems/trees.ts";
import { HEAPS_PROBLEMS } from "../src/lib/practice/problems/heaps.ts";
import { GRAPHS_PROBLEMS } from "../src/lib/practice/problems/graphs.ts";
import { GREEDY_BACKTRACKING_PROBLEMS } from "../src/lib/practice/problems/greedyBacktracking.ts";
import { DP_PROBLEMS } from "../src/lib/practice/problems/dp.ts";
import { PRACTICE_CATALOG, PRACTICE_PROBLEM_COUNT } from "../src/lib/practice/catalog.ts";
import { ARRAYS_HINTS } from "../src/lib/practice/hints/arrays.ts";
import { STRINGS_HINTS } from "../src/lib/practice/hints/strings.ts";
import { HASHING_HINTS } from "../src/lib/practice/hints/hashing.ts";
import { TWO_POINTERS_HINTS } from "../src/lib/practice/hints/twoPointers.ts";
import { SLIDING_WINDOW_HINTS } from "../src/lib/practice/hints/slidingWindow.ts";
import { BINARY_SEARCH_HINTS } from "../src/lib/practice/hints/binarySearch.ts";
import { LINKED_LIST_HINTS } from "../src/lib/practice/hints/linkedList.ts";
import { STACK_HINTS } from "../src/lib/practice/hints/stack.ts";
import { DP_HINTS } from "../src/lib/practice/hints/dp.ts";
import { TREES_HINTS } from "../src/lib/practice/hints/trees.ts";
import { HEAPS_HINTS } from "../src/lib/practice/hints/heaps.ts";
import { GRAPHS_HINTS } from "../src/lib/practice/hints/graphs.ts";
import { GREEDY_BACKTRACKING_HINTS } from "../src/lib/practice/hints/greedyBacktracking.ts";
import { PROBLEM_GUIDES, buildTwoSumTrace } from "../src/lib/practice/guides.ts";
import { ARRAYS_STUDY_GUIDES } from "../src/lib/practice/studyGuides/arrays.ts";
import { STRINGS_STUDY_GUIDES } from "../src/lib/practice/studyGuides/strings.ts";
import { HASHING_STUDY_GUIDES } from "../src/lib/practice/studyGuides/hashing.ts";
import { TWO_POINTERS_STUDY_GUIDES } from "../src/lib/practice/studyGuides/twoPointers.ts";
import { SLIDING_WINDOW_STUDY_GUIDES } from "../src/lib/practice/studyGuides/slidingWindow.ts";
import { BINARY_SEARCH_STUDY_GUIDES } from "../src/lib/practice/studyGuides/binarySearch.ts";
import { STACK_STUDY_GUIDES } from "../src/lib/practice/studyGuides/stack.ts";
import { LINKED_LIST_STUDY_GUIDES } from "../src/lib/practice/studyGuides/linkedList.ts";
import { TREES_STUDY_GUIDES } from "../src/lib/practice/studyGuides/trees.ts";
import { HEAPS_STUDY_GUIDES } from "../src/lib/practice/studyGuides/heaps.ts";
import { GRAPHS_STUDY_GUIDES } from "../src/lib/practice/studyGuides/graphs.ts";
import { GREEDY_BACKTRACKING_STUDY_GUIDES } from "../src/lib/practice/studyGuides/greedyBacktracking.ts";
import { DP_STUDY_GUIDES } from "../src/lib/practice/studyGuides/dp.ts";
import {
  REFERENCE_SOLUTIONS,
  BUGGY_SOLUTIONS,
} from "./fixtures/reference-solutions.mjs";

const ALL_STUDY_GUIDES = {
  ...ARRAYS_STUDY_GUIDES,
  ...STRINGS_STUDY_GUIDES,
  ...HASHING_STUDY_GUIDES,
  ...TWO_POINTERS_STUDY_GUIDES,
  ...SLIDING_WINDOW_STUDY_GUIDES,
  ...BINARY_SEARCH_STUDY_GUIDES,
  ...STACK_STUDY_GUIDES,
  ...LINKED_LIST_STUDY_GUIDES,
  ...TREES_STUDY_GUIDES,
  ...HEAPS_STUDY_GUIDES,
  ...GRAPHS_STUDY_GUIDES,
  ...GREEDY_BACKTRACKING_STUDY_GUIDES,
  ...DP_STUDY_GUIDES,
};

const PRACTICE_PROBLEMS = [
  ...ARRAYS_PROBLEMS,
  ...STRINGS_PROBLEMS,
  ...TWO_POINTERS_PROBLEMS,
  ...SLIDING_WINDOW_PROBLEMS,
  ...BINARY_SEARCH_PROBLEMS,
  ...STACKS_QUEUES_PROBLEMS,
  ...LINKED_LISTS_PROBLEMS,
  ...HASHING_PROBLEMS,
  ...TREES_PROBLEMS,
  ...HEAPS_PROBLEMS,
  ...GRAPHS_PROBLEMS,
  ...GREEDY_BACKTRACKING_PROBLEMS,
  ...DP_PROBLEMS,
].sort((a, b) => a.id - b.id);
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

test("Problem catalog schema, translations, and test-case JSON validity", () => {
  assert.ok(PRACTICE_PROBLEMS.length >= 17);
  const seenSlugs = new Set();
  const localeCategories = {};
  for (const lang of ["uz", "ru", "en"]) {
    const mod = JSON.parse(
      fs.readFileSync(path.join(ROOT, `src/locales/${lang}/modules.json`), "utf8")
    );
    localeCategories[lang] = new Set(Object.keys(mod.practiceLab.filters.category));
  }

  PRACTICE_PROBLEMS.forEach((p, idx) => {
    assert.equal(p.id, idx + 1, `Expected problem id ${idx + 1}`);
    assert.ok(!seenSlugs.has(p.slug), `Duplicate slug: ${p.slug}`);
    seenSlugs.add(p.slug);

    for (const lang of ["uz", "ru", "en"]) {
      assert.ok(p.title[lang]?.trim(), `Missing title.${lang} for ${p.slug}`);
      assert.ok(p.statement[lang]?.trim(), `Missing statement.${lang} for ${p.slug}`);
      assert.ok(p.constraints[lang]?.trim(), `Missing constraints.${lang} for ${p.slug}`);
      assert.ok(!p.title[lang].includes("**"), `title.${lang} for ${p.slug} contains literal **`);
      assert.ok(!p.statement[lang].includes("**"), `statement.${lang} for ${p.slug} contains literal **`);
      assert.ok(!p.constraints[lang].includes("**"), `constraints.${lang} for ${p.slug} contains literal **`);
      assert.ok(
        localeCategories[lang].has(p.category),
        `Category '${p.category}' for ${p.slug} missing in ${lang}/modules.json`
      );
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

test("Lightweight PRACTICE_CATALOG stays strictly in sync with PRACTICE_PROBLEMS", () => {
  assert.equal(PRACTICE_PROBLEM_COUNT, PRACTICE_PROBLEMS.length);
  assert.equal(PRACTICE_CATALOG.length, PRACTICE_PROBLEMS.length);

  PRACTICE_PROBLEMS.forEach((p, idx) => {
    const summary = PRACTICE_CATALOG[idx];
    assert.equal(summary.id, p.id);
    assert.equal(summary.slug, p.slug);
    assert.equal(summary.difficulty, p.difficulty);
    assert.equal(summary.category, p.category);
    assert.deepEqual(summary.title, p.title);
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

test("All catalog reference solutions pass all sample and hidden cases via judge engine", () => {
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

test("Plausible buggy solutions are rejected by problem test suites", () => {
  const bySlug = new Map(PRACTICE_PROBLEMS.map((p) => [p.slug, p]));
  const runs = BUGGY_SOLUTIONS.map((item) => {
    const p = bySlug.get(item.slug);
    assert.ok(p, `Unknown slug in BUGGY_SOLUTIONS: ${item.slug}`);
    return {
      slug: item.slug,
      label: item.label,
      code: item.code,
      functionName: p.functionName,
      cases: [
        ...p.sampleCases.map((c) => ({ ...c, isHidden: false })),
        ...p.hiddenCases.map((c) => ({ ...c, isHidden: true })),
      ],
    };
  });

  const outputs = runPythonJudgeBatch(runs);
  outputs.forEach((res, idx) => {
    assert.equal(
      res.verdict,
      "wrong_answer",
      `Expected buggy solution (${runs[idx].slug}: ${runs[idx].label}) to fail with wrong_answer, got ${res.verdict}`
    );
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

test("All 17 legacy animated guides and trace generators produce valid, line-synced steps", () => {
  assert.equal(Object.keys(PROBLEM_GUIDES).length, 17);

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

  for (const problem of PRACTICE_PROBLEMS.filter((p) => Boolean(PROBLEM_GUIDES[p.slug]))) {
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
  for (const problem of PRACTICE_PROBLEMS.filter((p) => Boolean(PROBLEM_GUIDES[p.slug]))) {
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

test("All modular Batch 1+ study guides are localized, judge-verified, and free of markdown markers", () => {
  const bySlug = new Map(PRACTICE_PROBLEMS.map((p) => [p.slug, p]));
  const studySlugs = Object.keys(ALL_STUDY_GUIDES);
  assert.ok(studySlugs.length >= 14, `Expected >= 14 modular study guides, got ${studySlugs.length}`);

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

  const codeRuns = [];
  for (const slug of studySlugs) {
    const p = bySlug.get(slug);
    const g = ALL_STUDY_GUIDES[slug];
    assert.ok(p, `Study guide slug not found in catalog: ${slug}`);
    assert.equal(g.slug, slug);
    checkLocalized(g.intuition, `${slug}.intuition`);
    checkLocalized(g.bruteForce.title, `${slug}.bruteForce.title`);
    checkLocalized(g.bruteForce.summary, `${slug}.bruteForce.summary`);
    checkLocalized(g.bruteForce.complexityNote, `${slug}.bruteForce.complexityNote`);
    checkLocalized(g.optimal.title, `${slug}.optimal.title`);
    checkLocalized(g.optimal.summary, `${slug}.optimal.summary`);
    checkLocalized(g.optimal.complexityNote, `${slug}.optimal.complexityNote`);
    assert.ok(g.edgeCases.length >= 2, `${slug} should have >= 2 edgeCases`);
    g.edgeCases.forEach((ec, i) => checkLocalized(ec, `${slug}.edgeCases[${i}]`));
    assert.ok(g.commonMistakes.length >= 2, `${slug} should have >= 2 commonMistakes`);
    g.commonMistakes.forEach((m, i) => checkLocalized(m, `${slug}.commonMistakes[${i}]`));
    for (const rel of g.relatedSlugs) {
      assert.ok(bySlug.has(rel), `${slug} links to unknown relatedSlug: ${rel}`);
    }

    const cases = [...p.sampleCases, ...p.hiddenCases];
    codeRuns.push({ slug: `${slug}:optimal`, code: g.optimal.code, functionName: p.functionName, cases });
    codeRuns.push({ slug: `${slug}:brute`, code: g.bruteForce.code, functionName: p.functionName, cases });
  }

  const outputs = runPythonJudgeBatch(codeRuns);
  outputs.forEach((res, idx) => {
    assert.equal(
      res.verdict,
      "accepted",
      `${codeRuns[idx].slug} failed Python judge: ${res.errorMessage || JSON.stringify(res.results?.find((r) => !r.passed))}`
    );
  });
});

const HINTS_BY_CATEGORY = {
  arrays: ARRAYS_HINTS,
  strings: STRINGS_HINTS,
  hashing: HASHING_HINTS,
  twoPointers: TWO_POINTERS_HINTS,
  slidingWindow: SLIDING_WINDOW_HINTS,
  binarySearch: BINARY_SEARCH_HINTS,
  linkedList: LINKED_LIST_HINTS,
  stack: STACK_HINTS,
  dp: DP_HINTS,
  trees: TREES_HINTS,
  heaps: HEAPS_HINTS,
  graphs: GRAPHS_HINTS,
  greedyBacktracking: GREEDY_BACKTRACKING_HINTS,
};

test("All modular per-topic hints cover every catalog problem in uz, ru, and en without markdown markers", () => {
  assert.ok(PRACTICE_PROBLEMS.length >= 150);
  const catalogBySlug = new Map(PRACTICE_PROBLEMS.map((p) => [p.slug, p]));
  const seenSlugs = new Set();

  for (const [category, map] of Object.entries(HINTS_BY_CATEGORY)) {
    for (const slug of Object.keys(map)) {
      const problem = catalogBySlug.get(slug);
      assert.ok(problem, `Orphaned hint slug "${slug}" in hints/${category}.ts`);
      assert.equal(
        problem.category,
        category,
        `Hint "${slug}" is in hints/${category}.ts but problem category is "${problem.category}"`
      );
      assert.ok(!seenSlugs.has(slug), `Duplicate hint slug "${slug}" across topic modules`);
      seenSlugs.add(slug);
    }
  }

  for (const problem of PRACTICE_PROBLEMS) {
    const categoryHints = HINTS_BY_CATEGORY[problem.category];
    assert.ok(categoryHints, `Missing hints module for category "${problem.category}"`);
    const hints = categoryHints[problem.slug];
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
        assert.ok(
          !hint[lang].includes("**"),
          `Hint #${idx + 1} for ${problem.slug} (${lang}) contains literal "**" markdown marker`
        );
      }
    }
  }

  assert.equal(
    seenSlugs.size,
    PRACTICE_PROBLEMS.length,
    `Hint count (${seenSlugs.size}) does not match catalog size (${PRACTICE_PROBLEMS.length})`
  );
});

test("Audit regressions: unique titles across uz/ru/en, new i18n keys, and LIS O(n log n) stress case", () => {
  for (const lang of ["uz", "ru", "en"]) {
    const seen = new Map();
    for (const p of PRACTICE_PROBLEMS) {
      const key = p.title[lang].trim().toLowerCase();
      assert.ok(
        !seen.has(key),
        `Duplicate ${lang} title "${p.title[lang]}" on #${seen.get(key)} and #${p.id}`
      );
      seen.set(key, p.id);
    }

    const mod = JSON.parse(
      fs.readFileSync(path.join(ROOT, `src/locales/${lang}/modules.json`), "utf8")
    );
    assert.ok(mod.practiceLab.flagship.learning.edgeCasesTitle?.trim());
    assert.ok(mod.practiceLab.flagship.learning.loadingGuide?.trim());
    assert.ok(mod.practiceLab.flagship.learning.loadError?.trim());
    assert.ok(mod.practiceLab.flagship.learning.retryLoad?.trim());
    assert.ok(mod.practiceLab.sync.syncing?.trim());
    assert.ok(mod.practiceLab.sync.synced?.trim());
    assert.ok(mod.practiceLab.sync.offlineError?.trim());
    assert.ok(mod.practiceLab.sync.retry?.trim());
  }

  // #147 longest-increasing-subseq stress case enforces O(n log n) scale
  const lis = PRACTICE_PROBLEMS.find((p) => p.slug === "longest-increasing-subseq");
  assert.ok(lis, "Missing longest-increasing-subseq");
  const maxLen = Math.max(
    ...lis.hiddenCases.map((tc) => JSON.parse(tc.argsJson)[0].length)
  );
  assert.ok(
    maxLen >= 4000,
    `Expected longest-increasing-subseq stress test >= 4000 items, got ${maxLen}`
  );
  const guideViewSrc = fs.readFileSync(
    path.join(ROOT, "src/components/practice/ProblemStudyGuideView.tsx"),
    "utf8"
  );
  assert.match(guideViewSrc, /practiceLab\.flagship\.learning\.edgeCasesTitle/);
  assert.doesNotMatch(guideViewSrc, /Chegara holatlari \(Edge Cases\)/);
});
