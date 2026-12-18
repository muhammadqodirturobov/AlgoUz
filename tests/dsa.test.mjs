import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DSA_ROADMAP } from "../src/lib/dsa/roadmap.ts";
import { DSA_GUIDED_LESSONS, getDsaLesson } from "../src/lib/dsa/lessons.ts";
import {
  BIG_O_LESSON,
  buildSearchComparisonTrace,
  estimateOps,
} from "../src/lib/dsa/bigOLesson.ts";
import { LINKED_LISTS_LESSON } from "../src/lib/dsa/linkedListsLesson.ts";
import {
  buildLinkedListOperationTrace,
  LINKED_LIST_OPERATIONS,
} from "../src/lib/dsa/linkedListVisualizerTraces.ts";
import { BINARY_TREES_LESSON } from "../src/lib/dsa/binaryTreesLesson.ts";
import {
  buildTreeOperationTrace,
  TREE_OPERATIONS,
} from "../src/lib/dsa/treeVisualizerTraces.ts";
import { HEAPS_LESSON } from "../src/lib/dsa/heapsLesson.ts";
import {
  buildHeapOperationTrace,
  computeHeapTreeLayout,
  HEAP_OPERATIONS,
  HEAP_PRESET_ARRAYS,
  isValidHeapArray,
} from "../src/lib/dsa/heapVisualizerTraces.ts";
import { QUEUES_LESSON } from "../src/lib/dsa/queuesLesson.ts";
import {
  buildInitialQueueState,
  buildQueueOperationTrace,
  CIRCULAR_CAPACITY,
  QUEUE_OPERATIONS,
} from "../src/lib/dsa/queueVisualizerTraces.ts";
import { GRAPHS_LESSON } from "../src/lib/dsa/graphsLesson.ts";
import {
  buildAdjacencyList,
  buildGraphAlgorithmTrace,
  buildPresetGraph,
  GRAPH_ALGORITHMS,
} from "../src/lib/dsa/graphVisualizerTraces.ts";
import { TOPOLOGICAL_SORTING_LESSON } from "../src/lib/dsa/topologicalSortingLesson.ts";
import {
  buildDagAlgorithmTrace,
  buildDagPreset,
  computeAlternativeTopologicalOrder,
  DAG_ALGORITHMS,
} from "../src/lib/dsa/dagVisualizerTraces.ts";
import { SHORTEST_PATHS_LESSON } from "../src/lib/dsa/shortestPathsLesson.ts";
import {
  buildShortestPathPreset,
  buildShortestPathTrace,
  SHORTEST_PATH_ALGORITHMS,
} from "../src/lib/dsa/shortestPathVisualizerTraces.ts";
import { MST_LESSON } from "../src/lib/dsa/mstLesson.ts";
import {
  buildMstPreset,
  buildMstTrace,
  hasAlternativeMstTie,
  MST_ALGORITHMS,
} from "../src/lib/dsa/mstVisualizerTraces.ts";
import { GREEDY_LESSON } from "../src/lib/dsa/greedyLesson.ts";
import {
  buildActivityTrace,
  buildKnapsackTrace,
  getActivityPreset,
  getKnapsackPreset,
  GREEDY_VIS_CODE,
} from "../src/lib/dsa/greedyVisualizerTraces.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function chainValues(nodes, headId) {
  const out = [];
  let currId = headId;
  const seen = new Set();
  while (currId !== null) {
    assert.ok(!seen.has(currId), `Cycle detected at ${currId}`);
    seen.add(currId);
    const node = nodes.find((n) => n.id === currId);
    assert.ok(node, `Missing node ${currId}`);
    out.push(node.val);
    currId = node.nextId;
  }
  return out;
}

test("DSA roadmap activates Linked Lists and preserves existing topics", () => {
  const linearStage = DSA_ROADMAP.find((s) => s.id === "linear");
  assert.ok(linearStage, "Missing linear stage");

  const linkedLists = linearStage.topics.find((t) => t.id === "linked-lists");
  assert.ok(linkedLists, "Missing linked-lists topic");
  assert.equal(linkedLists.isPlanned, false);
  assert.equal(linkedLists.lessonHref, "/dsa/linked-lists");
  assert.equal(linkedLists.lessonSlug, "linked-lists");
  assert.deepEqual(linkedLists.practiceSlugs, ["reverse-linked-list"]);

  const reverseLesson = getDsaLesson("reverse-linked-list");
  assert.ok(reverseLesson, "Missing reverse-linked-list guided lesson");
  assert.equal(DSA_GUIDED_LESSONS.length, 6);
  assert.ok(
    reverseLesson.foundationalPrerequisites?.some(
      (p) => p.slug === "linked-lists" && p.href === "/dsa/linked-lists"
    ),
    "reverse-linked-list should link to Linked Lists Foundations prerequisite"
  );
});

test("Linked Lists Foundations lesson content is complete in uz, ru, and en", () => {
  assert.equal(LINKED_LISTS_LESSON.slug, "linked-lists");
  for (const lang of ["uz", "ru", "en"]) {
    assert.ok(LINKED_LISTS_LESSON.title[lang].trim().length > 0);
    assert.ok(LINKED_LISTS_LESSON.subtitle[lang].trim().length > 0);
    assert.ok(LINKED_LISTS_LESSON.objectives[lang].length >= 3);
    assert.ok(LINKED_LISTS_LESSON.intro.lead[lang].trim().length > 20);
    assert.ok(LINKED_LISTS_LESSON.complexity.caveatBody[lang].includes("O(n)"));
    assert.ok(LINKED_LISTS_LESSON.tradeoffs.whenLinkedList[lang].length >= 3);
    assert.ok(LINKED_LISTS_LESSON.tradeoffs.whenArray[lang].length >= 3);
  }

  assert.equal(LINKED_LISTS_LESSON.intro.variants.length, 3);
  assert.equal(LINKED_LISTS_LESSON.operations.items.length, 6);
  assert.ok(LINKED_LISTS_LESSON.complexity.rows.length >= 6);
  assert.ok(LINKED_LISTS_LESSON.quiz.length >= 4);

  for (const q of LINKED_LISTS_LESSON.quiz) {
    assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
    for (const lang of ["uz", "ru", "en"]) {
      assert.ok(q.prompt[lang].trim().length > 0);
      assert.ok(q.explanation[lang].trim().length > 0);
      for (const opt of q.options) {
        assert.ok(opt[lang].trim().length > 0);
      }
    }
  }
});

test("Linked List visualizer traces produce valid step sequences for all operations", () => {
  const ops = Object.keys(LINKED_LIST_OPERATIONS);
  for (const op of ops) {
    const steps = buildLinkedListOperationTrace(op, [10, 20, 30, 40], {
      target: 20,
      newValue: 25,
    });
    assert.ok(steps.length >= 3, `Expected >= 3 steps for ${op}`);
    const maxLine = LINKED_LIST_OPERATIONS[op].codeLines.length;
    steps.forEach((s, idx) => {
      assert.equal(s.stepNumber, idx + 1);
      assert.ok(
        s.activeLine >= 1 && s.activeLine <= maxLine,
        `${op} step ${s.stepNumber} line ${s.activeLine} out of range 1..${maxLine}`
      );
      for (const lang of ["uz", "ru", "en"]) {
        assert.ok(s.explanation[lang].trim().length > 0);
      }
    });
  }

  // Insert head
  const ih = buildLinkedListOperationTrace("insert-head", [10, 20, 30], {
    newValue: 5,
  });
  const ihLast = ih[ih.length - 1];
  assert.deepEqual(chainValues(ihLast.nodes, ihLast.headId), [5, 10, 20, 30]);

  // Insert tail
  const it = buildLinkedListOperationTrace("insert-tail", [10, 20, 30], {
    newValue: 50,
  });
  const itLast = it[it.length - 1];
  assert.deepEqual(chainValues(itLast.nodes, itLast.headId), [10, 20, 30, 50]);

  // Insert after
  const ia = buildLinkedListOperationTrace("insert-after", [10, 20, 30], {
    target: 20,
    newValue: 25,
  });
  const iaLast = ia[ia.length - 1];
  assert.deepEqual(chainValues(iaLast.nodes, iaLast.headId), [10, 20, 25, 30]);

  // Delete middle node
  const dm = buildLinkedListOperationTrace("delete", [10, 20, 30], {
    target: 20,
  });
  const dmLast = dm[dm.length - 1];
  assert.deepEqual(chainValues(dmLast.nodes, dmLast.headId), [10, 30]);

  // Delete head node
  const dh = buildLinkedListOperationTrace("delete", [10, 20, 30], {
    target: 10,
  });
  const dhLast = dh[dh.length - 1];
  assert.deepEqual(chainValues(dhLast.nodes, dhLast.headId), [20, 30]);

  // Delete missing node leaves list unchanged
  const dmiss = buildLinkedListOperationTrace("delete", [10, 20, 30], {
    target: 99,
  });
  const dmissLast = dmiss[dmiss.length - 1];
  assert.deepEqual(chainValues(dmissLast.nodes, dmissLast.headId), [10, 20, 30]);

  // Search found vs missing
  const sf = buildLinkedListOperationTrace("search", [10, 20, 30], {
    target: 30,
  });
  assert.ok(sf[sf.length - 1].matchedId !== null);

  const sm = buildLinkedListOperationTrace("search", [10, 20, 30], {
    target: 99,
  });
  assert.equal(sm[sm.length - 1].matchedId, null);
  assert.equal(sm[sm.length - 1].currId, null);
});

test("Linked Lists localization keys exist across uz, ru, and en", () => {
  for (const lang of ["uz", "ru", "en"]) {
    const raw = fs.readFileSync(
      path.join(ROOT, `src/locales/${lang}/modules.json`),
      "utf8"
    );
    const json = JSON.parse(raw);
    assert.ok(
      json.dsaHub?.linkedListsLesson?.visualizer?.ops?.["insert-after"],
      `Missing linkedListsLesson keys in ${lang}/modules.json`
    );
  }
});

test("DSA roadmap activates Big-O Foundations and connects guided prerequisites", () => {
  const foundations = DSA_ROADMAP.find((s) => s.id === "foundations");
  assert.ok(foundations, "Missing foundations stage");

  const bigO = foundations.topics.find((t) => t.id === "big-o-notation");
  assert.ok(bigO, "Missing big-o-notation topic");
  assert.equal(bigO.isPlanned, false);
  assert.equal(bigO.lessonHref, "/dsa/lessons/big-o-notation");
  assert.equal(bigO.lessonSlug, "big-o-notation");

  const twoSum = getDsaLesson("two-sum-indices");
  assert.ok(twoSum, "Missing two-sum-indices guided lesson");
  assert.ok(
    twoSum.foundationalPrerequisites?.some(
      (p) => p.slug === "big-o-notation" && p.href === "/dsa/lessons/big-o-notation"
    ),
    "two-sum-indices should list Big-O Foundations as a prerequisite"
  );
});

test("Big-O Foundations lesson content, search race, and growth estimates are valid", () => {
  assert.equal(BIG_O_LESSON.slug, "big-o-notation");
  assert.equal(BIG_O_LESSON.classesSection.classes.length, 6);
  assert.ok(BIG_O_LESSON.exercises.length >= 3);
  assert.ok(BIG_O_LESSON.quiz.length >= 4);

  for (const lang of ["uz", "ru", "en"]) {
    assert.ok(BIG_O_LESSON.title[lang].trim().length > 0);
    assert.ok(BIG_O_LESSON.subtitle[lang].trim().length > 0);
    assert.ok(BIG_O_LESSON.objectives[lang].length >= 4);
    assert.ok(BIG_O_LESSON.intro.paragraphs[lang].length >= 2);
  }

  for (const q of BIG_O_LESSON.quiz) {
    assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
    for (const lang of ["uz", "ru", "en"]) {
      assert.ok(q.prompt[lang].trim().length > 0);
      assert.ok(q.explanation[lang].trim().length > 0);
    }
  }

  assert.equal(estimateOps("O(1)", 10000), 1);
  assert.equal(estimateOps("O(log n)", 1024), 10);
  assert.equal(estimateOps("O(n)", 128), 128);
  assert.equal(estimateOps("O(n^2)", 100), 10000);
  assert.equal(estimateOps("O(2^n)", 10), 1024);

  const raceFound = buildSearchComparisonTrace([2, 5, 8, 12, 16, 23, 38, 45, 56, 72], 72);
  assert.ok(raceFound.length >= 4);
  const lastFound = raceFound[raceFound.length - 1];
  assert.equal(lastFound.linearStatus, "found");
  assert.equal(lastFound.binaryStatus, "found");
  assert.ok(lastFound.binaryComparisons < lastFound.linearComparisons);

  const raceMissing = buildSearchComparisonTrace([2, 5, 8, 12, 16, 23], 99);
  const lastMissing = raceMissing[raceMissing.length - 1];
  assert.equal(lastMissing.linearStatus, "not_found");
  assert.equal(lastMissing.binaryStatus, "not_found");

  for (const lang of ["uz", "ru", "en"]) {
    const raw = fs.readFileSync(
      path.join(ROOT, `src/locales/${lang}/modules.json`),
      "utf8"
    );
    const json = JSON.parse(raw);
    assert.ok(
      json.dsaHub?.bigOLesson?.chart?.opsAtN,
      `Missing bigOLesson keys in ${lang}/modules.json`
    );
  }
});

function inorderValsFromVisualNodes(nodes, rootId) {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const out = [];
  function dfs(id) {
    if (!id) return;
    const node = byId.get(id);
    if (!node) return;
    dfs(node.leftId);
    out.push(node.val);
    dfs(node.rightId);
  }
  dfs(rootId);
  return out;
}

test("DSA roadmap activates Binary Trees, BST, and Traversals in Stage 3", () => {
  const treesStage = DSA_ROADMAP.find((s) => s.id === "trees");
  assert.ok(treesStage, "Missing trees stage");

  for (const id of ["binary-trees", "binary-search-trees", "tree-traversals"]) {
    const topic = treesStage.topics.find((t) => t.id === id);
    assert.ok(topic, `Missing trees topic ${id}`);
    assert.equal(topic.isPlanned, false);
    assert.equal(topic.lessonSlug, "binary-trees");
    assert.ok(topic.lessonHref?.startsWith("/dsa/lessons/binary-trees"));
  }
});

test("Binary Trees & BST lesson content, exercises, quiz, and localization are complete", () => {
  assert.equal(BINARY_TREES_LESSON.slug, "binary-trees");
  assert.equal(BINARY_TREES_LESSON.fundamentals.types.length, 4);
  assert.equal(BINARY_TREES_LESSON.bst.operations.length, 6);
  assert.equal(BINARY_TREES_LESSON.traversals.items.length, 4);
  assert.ok(BINARY_TREES_LESSON.complexity.rows.length >= 5);
  assert.ok(BINARY_TREES_LESSON.exercises.length >= 3);
  assert.ok(BINARY_TREES_LESSON.quiz.length >= 5);

  for (const lang of ["uz", "ru", "en"]) {
    assert.ok(BINARY_TREES_LESSON.title[lang].trim().length > 0);
    assert.ok(BINARY_TREES_LESSON.subtitle[lang].trim().length > 0);
    assert.ok(BINARY_TREES_LESSON.objectives[lang].length >= 4);
    assert.ok(!BINARY_TREES_LESSON.whyItMatters[lang].includes("**"));

    const raw = fs.readFileSync(
      path.join(ROOT, `src/locales/${lang}/modules.json`),
      "utf8"
    );
    const json = JSON.parse(raw);
    assert.ok(
      json.dsaHub?.binaryTreesLesson?.visualizer?.ops?.["bst-delete"],
      `Missing binaryTreesLesson keys in ${lang}/modules.json`
    );
  }

  for (const ex of BINARY_TREES_LESSON.exercises) {
    assert.ok(ex.correctIndex >= 0 && ex.correctIndex < ex.options.length);
    for (const lang of ["uz", "ru", "en"]) {
      assert.ok(ex.reasoningSteps[lang].length >= 3);
      assert.ok(ex.explanation[lang].trim().length > 0);
    }
  }

  for (const q of BINARY_TREES_LESSON.quiz) {
    assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
    for (const lang of ["uz", "ru", "en"]) {
      assert.ok(q.prompt[lang].trim().length > 0);
      assert.ok(q.explanation[lang].trim().length > 0);
    }
  }
});

test("Tree visualizer traces produce exact traversals and all BST operations/deletion cases", () => {
  const ops = Object.keys(TREE_OPERATIONS);
  for (const op of ops) {
    const steps = buildTreeOperationTrace(op, "balanced-bst", { value: 30 });
    assert.ok(steps.length >= 2, `Expected >= 2 steps for ${op}`);
    const maxLine = TREE_OPERATIONS[op].codeLines.length;
    for (const step of steps) {
      assert.ok(
        step.activeLine >= 1 && step.activeLine <= maxLine,
        `${op} step ${step.stepNumber} line ${step.activeLine} out of range 1..${maxLine}`
      );
      for (const lang of ["uz", "ru", "en"]) {
        assert.ok(step.explanation[lang].trim().length > 0);
      }
    }
  }

  // Traversals on Balanced BST [50, 30, 70, 20, 40, 65]
  const pre = buildTreeOperationTrace("preorder", "balanced-bst");
  assert.deepEqual(pre[pre.length - 1].outputValues, [50, 30, 20, 40, 70, 65]);

  const ino = buildTreeOperationTrace("inorder", "balanced-bst");
  assert.deepEqual(ino[ino.length - 1].outputValues, [20, 30, 40, 50, 65, 70]);

  const post = buildTreeOperationTrace("postorder", "balanced-bst");
  assert.deepEqual(post[post.length - 1].outputValues, [20, 40, 30, 65, 70, 50]);

  const bfs = buildTreeOperationTrace("level-order", "balanced-bst");
  assert.deepEqual(bfs[bfs.length - 1].outputValues, [50, 30, 70, 20, 40, 65]);

  // Traversal on General Binary Tree [18, 42, 7, 9, 31, 55]
  const genIno = buildTreeOperationTrace("inorder", "general-binary");
  assert.deepEqual(genIno[genIno.length - 1].outputValues, [9, 42, 31, 18, 7, 55]);

  // BST Search: hit & miss
  const hit = buildTreeOperationTrace("bst-search", "balanced-bst", { value: 65 });
  assert.ok(hit[hit.length - 1].matchedId !== null);
  const miss = buildTreeOperationTrace("bst-search", "balanced-bst", { value: 45 });
  assert.equal(miss[miss.length - 1].matchedId, null);

  // BST Insert preserves sorted inorder
  const ins = buildTreeOperationTrace("bst-insert", "balanced-bst", { value: 35 });
  const insLast = ins[ins.length - 1];
  assert.deepEqual(inorderValsFromVisualNodes(insLast.nodes, insLast.rootId), [
    20, 30, 35, 40, 50, 65, 70,
  ]);

  // BST Delete Case 1: Leaf (20)
  const delLeaf = buildTreeOperationTrace("bst-delete", "balanced-bst", { value: 20 });
  const delLeafLast = delLeaf[delLeaf.length - 1];
  assert.equal(delLeafLast.deleteCaseTag, "leaf");
  assert.deepEqual(inorderValsFromVisualNodes(delLeafLast.nodes, delLeafLast.rootId), [
    30, 40, 50, 65, 70,
  ]);

  // BST Delete Case 2: One Child (70 -> 65 promoted)
  const delOne = buildTreeOperationTrace("bst-delete", "balanced-bst", { value: 70 });
  const delOneLast = delOne[delOne.length - 1];
  assert.equal(delOneLast.deleteCaseTag, "one-child");
  assert.deepEqual(inorderValsFromVisualNodes(delOneLast.nodes, delOneLast.rootId), [
    20, 30, 40, 50, 65,
  ]);

  // BST Delete Case 3: Two Children (30 & root 50 via inorder successor)
  const delTwo = buildTreeOperationTrace("bst-delete", "balanced-bst", { value: 30 });
  const delTwoLast = delTwo[delTwo.length - 1];
  assert.equal(delTwoLast.deleteCaseTag, "two-children");
  assert.deepEqual(inorderValsFromVisualNodes(delTwoLast.nodes, delTwoLast.rootId), [
    20, 40, 50, 65, 70,
  ]);

  const delRoot = buildTreeOperationTrace("bst-delete", "balanced-bst", { value: 50 });
  const delRootLast = delRoot[delRoot.length - 1];
  assert.equal(delRootLast.deleteCaseTag, "two-children");
  assert.deepEqual(inorderValsFromVisualNodes(delRootLast.nodes, delRootLast.rootId), [
    20, 30, 40, 65, 70,
  ]);
});

test("DSA roadmap activates Heaps & Priority Queues while keeping planned techniques", () => {
  const treesStage = DSA_ROADMAP.find((s) => s.id === "trees");
  assert.ok(treesStage, "Missing trees stage");
  const heaps = treesStage.topics.find((t) => t.id === "heaps-priority-queues");
  assert.ok(heaps, "Missing heaps-priority-queues topic");
  assert.equal(heaps.isPlanned, false);
  assert.equal(heaps.lessonHref, "/dsa/lessons/heaps-priority-queues");
  assert.equal(heaps.lessonSlug, "heaps-priority-queues");

  const techStage = DSA_ROADMAP.find((s) => s.id === "techniques");
  assert.equal(techStage?.topics.find((t) => t.id === "backtracking")?.isPlanned, true);
});

test("Heaps & Priority Queues lesson content, exercises, hints, quiz, and localization are complete", () => {
  assert.equal(HEAPS_LESSON.slug, "heaps-priority-queues");
  assert.equal(HEAPS_LESSON.operations.items.length, 4);
  assert.ok(HEAPS_LESSON.hints.length >= 3);
  assert.ok(HEAPS_LESSON.exercises.length >= 3);
  assert.ok(HEAPS_LESSON.quiz.length >= 5);

  const checkNoStars = (s, ctx) => assert.ok(!s.includes("**"), `Literal ** in ${ctx}`);

  for (const lang of ["uz", "ru", "en"]) {
    assert.ok(HEAPS_LESSON.title[lang].trim().length > 0);
    assert.ok(HEAPS_LESSON.subtitle[lang].trim().length > 0);
    assert.ok(HEAPS_LESSON.objectives[lang].length >= 4);
    checkNoStars(HEAPS_LESSON.whyItMatters[lang], `whyItMatters.${lang}`);
    HEAPS_LESSON.hints.forEach((h, i) => checkNoStars(h[lang], `hints[${i}].${lang}`));

    const raw = fs.readFileSync(
      path.join(ROOT, `src/locales/${lang}/modules.json`),
      "utf8"
    );
    const json = JSON.parse(raw);
    assert.ok(
      json.dsaHub?.heapsLesson?.visualizer?.ops?.["build-heap"],
      `Missing heapsLesson keys in ${lang}/modules.json`
    );
  }

  for (const ex of HEAPS_LESSON.exercises) {
    assert.ok(ex.correctIndex >= 0 && ex.correctIndex < ex.options.length);
    for (const lang of ["uz", "ru", "en"]) {
      assert.ok(ex.reasoningSteps[lang].length >= 3);
      checkNoStars(ex.explanation[lang], `${ex.id}.explanation.${lang}`);
    }
  }

  for (const q of HEAPS_LESSON.quiz) {
    assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
    for (const lang of ["uz", "ru", "en"]) {
      checkNoStars(q.prompt[lang], `${q.id}.prompt.${lang}`);
      checkNoStars(q.explanation[lang], `${q.id}.explanation.${lang}`);
    }
  }
});

test("Heap visualizer traces maintain min/max invariants across edge cases, duplicates, negatives, single, and empty", () => {
  const sortNums = (arr) => [...arr].sort((a, b) => a - b);

  for (const mode of ["min", "max"]) {
    for (const [presetName, input] of Object.entries(HEAP_PRESET_ARRAYS)) {
      const built = buildHeapOperationTrace("build-heap", mode, input);
      const builtLast = built[built.length - 1];
      assert.ok(
        isValidHeapArray(builtLast.array, mode),
        `build-heap (${mode}) failed invariant on ${presetName}: ${JSON.stringify(builtLast.array)}`
      );
      assert.deepEqual(sortNums(builtLast.array), sortNums(input));

      // Verify tree layout matches array length
      assert.equal(computeHeapTreeLayout(builtLast.array).length, builtLast.array.length);

      // Verify line bounds & localized explanations
      for (const s of built) {
        assert.ok(s.activeLine >= 1 && s.activeLine <= HEAP_OPERATIONS["build-heap"].codeLines.length);
        for (const lang of ["uz", "ru", "en"]) {
          assert.ok(s.explanation[lang].trim().length > 0);
        }
      }

      // Insert negative & duplicate values
      const ins = buildHeapOperationTrace("insert", mode, builtLast.array, { value: -7 });
      const insLast = ins[ins.length - 1];
      assert.ok(isValidHeapArray(insLast.array, mode));
      assert.equal(insLast.array.length, input.length + 1);

      // Extract root
      const ext = buildHeapOperationTrace("extract", mode, builtLast.array);
      const extLast = ext[ext.length - 1];
      assert.ok(isValidHeapArray(extLast.array, mode));
      if (input.length === 0) {
        assert.equal(extLast.extractedValue, null);
        assert.equal(extLast.array.length, 0);
      } else {
        const expectedExtreme = mode === "min" ? Math.min(...input) : Math.max(...input);
        assert.equal(extLast.extractedValue, expectedExtreme);
        assert.equal(extLast.array.length, input.length - 1);
      }

      // Peek
      const pk = buildHeapOperationTrace("peek", mode, builtLast.array);
      const pkLast = pk[pk.length - 1];
      if (input.length === 0) {
        assert.equal(pkLast.extractedValue, null);
      } else {
        const expectedExtreme = mode === "min" ? Math.min(...input) : Math.max(...input);
        assert.equal(pkLast.extractedValue, expectedExtreme);
      }
    }
  }
});

test("DSA roadmap activates Queues & Deques under linear stage and preserves planned techniques", () => {
  const linearStage = DSA_ROADMAP.find((s) => s.id === "linear");
  assert.ok(linearStage, "Missing linear stage");
  const queues = linearStage.topics.find((t) => t.id === "queues");
  assert.ok(queues, "Missing queues topic");
  assert.equal(queues.isPlanned, false);
  assert.equal(queues.lessonHref, "/dsa/lessons/queues-deques");
  assert.equal(queues.lessonSlug, "queues-deques");

  const techStage = DSA_ROADMAP.find((s) => s.id === "techniques");
  assert.equal(techStage?.topics.find((t) => t.id === "backtracking")?.isPlanned, true);
});

test("Queues & Deques lesson content, hints, exercises, quiz, and localization are complete", () => {
  assert.equal(QUEUES_LESSON.slug, "queues-deques");
  assert.equal(QUEUES_LESSON.variants.cards.length, 4);
  assert.ok(QUEUES_LESSON.hints.length >= 3);
  assert.ok(QUEUES_LESSON.exercises.length >= 3);
  assert.ok(QUEUES_LESSON.quiz.length >= 5);

  const checkNoStars = (s, ctx) => assert.ok(!s.includes("**"), `Literal ** in ${ctx}`);

  for (const lang of ["uz", "ru", "en"]) {
    assert.ok(QUEUES_LESSON.title[lang].trim().length > 0);
    assert.ok(QUEUES_LESSON.subtitle[lang].trim().length > 0);
    assert.ok(QUEUES_LESSON.objectives[lang].length >= 4);
    checkNoStars(QUEUES_LESSON.whyItMatters[lang], `whyItMatters.${lang}`);
    QUEUES_LESSON.hints.forEach((h, i) => checkNoStars(h[lang], `hints[${i}].${lang}`));

    const raw = fs.readFileSync(
      path.join(ROOT, `src/locales/${lang}/modules.json`),
      "utf8"
    );
    const json = JSON.parse(raw);
    assert.ok(
      json.dsaHub?.queuesLesson?.visualizer?.modes?.circular,
      `Missing queuesLesson keys in ${lang}/modules.json`
    );
  }

  for (const ex of QUEUES_LESSON.exercises) {
    assert.ok(ex.correctIndex >= 0 && ex.correctIndex < ex.options.length);
    for (const lang of ["uz", "ru", "en"]) {
      assert.ok(ex.reasoningSteps[lang].length >= 3);
      checkNoStars(ex.explanation[lang], `${ex.id}.explanation.${lang}`);
    }
  }

  for (const q of QUEUES_LESSON.quiz) {
    assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
    for (const lang of ["uz", "ru", "en"]) {
      checkNoStars(q.prompt[lang], `${q.id}.prompt.${lang}`);
      checkNoStars(q.explanation[lang], `${q.id}.explanation.${lang}`);
    }
  }
});

test("Queue visualizer handles empty, full, single-element, wraparound, negs/dups, and deque ends", () => {
  // 1. Circular wraparound: front=2, size=3 on cap=5 -> enqueue writes index 0!
  const wrapInit = buildInitialQueueState("wraparound", "circular");
  assert.equal(wrapInit.capacity, CIRCULAR_CAPACITY);
  const wrapSteps = buildQueueOperationTrace("enqueue", "circular", wrapInit, { value: 55 });
  assert.equal(wrapSteps[0].statusTag, "wrapped");
  const wrapLast = wrapSteps[wrapSteps.length - 1];
  assert.equal(wrapLast.slots[0], 55);
  assert.equal(wrapLast.size, 4);
  assert.equal(wrapLast.rear, 1);

  // Fill remaining slot -> full!
  const fullState = {
    slots: wrapLast.slots,
    front: wrapLast.front,
    rear: wrapLast.rear,
    size: wrapLast.size,
    capacity: wrapLast.capacity,
  };
  const stepFull = buildQueueOperationTrace("enqueue", "circular", fullState, { value: 99 });
  const filledState = stepFull[stepFull.length - 1];
  assert.equal(filledState.size, CIRCULAR_CAPACITY);
  assert.equal(filledState.statusTag, "full");

  // Overflow check when full
  const overflowSteps = buildQueueOperationTrace("enqueue", "circular", {
    slots: filledState.slots,
    front: filledState.front,
    rear: filledState.rear,
    size: filledState.size,
    capacity: filledState.capacity,
  }, { value: 100 });
  assert.equal(overflowSteps[0].statusTag, "full");
  assert.equal(overflowSteps[0].size, CIRCULAR_CAPACITY);

  // Empty dequeue check in circular & simple modes
  for (const m of ["simple", "circular", "deque"]) {
    const emptyInit = buildInitialQueueState("empty", m);
    const deqEmpty = buildQueueOperationTrace("dequeue", m, emptyInit);
    assert.equal(deqEmpty[deqEmpty.length - 1].statusTag, "empty");
    assert.ok(deqEmpty[deqEmpty.length - 1].returnValue?.includes("None"));
  }

  // Single-element drain to empty
  const singleInit = buildInitialQueueState("single", "simple");
  const drainSteps = buildQueueOperationTrace("dequeue", "simple", singleInit);
  assert.equal(drainSteps[drainSteps.length - 1].returnValue, "42");
  assert.equal(drainSteps[drainSteps.length - 1].size, 0);

  // Deque operations on both ends (push-front negative & pop-back duplicate)
  const dupNegInit = buildInitialQueueState("duplicatesNegs", "deque");
  const pf = buildQueueOperationTrace("push-front", "deque", dupNegInit, { value: -99 });
  assert.deepEqual(pf[pf.length - 1].slots, [-99, -5, 12, -5, 0]);
  const pb = buildQueueOperationTrace("pop-back", "deque", dupNegInit);
  assert.equal(pb[pb.length - 1].returnValue, "0");
  assert.deepEqual(pb[pb.length - 1].slots, [-5, 12, -5]);

  // Line range & localization parity
  for (const mode of ["simple", "circular", "deque"]) {
    const opsForMode =
      mode === "deque"
        ? ["enqueue", "push-front", "dequeue", "pop-back", "peek"]
        : ["enqueue", "dequeue", "peek"];
    for (const op of opsForMode) {
      const init = buildInitialQueueState("standard", mode);
      const trace = buildQueueOperationTrace(op, mode, init, { value: 77 });
      const maxLine = QUEUE_OPERATIONS[op].codeLinesByMode[mode].length;
      for (const s of trace) {
        assert.ok(s.activeLine >= 1 && s.activeLine <= maxLine);
        for (const lang of ["uz", "ru", "en"]) {
          assert.ok(s.explanation[lang].trim().length > 0);
        }
      }
    }
  }
});

test("DSA roadmap activates Graph Representation, BFS, DFS, and Topological Sort while preserving shortest paths", () => {
  const graphsStage = DSA_ROADMAP.find((s) => s.id === "graphs");
  assert.ok(graphsStage, "Missing graphs stage");

  const graphRep = graphsStage.topics.find((t) => t.id === "graph-representation");
  assert.ok(graphRep);
  assert.equal(graphRep.isPlanned, false);
  assert.equal(graphRep.lessonSlug, "graphs-foundations");
  assert.equal(graphRep.lessonHref, "/dsa/lessons/graphs-foundations");

  for (const id of ["bfs", "dfs"]) {
    const topic = graphsStage.topics.find((t) => t.id === id);
    assert.ok(topic);
    assert.equal(topic.isPlanned, false);
    assert.equal(topic.lessonSlug, "graphs-foundations");
    assert.equal(topic.lessonHref, "/dsa/lessons/graphs-foundations#traversals");
    assert.equal(topic.visualizerHref, "/dsa?tab=pathfinding#visualizer");
  }

  const sp = graphsStage.topics.find((t) => t.id === "shortest-paths");
  assert.ok(sp);
  assert.equal(sp.isPlanned, false);
  assert.equal(sp.visualizerHref, "/dsa?tab=pathfinding#visualizer");
});

test("Graphs lesson content, hints, exercises, quiz, and localization are complete", () => {
  assert.equal(GRAPHS_LESSON.slug, "graphs-foundations");
  assert.equal(GRAPHS_LESSON.fundamentals.concepts.length, 4);
  assert.ok(GRAPHS_LESSON.hints.length >= 3);
  assert.ok(GRAPHS_LESSON.exercises.length >= 3);
  assert.ok(GRAPHS_LESSON.quiz.length >= 5);

  const checkNoStars = (s, ctx) => assert.ok(!s.includes("**"), `Literal ** in ${ctx}`);

  for (const lang of ["uz", "ru", "en"]) {
    assert.ok(GRAPHS_LESSON.title[lang].trim().length > 0);
    assert.ok(GRAPHS_LESSON.subtitle[lang].trim().length > 0);
    assert.ok(GRAPHS_LESSON.objectives[lang].length >= 4);
    checkNoStars(GRAPHS_LESSON.whyItMatters[lang], `whyItMatters.${lang}`);
    GRAPHS_LESSON.hints.forEach((h, i) => checkNoStars(h[lang], `hints[${i}].${lang}`));

    const raw = fs.readFileSync(
      path.join(ROOT, `src/locales/${lang}/modules.json`),
      "utf8"
    );
    const json = JSON.parse(raw);
    assert.ok(
      json.dsaHub?.graphsLesson?.visualizer?.algos?.["bfs-shortest-path"],
      `Missing graphsLesson keys in ${lang}/modules.json`
    );
  }

  for (const ex of GRAPHS_LESSON.exercises) {
    assert.ok(ex.correctIndex >= 0 && ex.correctIndex < ex.options.length);
    for (const lang of ["uz", "ru", "en"]) {
      assert.ok(ex.reasoningSteps[lang].length >= 3);
      checkNoStars(ex.explanation[lang], `${ex.id}.explanation.${lang}`);
    }
  }

  for (const q of GRAPHS_LESSON.quiz) {
    assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
    for (const lang of ["uz", "ru", "en"]) {
      checkNoStars(q.prompt[lang], `${q.id}.prompt.${lang}`);
      checkNoStars(q.explanation[lang], `${q.id}.explanation.${lang}`);
    }
  }
});

test("Graph visualizer traces handle cycles, directed/undirected, disconnected, isolated, single, empty, and shortest path", () => {
  // 1. Connected cyclic graph: BFS order & unweighted shortest path A -> F
  const cyc = buildPresetGraph("connected-cycle");
  const bfsCyc = buildGraphAlgorithmTrace("bfs", cyc.graph, false, "A");
  assert.deepEqual(bfsCyc[bfsCyc.length - 1].traversalOrder, ["A", "B", "C", "D", "F", "E"]);

  const sp = buildGraphAlgorithmTrace("bfs-shortest-path", cyc.graph, false, "A", "F");
  const spLast = sp[sp.length - 1];
  assert.deepEqual(spLast.pathVertices, ["A", "C", "F"]);
  assert.equal(spLast.pathEdges.length, 2);

  // Recursive & Iterative DFS visit all 6 without infinite loop
  for (const dfsAlgo of ["dfs-recursive", "dfs-iterative"]) {
    const dfsSteps = buildGraphAlgorithmTrace(dfsAlgo, cyc.graph, false, "A");
    const ord = dfsSteps[dfsSteps.length - 1].traversalOrder;
    assert.equal(ord.length, 6);
    assert.equal(new Set(ord).size, 6);
  }

  // 2. Disconnected graph with isolated vertex F: A only reaches {A, B, C}; path A -> F is unreachable
  const disc = buildPresetGraph("disconnected");
  const bfsDisc = buildGraphAlgorithmTrace("bfs", disc.graph, false, "A");
  assert.deepEqual(bfsDisc[bfsDisc.length - 1].traversalOrder, ["A", "B", "C"]);
  const spUnreach = buildGraphAlgorithmTrace("bfs-shortest-path", disc.graph, false, "A", "F");
  assert.deepEqual(spUnreach[spUnreach.length - 1].pathVertices, []);

  // 3. Directed mode respects edge direction (F has out-degree 0 in dag-weighted)
  const dag = buildPresetGraph("dag-weighted");
  const adjDir = buildAdjacencyList(dag.graph, true);
  assert.equal(adjDir.F.length, 0);
  const bfsFromF = buildGraphAlgorithmTrace("bfs", dag.graph, true, "F");
  assert.deepEqual(bfsFromF[bfsFromF.length - 1].traversalOrder, ["F"]);

  // 4. Single & empty graphs
  const single = buildPresetGraph("single");
  const bfsSingle = buildGraphAlgorithmTrace("bfs", single.graph, false, "A");
  assert.deepEqual(bfsSingle[bfsSingle.length - 1].traversalOrder, ["A"]);

  const empty = buildPresetGraph("empty");
  const bfsEmpty = buildGraphAlgorithmTrace("bfs", empty.graph, false, "");
  assert.deepEqual(bfsEmpty[0].traversalOrder, []);

  // 5. Line range & localized explanations for every algorithm
  for (const algo of Object.keys(GRAPH_ALGORITHMS)) {
    const trace = buildGraphAlgorithmTrace(algo, cyc.graph, false, "A", "F");
    const maxLine = GRAPH_ALGORITHMS[algo].codeLines.length;
    for (const step of trace) {
      assert.ok(step.activeLine >= 1 && step.activeLine <= maxLine);
      for (const lang of ["uz", "ru", "en"]) {
        assert.ok(step.explanation[lang].trim().length > 0);
      }
    }
  }
});

test("DSA roadmap activates Topological Sorting and preserves other stages", () => {
  const graphsStage = DSA_ROADMAP.find((s) => s.id === "graphs");
  const topo = graphsStage?.topics.find((t) => t.id === "topological-sorting");
  assert.ok(topo, "Missing topological-sorting topic");
  assert.equal(topo.isPlanned, false);
  assert.equal(topo.lessonSlug, "topological-sorting");
  assert.equal(topo.lessonHref, "/dsa/lessons/topological-sorting");

  const techStage = DSA_ROADMAP.find((s) => s.id === "techniques");
  assert.equal(techStage?.topics.find((t) => t.id === "backtracking")?.isPlanned, true);
  assert.equal(techStage?.topics.find((t) => t.id === "greedy-algorithms")?.isPlanned, false);
});

test("Topological Sorting lesson content, hints, exercises, quiz, and localization are complete", () => {
  assert.equal(TOPOLOGICAL_SORTING_LESSON.slug, "topological-sorting");
  assert.equal(TOPOLOGICAL_SORTING_LESSON.fundamentals.concepts.length, 4);
  assert.equal(TOPOLOGICAL_SORTING_LESSON.algorithms.snippets.length, 2);
  assert.ok(TOPOLOGICAL_SORTING_LESSON.hints.length >= 3);
  assert.ok(TOPOLOGICAL_SORTING_LESSON.exercises.length >= 3);
  assert.ok(TOPOLOGICAL_SORTING_LESSON.quiz.length >= 5);

  for (const lang of ["uz", "ru", "en"]) {
    assert.ok(TOPOLOGICAL_SORTING_LESSON.title[lang].trim().length > 0);
    assert.ok(TOPOLOGICAL_SORTING_LESSON.subtitle[lang].trim().length > 0);
    assert.ok(TOPOLOGICAL_SORTING_LESSON.objectives[lang].length >= 3);
    assert.ok(TOPOLOGICAL_SORTING_LESSON.fundamentals.workedExampleSteps[lang].length >= 4);
    for (const h of TOPOLOGICAL_SORTING_LESSON.hints) {
      assert.ok(h[lang].trim().length > 0);
    }
    for (const ex of TOPOLOGICAL_SORTING_LESSON.exercises) {
      assert.ok(ex.title[lang].trim().length > 0);
      assert.ok(ex.reasoningSteps[lang].length >= 3);
      assert.ok(ex.options.length >= 3);
      assert.ok(ex.explanation[lang].trim().length > 0);
    }
    for (const q of TOPOLOGICAL_SORTING_LESSON.quiz) {
      assert.ok(q.prompt[lang].trim().length > 0);
      assert.equal(q.options.length, 4);
      assert.ok(q.explanation[lang].trim().length > 0);
    }
  }

  for (const lang of ["uz", "ru", "en"]) {
    const raw = JSON.parse(
      fs.readFileSync(path.join(ROOT, "src", "locales", lang, "modules.json"), "utf8")
    );
    const tl = raw.dsaHub.topoLesson;
    assert.ok(tl, `Missing dsaHub.topoLesson in ${lang}`);
    assert.ok(tl.shortTitle && tl.exercisesTitle && tl.visualizer.title);
    for (const key of ["simple-dag", "complex-dag", "disconnected-dag", "cyclic-graph", "single", "empty"]) {
      assert.ok(tl.visualizer.presets[key], `Missing preset ${key} in ${lang}`);
    }
    assert.ok(tl.visualizer.algos.kahn && tl.visualizer.algos["dfs-topo"]);
  }
});

test("DAG visualizer handles valid DAGs, multiple valid orderings, cycles, disconnected, single, and empty graphs", () => {
  function assertValidTopologicalOrder(graph, order) {
    assert.equal(order.length, graph.vertices.length);
    assert.equal(new Set(order).size, graph.vertices.length);
    const pos = new Map(order.map((id, i) => [id, i]));
    for (const e of graph.edges) {
      assert.ok(
        pos.get(e.from) < pos.get(e.to),
        `Expected ${e.from} before ${e.to} in [${order.join(", ")}]`
      );
    }
  }

  // 1. All valid DAG presets satisfy edge orientation constraints in both Kahn and DFS
  for (const preset of ["simple-dag", "complex-dag", "disconnected-dag"]) {
    const g = buildDagPreset(preset);
    for (const algo of ["kahn", "dfs-topo"]) {
      const steps = buildDagAlgorithmTrace(algo, g);
      const last = steps[steps.length - 1];
      assert.equal(last.cycleDetected, false);
      assertValidTopologicalOrder(g, last.order);
    }
  }

  // 2. Diamond DAG exposes multiple valid topological orderings
  const diamond = buildDagPreset("simple-dag");
  const kahnSteps = buildDagAlgorithmTrace("kahn", diamond);
  const kahnOrder = kahnSteps[kahnSteps.length - 1].order;
  const alt = computeAlternativeTopologicalOrder(diamond, kahnOrder);
  assert.ok(alt, "Expected distinct alternative ordering on diamond DAG");
  assertValidTopologicalOrder(diamond, alt);

  // 3. Cyclic graph blocks ordering and flags exact cycle
  const cyc = buildDagPreset("cyclic-graph");
  for (const algo of ["kahn", "dfs-topo"]) {
    const steps = buildDagAlgorithmTrace(algo, cyc);
    const last = steps[steps.length - 1];
    assert.equal(last.cycleDetected, true);
    assert.ok(last.cycleVertices.length >= 2);
  }

  // 4. Single & empty graphs
  const single = buildDagPreset("single");
  const singleKahn = buildDagAlgorithmTrace("kahn", single);
  assert.deepEqual(singleKahn[singleKahn.length - 1].order, ["A"]);

  const empty = buildDagPreset("empty");
  const emptyDfs = buildDagAlgorithmTrace("dfs-topo", empty);
  assert.deepEqual(emptyDfs[0].order, []);

  // 5. Line range & localized explanations
  for (const algo of Object.keys(DAG_ALGORITHMS)) {
    const trace = buildDagAlgorithmTrace(algo, cyc);
    const maxIdx = DAG_ALGORITHMS[algo].codeLines.length - 1;
    for (const step of trace) {
      assert.ok(step.codeLine >= 0 && step.codeLine <= maxIdx);
      for (const lang of ["uz", "ru", "en"]) {
        assert.ok(step.explanation[lang].trim().length > 0);
      }
    }
  }
});

test("DSA roadmap connects Shortest Paths lesson and preserves visualizer & planned topics", () => {
  const graphsStage = DSA_ROADMAP.find((s) => s.id === "graphs");
  const sp = graphsStage?.topics.find((t) => t.id === "shortest-paths");
  assert.ok(sp, "Missing shortest-paths topic");
  assert.equal(sp.isPlanned, false);
  assert.equal(sp.lessonSlug, "shortest-paths");
  assert.equal(sp.lessonHref, "/dsa/lessons/shortest-paths");
  assert.equal(sp.visualizerHref, "/dsa?tab=pathfinding#visualizer");

  const topo = graphsStage?.topics.find((t) => t.id === "topological-sorting");
  assert.equal(topo?.isPlanned, false);
  assert.equal(topo?.lessonSlug, "topological-sorting");

  const techStage = DSA_ROADMAP.find((s) => s.id === "techniques");
  assert.equal(techStage?.topics.find((t) => t.id === "backtracking")?.isPlanned, true);
});

test("Shortest Paths lesson content, hints, exercises, quiz, and localization are complete", () => {
  assert.equal(SHORTEST_PATHS_LESSON.slug, "shortest-paths");
  assert.equal(SHORTEST_PATHS_LESSON.fundamentals.concepts.length, 4);
  assert.equal(SHORTEST_PATHS_LESSON.algorithms.snippets.length, 2);
  assert.ok(SHORTEST_PATHS_LESSON.hints.length >= 3);
  assert.ok(SHORTEST_PATHS_LESSON.exercises.length >= 3);
  assert.ok(SHORTEST_PATHS_LESSON.quiz.length >= 5);

  for (const lang of ["uz", "ru", "en"]) {
    assert.ok(SHORTEST_PATHS_LESSON.title[lang].trim().length > 0);
    assert.ok(SHORTEST_PATHS_LESSON.subtitle[lang].trim().length > 0);
    assert.ok(SHORTEST_PATHS_LESSON.objectives[lang].length >= 3);
    assert.ok(SHORTEST_PATHS_LESSON.fundamentals.workedExampleSteps[lang].length >= 4);
    for (const h of SHORTEST_PATHS_LESSON.hints) {
      assert.ok(h[lang].trim().length > 0);
    }
    for (const ex of SHORTEST_PATHS_LESSON.exercises) {
      assert.ok(ex.title[lang].trim().length > 0);
      assert.ok(ex.reasoningSteps[lang].length >= 3);
      assert.ok(ex.options.length >= 3);
      assert.ok(ex.explanation[lang].trim().length > 0);
    }
    for (const q of SHORTEST_PATHS_LESSON.quiz) {
      assert.ok(q.prompt[lang].trim().length > 0);
      assert.equal(q.options.length, 4);
      assert.ok(q.explanation[lang].trim().length > 0);
    }

    const raw = JSON.parse(
      fs.readFileSync(path.join(ROOT, "src", "locales", lang, "modules.json"), "utf8")
    );
    const spl = raw.dsaHub.shortestPathsLesson;
    assert.ok(spl, `Missing dsaHub.shortestPathsLesson in ${lang}`);
    assert.ok(spl.shortTitle && spl.exercisesTitle && spl.visualizer.title);
    for (const key of [
      "positive-weighted",
      "negative-no-cycle",
      "disconnected",
      "negative-cycle",
      "single",
      "empty",
    ]) {
      assert.ok(spl.visualizer.presets[key], `Missing preset ${key} in ${lang}`);
    }
    assert.ok(spl.visualizer.algos.dijkstra && spl.visualizer.algos["bellman-ford"]);
  }
});

test("Shortest Path visualizer traces cover Dijkstra, Bellman-Ford, negative-edge guard, cycles, unreachable, single, and empty", () => {
  // 1. Positive weighted preset (cost A->F = 8, stale heap entry on B)
  const pos = buildShortestPathPreset("positive-weighted");
  const dPos = buildShortestPathTrace("dijkstra", pos.graph, pos.defaultDirected, "A", "F");
  const bfPos = buildShortestPathTrace("bellman-ford", pos.graph, pos.defaultDirected, "A", "F");
  assert.equal(dPos[dPos.length - 1].dijkstraBlocked, false);
  assert.equal(dPos[dPos.length - 1].distances.F, 8);
  assert.equal(bfPos[bfPos.length - 1].distances.F, 8);
  assert.ok(
    dPos.some((s) => s.pqSnapshot.some((e) => e.stale)),
    "Expected stale heap entry during Dijkstra relaxation on positive-weighted preset"
  );

  // 2. Negative edge without cycle: Dijkstra blocked, Bellman-Ford finds A->B->C->D->E = 4
  const negNoCyc = buildShortestPathPreset("negative-no-cycle");
  const dNeg = buildShortestPathTrace("dijkstra", negNoCyc.graph, true, "A", "E");
  assert.equal(dNeg.length, 1);
  assert.equal(dNeg[0].dijkstraBlocked, true);
  assert.deepEqual(dNeg[0].pathVertices, []);

  const bfNeg = buildShortestPathTrace("bellman-ford", negNoCyc.graph, true, "A", "E");
  const bfNegLast = bfNeg[bfNeg.length - 1];
  assert.equal(bfNegLast.negativeCycleDetected, false);
  assert.equal(bfNegLast.distances.E, 4);
  assert.deepEqual(bfNegLast.pathVertices, ["A", "B", "C", "D", "E"]);

  // 3. Negative cycle preset: Bellman-Ford catches cycle on Pass V
  const negCyc = buildShortestPathPreset("negative-cycle");
  const bfCyc = buildShortestPathTrace("bellman-ford", negCyc.graph, true, "A", "E");
  assert.equal(bfCyc[bfCyc.length - 1].negativeCycleDetected, true);
  assert.ok(bfCyc[bfCyc.length - 1].cycleVertices.length >= 2);

  // 4. Disconnected unreachable target
  const disc = buildShortestPathPreset("disconnected");
  const dDisc = buildShortestPathTrace("dijkstra", disc.graph, true, "A", "F");
  assert.equal(dDisc[dDisc.length - 1].distances.F, null);
  assert.deepEqual(dDisc[dDisc.length - 1].pathVertices, []);

  // 5. Single & Empty
  const single = buildShortestPathPreset("single");
  const dSingle = buildShortestPathTrace("dijkstra", single.graph, true, "A", "A");
  assert.deepEqual(dSingle[dSingle.length - 1].pathVertices, ["A"]);
  assert.equal(dSingle[dSingle.length - 1].distances.A, 0);

  const empty = buildShortestPathPreset("empty");
  const bfEmpty = buildShortestPathTrace("bellman-ford", empty.graph, true, "", "");
  assert.deepEqual(bfEmpty[0].pathVertices, []);

  // 6. Code line bounds and non-empty localization across all steps
  for (const algo of Object.keys(SHORTEST_PATH_ALGORITHMS)) {
    const trace = buildShortestPathTrace(algo, pos.graph, true, "A", "F");
    const maxIdx = SHORTEST_PATH_ALGORITHMS[algo].codeLines.length - 1;
    for (const s of trace) {
      assert.ok(s.codeLine >= 0 && s.codeLine <= maxIdx);
      for (const lang of ["uz", "ru", "en"]) {
        assert.ok(s.explanation[lang].trim().length > 0);
      }
    }
  }
});

test("DSA roadmap integrates Minimum Spanning Trees under graphs and preserves planned techniques", () => {
  const graphsStage = DSA_ROADMAP.find((s) => s.id === "graphs");
  const mst = graphsStage?.topics.find((t) => t.id === "minimum-spanning-trees");
  assert.ok(mst, "Missing minimum-spanning-trees topic");
  assert.equal(mst.isPlanned, false);
  assert.equal(mst.lessonSlug, "minimum-spanning-trees");
  assert.equal(mst.lessonHref, "/dsa/lessons/minimum-spanning-trees");

  const sp = graphsStage?.topics.find((t) => t.id === "shortest-paths");
  assert.equal(sp?.lessonSlug, "shortest-paths");
  const topo = graphsStage?.topics.find((t) => t.id === "topological-sorting");
  assert.equal(topo?.lessonSlug, "topological-sorting");

  const techStage = DSA_ROADMAP.find((s) => s.id === "techniques");
  assert.equal(techStage?.topics.find((t) => t.id === "backtracking")?.isPlanned, true);
});

test("MST lesson content, hints, exercises, quiz, and localization are complete", () => {
  assert.equal(MST_LESSON.slug, "minimum-spanning-trees");
  assert.equal(MST_LESSON.fundamentals.concepts.length, 4);
  assert.equal(MST_LESSON.algorithms.snippets.length, 2);
  assert.ok(MST_LESSON.hints.length >= 3);
  assert.ok(MST_LESSON.exercises.length >= 3);
  assert.ok(MST_LESSON.quiz.length >= 5);

  for (const lang of ["uz", "ru", "en"]) {
    assert.ok(MST_LESSON.title[lang].trim().length > 0);
    assert.ok(MST_LESSON.subtitle[lang].trim().length > 0);
    assert.ok(MST_LESSON.objectives[lang].length >= 3);
    for (const h of MST_LESSON.hints) {
      assert.ok(h[lang].trim().length > 0);
    }
    for (const ex of MST_LESSON.exercises) {
      assert.ok(ex.title[lang].trim().length > 0);
      assert.ok(ex.reasoningSteps[lang].length >= 3);
      assert.ok(ex.options.length >= 3);
      assert.ok(ex.explanation[lang].trim().length > 0);
    }
    for (const q of MST_LESSON.quiz) {
      assert.ok(q.prompt[lang].trim().length > 0);
      assert.equal(q.options.length, 4);
      assert.ok(q.explanation[lang].trim().length > 0);
    }

    const raw = JSON.parse(
      fs.readFileSync(path.join(ROOT, "src", "locales", lang, "modules.json"), "utf8")
    );
    assert.ok(raw.dsaHub.topics["minimum-spanning-trees"]?.title, `Missing topic title in ${lang}`);
    const ml = raw.dsaHub.mstLesson;
    assert.ok(ml, `Missing dsaHub.mstLesson in ${lang}`);
    assert.ok(ml.shortTitle && ml.exercisesTitle && ml.visualizer.title);
    for (const key of [
      "simple-connected",
      "dense-graph",
      "equal-weights",
      "disconnected",
      "single",
      "empty",
    ]) {
      assert.ok(ml.visualizer.presets[key], `Missing preset ${key} in ${lang}`);
    }
    assert.ok(ml.visualizer.algos.prim && ml.visualizer.algos.kruskal);
  }
});

test("MST visualizer traces match Prim & Kruskal optimal weights across connected, dense, equal ties, forests, single, and empty", () => {
  for (const preset of ["simple-connected", "dense-graph"]) {
    const p = buildMstPreset(preset);
    const primSteps = buildMstTrace("prim", p.graph, p.defaultStart);
    const kruskalSteps = buildMstTrace("kruskal", p.graph, p.defaultStart);
    const primLast = primSteps[primSteps.length - 1];
    const kruskalLast = kruskalSteps[kruskalSteps.length - 1];

    assert.equal(primLast.isForest, false);
    assert.equal(primLast.mstEdges.length, p.graph.vertices.length - 1);
    assert.equal(kruskalLast.mstEdges.length, p.graph.vertices.length - 1);
    assert.equal(primLast.totalWeight, kruskalLast.totalWeight);
    assert.ok(primLast.rejectedEdges.length > 0 || kruskalLast.rejectedEdges.length > 0);
  }

  // Equal weights tie detection
  const eq = buildMstPreset("equal-weights");
  assert.equal(hasAlternativeMstTie(eq.graph), true);
  const primEq = buildMstTrace("prim", eq.graph, "A");
  const kruskalEq = buildMstTrace("kruskal", eq.graph, "A");
  assert.equal(primEq[primEq.length - 1].totalWeight, 12);
  assert.equal(kruskalEq[kruskalEq.length - 1].totalWeight, 12);

  // Disconnected forest (V = 6, C = 3 -> 3 edges total, weight 2+3+4 = 9)
  const disc = buildMstPreset("disconnected");
  const primDisc = buildMstTrace("prim", disc.graph, "A");
  const kruskalDisc = buildMstTrace("kruskal", disc.graph, "A");
  for (const steps of [primDisc, kruskalDisc]) {
    const last = steps[steps.length - 1];
    assert.equal(last.isForest, true);
    assert.equal(last.componentCount, 3);
    assert.equal(last.mstEdges.length, 3);
    assert.equal(last.totalWeight, 9);
  }

  // Single & Empty
  const single = buildMstPreset("single");
  const primSingle = buildMstTrace("prim", single.graph, "A");
  assert.equal(primSingle[primSingle.length - 1].totalWeight, 0);
  assert.equal(primSingle[primSingle.length - 1].mstEdges.length, 0);

  const empty = buildMstPreset("empty");
  const kruskalEmpty = buildMstTrace("kruskal", empty.graph, "");
  assert.equal(kruskalEmpty[0].totalWeight, 0);

  // Line bounds & localized explanations
  const simple = buildMstPreset("simple-connected");
  for (const algo of Object.keys(MST_ALGORITHMS)) {
    const trace = buildMstTrace(algo, simple.graph, "A");
    const maxIdx = MST_ALGORITHMS[algo].codeLines.length - 1;
    for (const s of trace) {
      assert.ok(s.codeLine >= 0 && s.codeLine <= maxIdx);
      for (const lang of ["uz", "ru", "en"]) {
        assert.ok(s.explanation[lang].trim().length > 0);
      }
    }
  }
});

test("DSA roadmap activates Greedy Algorithms while keeping Backtracking planned", () => {
  const techStage = DSA_ROADMAP.find((s) => s.id === "techniques");
  const greedy = techStage?.topics.find((t) => t.id === "greedy-algorithms");
  assert.ok(greedy, "Missing greedy-algorithms topic");
  assert.equal(greedy.isPlanned, false);
  assert.equal(greedy.lessonSlug, "greedy-algorithms");
  assert.equal(greedy.lessonHref, "/dsa/lessons/greedy-algorithms");

  assert.equal(techStage?.topics.find((t) => t.id === "backtracking")?.isPlanned, true);
});

test("Greedy Algorithms lesson content, hints, exercises, quiz, and localization are complete", () => {
  assert.equal(GREEDY_LESSON.slug, "greedy-algorithms");
  assert.equal(GREEDY_LESSON.fundamentals.concepts.length, 4);
  assert.equal(GREEDY_LESSON.algorithms.snippets.length, 2);
  assert.ok(GREEDY_LESSON.hints.length >= 3);
  assert.ok(GREEDY_LESSON.exercises.length >= 3);
  assert.ok(GREEDY_LESSON.quiz.length >= 5);

  for (const lang of ["uz", "ru", "en"]) {
    assert.ok(GREEDY_LESSON.title[lang].trim().length > 0);
    assert.ok(GREEDY_LESSON.subtitle[lang].trim().length > 0);
    for (const ex of GREEDY_LESSON.exercises) {
      assert.ok(ex.title[lang].trim().length > 0);
      assert.ok(ex.reasoningSteps[lang].length >= 3);
      assert.ok(ex.explanation[lang].trim().length > 0);
    }
    for (const q of GREEDY_LESSON.quiz) {
      assert.ok(q.prompt[lang].trim().length > 0);
      assert.equal(q.options.length, 4);
      assert.ok(q.explanation[lang].trim().length > 0);
    }

    const raw = JSON.parse(
      fs.readFileSync(path.join(ROOT, "src", "locales", lang, "modules.json"), "utf8")
    );
    const gl = raw.dsaHub.greedyLesson;
    assert.ok(gl && gl.shortTitle && gl.exercisesTitle && gl.visualizer.title);
    assert.ok(gl.visualizer.modes.activity && gl.visualizer.modes.knapsack);
  }
});

test("Greedy visualizer traces produce valid Activity Selection and Fractional Knapsack steps", () => {
  const stdAct = buildActivityTrace(getActivityPreset("standard"));
  const stdLast = stdAct[stdAct.length - 1];
  assert.deepEqual(stdLast.selectedIds, ["B", "E", "F"]);

  const trapAct = buildActivityTrace(getActivityPreset("overlap-trap"));
  assert.deepEqual(trapAct[trapAct.length - 1].selectedIds, ["B", "D", "E"]);

  const cap50 = getKnapsackPreset("cap-50");
  const kSteps = buildKnapsackTrace(cap50.capacity, cap50.items);
  assert.equal(kSteps[kSteps.length - 1].totalValue, 240);

  const kZero = buildKnapsackTrace(0, cap50.items);
  assert.equal(kZero[0].totalValue, 0);

  for (const s of stdAct) {
    assert.ok(s.codeLine >= 0 && s.codeLine < GREEDY_VIS_CODE.activity.length);
  }
  for (const s of kSteps) {
    assert.ok(s.codeLine >= 0 && s.codeLine < GREEDY_VIS_CODE.knapsack.length);
  }
});
