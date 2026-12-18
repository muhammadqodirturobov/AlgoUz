import type { LocalizedText } from "../practice/types";

export interface TreeTermItem {
  term: LocalizedText;
  definition: LocalizedText;
  example: LocalizedText;
}

export interface TreeTypeCard {
  id: "full" | "complete" | "balanced" | "skewed";
  title: LocalizedText;
  rule: LocalizedText;
  takeaway: LocalizedText;
}

export interface RepresentationRow {
  aspect: LocalizedText;
  arrayRep: LocalizedText;
  nodeRep: LocalizedText;
}

export interface BstOperationGuide {
  id: "search" | "insert" | "delete-leaf" | "delete-one" | "delete-two" | "minmax";
  title: LocalizedText;
  summary: LocalizedText;
  steps: { uz: string[]; ru: string[]; en: string[] };
  code: string;
}

export interface TraversalGuideItem {
  id: "preorder" | "inorder" | "postorder" | "level-order";
  name: LocalizedText;
  orderRule: LocalizedText;
  dataStructure: LocalizedText;
  useCase: LocalizedText;
  code: string;
}

export interface TreeComplexityRow {
  operation: LocalizedText;
  balancedBst: string;
  skewedBst: string;
  space: string;
  note: LocalizedText;
}

export interface TreeCodeExercise {
  id: string;
  title: LocalizedText;
  code: string;
  reasoningSteps: { uz: string[]; ru: string[]; en: string[] };
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface TreeQuizQuestion {
  id: string;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface TreeUseCaseItem {
  title: LocalizedText;
  whyTree: LocalizedText;
}

export interface BinaryTreesLessonContent {
  slug: string;
  estimatedMinutes: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  objectives: { uz: string[]; ru: string[]; en: string[] };
  whyItMatters: LocalizedText;
  fundamentals: {
    heading: LocalizedText;
    lead: LocalizedText;
    termsHeading: LocalizedText;
    terms: TreeTermItem[];
    propertiesHeading: LocalizedText;
    properties: { uz: string[]; ru: string[]; en: string[] };
    typesHeading: LocalizedText;
    types: TreeTypeCard[];
    repHeading: LocalizedText;
    repLead: LocalizedText;
    repRows: RepresentationRow[];
    nodeCodeTitle: LocalizedText;
    nodeCode: string;
    arrayCodeTitle: LocalizedText;
    arrayCode: string;
  };
  bst: {
    heading: LocalizedText;
    subtitle: LocalizedText;
    invariantTitle: LocalizedText;
    invariantBody: LocalizedText;
    invariantTrap: LocalizedText;
    inorderSortedNote: LocalizedText;
    operations: BstOperationGuide[];
  };
  traversals: {
    heading: LocalizedText;
    subtitle: LocalizedText;
    items: TraversalGuideItem[];
  };
  complexity: {
    heading: LocalizedText;
    subtitle: LocalizedText;
    stackCaveatTitle: LocalizedText;
    stackCaveatBody: LocalizedText;
    rows: TreeComplexityRow[];
    useCasesHeading: LocalizedText;
    useCases: TreeUseCaseItem[];
  };
  exercises: TreeCodeExercise[];
  quiz: TreeQuizQuestion[];
}

export const BINARY_TREES_LESSON: BinaryTreesLessonContent = {
  slug: "binary-trees",
  estimatedMinutes: 50,
  title: {
    uz: "Ikkilik daraxtlar va BST asoslari",
    ru: "Бинарные деревья и BST: основы",
    en: "Binary Trees & BST Foundations",
  },
  subtitle: {
    uz: "Iyerarxik tugunlar, chuqurlik/balandlik, Preorder/Inorder/Postorder/BFS aylanishlar va muvozanatli BST murakkabligi.",
    ru: "Иерархия узлов, глубина и высота, обходы Preorder/Inorder/Postorder/BFS и инвариант бинарного дерева поиска.",
    en: "Master tree anatomy, binary tree types, BFS/DFS traversals, the BST ordering invariant, and balanced vs skewed complexity.",
  },
  objectives: {
    uz: [
      "Ildiz (`root`), ota-ona (`parent`), farzand (`child`), barg (`leaf`), chuqurlik (`depth`) va balandlik (`height`) tushunchalarini ajratish",
      "To'liq (`full`), tugallangan (`complete`), muvozanatli (`balanced`) va og'gan (`skewed`) ikkilik daraxtlarni farqlash",
      "BST tartib invarianti (`left < root < right`) yordamida qidirish, qo'shish va barcha 3 ta o'chirish holatini tushunish",
      "Preorder, Inorder, Postorder va Level-order (BFS) aylanishlarini qo'lda va kodda kuzatish",
    ],
    ru: [
      "Различать корень (`root`), родителя, потомков, листья (`leaf`), глубину (`depth`) и высоту (`height`) дерева",
      "Отличать полное (`full`), завершённое (`complete`), сбалансированное (`balanced`) и вырожденное (`skewed`) деревья",
      "Применять инвариант BST (`left < root < right`) для поиска, вставки и всех 3 случаев удаления узлов",
      "Уверенно выполнять обходы Preorder, Inorder, Postorder и Level-order (BFS с очередью)",
    ],
    en: [
      "Distinguish root, parent, child, sibling, leaf, edge, depth, and height in binary trees",
      "Recognize full, complete, balanced, and skewed binary trees along with array vs linked-node layouts",
      "Apply the BST ordering invariant for search, insertion, min/max, and all three deletion cases",
      "Trace Preorder, Inorder, Postorder, and Level-order (BFS) traversals and analyze O(log n) vs O(n) bounds",
    ],
  },
  whyItMatters: {
    uz: "Massiv va bog'langan ro'yxatlar ma'lumotni bir chiziqda saqlasa, daraxtlar iyerarxiyani ifodalaydi: fayl tizimlari, HTML DOM, ma'lumotlar bazasi B-daraxt indekslari va logarifmik `O(log n)` qidiruv aynan daraxt tuzilmalariga tayanadi.",
    ru: "Массивы и списки линейны, а деревья моделируют иерархию: файловые системы, HTML DOM, индексы баз данных (B-деревья) и логарифмический поиск `O(log n)` строятся на свойствах деревьев.",
    en: "While arrays and linked lists store flat sequences, trees represent hierarchy: file systems, HTML DOM, compilers (ASTs), and O(log n) database indexes all depend on tree invariants.",
  },
  fundamentals: {
    heading: {
      uz: "A. Daraxt asoslari va atamalari",
      ru: "A. Основы и терминология деревьев",
      en: "A. Tree Fundamentals & Vocabulary",
    },
    lead: {
      uz: "Daraxt (tree) — bitta `root` tugundan boshlanuvchi va siklsiz iyerarxiya hosil qiluvchi tugunlar to'plami. Ikkilik daraxtda (binary tree) har bir tugunning ko'pi bilan 2 ta farzandi bo'ladi: `left` (chap) va `right` (o'ng).",
      ru: "Дерево — это ациклическая иерархическая структура с единственным корнем (`root`). В бинарном дереве у каждого узла не более двух потомков: левый (`left`) и правый (`right`).",
      en: "A tree is an acyclic hierarchy starting from one `root` node. In a binary tree, every node stores a value and at most two child pointers: `left` and `right`.",
    },
    termsHeading: {
      uz: "Asosiy tushunchalar",
      ru: "Ключевые понятия",
      en: "Core Terminology",
    },
    terms: [
      {
        term: { uz: "Ildiz (Root) va Barg (Leaf)", ru: "Корень (Root) и Лист (Leaf)", en: "Root & Leaf" },
        definition: {
          uz: "`Root` — ota-onasi bo'lmagan eng yuqori tugun. `Leaf` — ikkala farzandi ham `None` bo'lgan tugun.",
          ru: "`Root` — верхний узел без родителя. `Leaf` — узел, у которого оба потомка равны `None`.",
          en: "The `root` is the single top node with no parent. A `leaf` is any node whose `left` and `right` children are both `None`.",
        },
        example: {
          uz: "Misol daraxtda `50` — ildiz, `20`, `40`, `65` — barglar.",
          ru: "В примере `50` — корень, а `20`, `40`, `65` — листья.",
          en: "In our sample tree, `50` is the root and `20`, `40`, `65` are leaves.",
        },
      },
      {
        term: { uz: "Ota-ona, Farzand, Qardosh va Qirra (Edge)", ru: "Родитель, Потомок, Брат и Ребро (Edge)", en: "Parent, Child, Sibling & Edge" },
        definition: {
          uz: "`Edge` — ota tugunni farzand tugun bilan bog'lovchi yo'naltirilgan havola. Bir xil ota-onaga qarashli tugunlar qardosh (`sibling`) deyiladi.",
          ru: "`Edge` — ссылка от родителя к потомку. Узлы с общим родителем называются братьями (`sibling`).",
          en: "An `edge` is a link between a parent and child (`N` nodes always have `N - 1` edges). Two children sharing the same parent are `siblings`.",
        },
        example: {
          uz: "`30` — `20` va `40` ning otasi; `20` va `40` esa o'zaro qardosh.",
          ru: "`30` — родитель для `20` и `40`; при этом `20` и `40` — братья.",
          en: "`30` is parent of `20` and `40`; `20` and `40` are siblings.",
        },
      },
      {
        term: { uz: "Chuqurlik (Depth)", ru: "Глубина (Depth)", en: "Depth of a Node" },
        definition: {
          uz: "Ildizdan (`root`) aynan shu tugungacha bo'lgan qirralar soni. Ildizning chuqurligi `0`.",
          ru: "Число рёбер от корня до данного узла. Глубина самого корня равна `0`.",
          en: "Number of edges on the unique path from the `root` down to that node (`depth(root) = 0`).",
        },
        example: {
          uz: "`50` -> `0`, `30` -> `1`, `20` -> `2`.",
          ru: "`50` -> `0`, `30` -> `1`, `20` -> `2`.",
          en: "`depth(50) = 0`, `depth(30) = 1`, `depth(20) = 2`.",
        },
      },
      {
        term: { uz: "Balandlik (Height)", ru: "Высота (Height)", en: "Height of a Tree" },
        definition: {
          uz: "Tugundan eng uzoq barggacha bo'lgan eng uzun pastga yo'ldagi qirralar soni (`None` bo'sh daraxt balandligi odatda `-1`, bitta bargniki `0`).",
          ru: "Наибольшее число рёбер от узла вниз до самого дальнего листа (высота одного листа `0`, пустого поддерева `-1`).",
          en: "Length in edges of the longest downward path to a leaf (`height(leaf) = 0`, empty subtree `-1`). Determines search and stack cost!",
        },
        example: {
          uz: "`50 -> 70 -> 65` yo'li 2 ta qirradan iborat, shuning uchun daraxt balandligi `2`.",
          ru: "Путь `50 -> 70 -> 65` содержит 2 ребра, значит высота дерева равна `2`.",
          en: "Longest path `50 -> 70 -> 65` uses 2 edges, so tree height is `2`.",
        },
      },
    ],
    propertiesHeading: {
      uz: "Ikkilik daraxtning muhim matematik xossalari",
      ru: "Важные свойства бинарного дерева",
      en: "Key Binary Tree Properties",
    },
    properties: {
      uz: [
        "`n` ta tugunli har qanday daraxtda har doim aniq `n - 1` ta qirra (bog'lanish) bo'ladi.",
        "`k`-darajada (`root` `0`-darajada) ko'pi bilan `2^k` ta tugun joylashishi mumkin.",
        "Balandligi `h` bo'lgan ikkilik daraxtda jami tugunlar soni ko'pi bilan `2^(h + 1) - 1` ta bo'ladi.",
        "`n` ta tugunli muvozanatli ikkilik daraxt balandligi taxminan `floor(log2(n))` (`O(log n)`), eng yomon zanjir holatda esa `n - 1` (`O(n)`) ga teng.",
      ],
      ru: [
        "Любое дерево из `n` узлов содержит ровно `n - 1` ребро.",
        "На уровне `k` (где корень — уровень `0`) может находиться не более `2^k` узлов.",
        "Максимальное число узлов при высоте `h` равно `2^(h + 1) - 1`.",
        "Минимальная высота для `n` узлов составляет `floor(log2(n))` (`O(log n)`), а максимальная при вырождении в цепочку — `n - 1` (`O(n)`).",
      ],
      en: [
        "Every connected binary tree with `n` nodes has exactly `n - 1` parent-child edges.",
        "Level `k` (with root at level `0`) can contain at most `2^k` nodes.",
        "A binary tree of height `h` holds at most `2^(h + 1) - 1` nodes in total.",
        "Minimum height for `n` nodes is `floor(log2(n))` (`O(log n)`), whereas a single-branch skewed tree stretches to `n - 1` (`O(n)`).",
      ],
    },
    typesHeading: {
      uz: "Ikkilik daraxt turlari",
      ru: "Виды бинарных деревьев",
      en: "Binary Tree Classifications",
    },
    types: [
      {
        id: "full",
        title: { uz: "To'liq (Full / Proper)", ru: "Строгое / Полное (Full)", en: "Full Binary Tree" },
        rule: {
          uz: "Har bir tugunning yo `0` ta (barg) yoki aniq `2` ta farzandi bor — bitta farzandli tugun uchramaydi.",
          ru: "У каждого узла либо `0` потомков (лист), либо ровно `2` потомка — узлов с одним ребёнком нет.",
          en: "Every node has either `0` children or `2` children — never just `1` child.",
        },
        takeaway: {
          uz: "Sintaksis (AST) va qaror qabul qilish daraxtlarida keng qo'llaniladi.",
          ru: "Часто встречается в деревьях выражений и деревьях решений.",
          en: "Common in expression ASTs and binary decision splits.",
        },
      },
      {
        id: "complete",
        title: { uz: "Tugallangan (Complete)", ru: "Завершённое (Complete)", en: "Complete Binary Tree" },
        rule: {
          uz: "Oxirgi darajadan tashqari barcha darajalar to'la, oxirgi darajadagi tugunlar esa chapdan o'ngga bo'shliqsiz joylashadi.",
          ru: "Все уровни заполнены полностью, кроме, возможно, последнего, который заполняется строго слева направо.",
          en: "All levels are completely filled except possibly the bottom level, which fills strictly left-to-right with no gaps.",
        },
        takeaway: {
          uz: "Aynan `complete` tuzilma sabab Binary Heap bo'sh joy qoldirmay massivda saqlanadi!",
          ru: "Именно свойство `complete` позволяет хранить бинарную кучу (Heap) плотно в обычном массиве.",
          en: "This exact shape lets Binary Heaps pack cleanly into a flat array with zero wasted slots.",
        },
      },
      {
        id: "balanced",
        title: { uz: "Muvozanatli (Height-Balanced)", ru: "Сбалансированное (Balanced)", en: "Balanced Binary Tree" },
        rule: {
          uz: "Har bir tugun uchun chap va o'ng qism daraxtlar balandligi farqi ko'pi bilan `1` ga teng: `|h(left) - h(right)| <= 1`.",
          ru: "Для каждого узла высоты левого и правого поддеревьев отличаются не более чем на `1`: `|h(left) - h(right)| <= 1`.",
          en: "At every node, left and right subtree heights differ by at most `1`: `|height(left) - height(right)| <= 1`.",
        },
        takeaway: {
          uz: "Balandlik `O(log n)` da ushlab turiladi, shu bois qidirish va qo'shish tezkor qoladi.",
          ru: "Гарантирует логарифмическую высоту `O(log n)` и быстрый поиск.",
          en: "Keeps tree height bounded at `O(log n)` so recursive depth stays shallow.",
        },
      },
      {
        id: "skewed",
        title: { uz: "Og'gan / Degeneratsiyalangan (Skewed)", ru: "Вырожденное (Skewed)", en: "Skewed Binary Tree" },
        rule: {
          uz: "Har bir tugunning faqat bitta farzandi bor (faqat o'ngga yoki faqat chapga og'ib ketgan). Balandlik `n - 1`.",
          ru: "У каждого узла только один потомок (цепочка влево или вправо). Высота равна `n - 1`.",
          en: "Every node has at most one child, degenerating into a linked list of height `n - 1`.",
        },
        takeaway: {
          uz: "Saralangan sonlarni `[10, 20, 30, 40]` ketma-ket BST ga qo'shganda yuzaga keladi — qidiruv `O(n)` ga tushadi!",
          ru: "Возникает при вставке уже отсортированных ключей в обычный BST — поиск падает до `O(n)`!",
          en: "Happens when inserting sorted keys into an unbalanced BST, degrading lookup from `O(log n)` to `O(n)`.",
        },
      },
    ],
    repHeading: {
      uz: "Massiv va Bog'langan tugun (`TreeNode`) ko'rinishi",
      ru: "Представление в массиве против связных узлов (`TreeNode`)",
      en: "Array Index Mapping vs Linked TreeNode",
    },
    repLead: {
      uz: "Umumiy daraxtlar va BST ko'pincha `TreeNode` obyektlari orqali quriladi, `complete` daraxtlar (masalan Heap) esa indekslar formulasi bilan oddiy massivda saqlanishi mumkin.",
      ru: "Обычные деревья и BST чаще строят на ссылочных узлах `TreeNode`, тогда как плотные `complete`-деревья (кучи) удобно хранить в массиве по формулам индексов.",
      en: "General trees and BSTs normally use linked `TreeNode` objects with `left`/`right` references, whereas dense `complete` trees map directly onto array indices.",
    },
    repRows: [
      {
        aspect: { uz: "Farzandlarga murojaat", ru: "Доступ к потомкам", en: "Child Lookup" },
        arrayRep: {
          uz: "`left = 2*i + 1`, `right = 2*i + 2`, `parent = (i - 1) // 2`",
          ru: "`left = 2*i + 1`, `right = 2*i + 2`, `parent = (i - 1) // 2`",
          en: "`left = 2*i + 1`, `right = 2*i + 2`, `parent = (i - 1) // 2`",
        },
        nodeRep: {
          uz: "To'g'ridan-to'g'ri `node.left` va `node.right` havolalari",
          ru: "Прямые ссылки `node.left` и `node.right`",
          en: "Direct `node.left` and `node.right` object references",
        },
      },
      {
        aspect: { uz: "Og'gan daraxt xotirasi", ru: "Память на вырожденном дереве", en: "Skewed Tree Memory" },
        arrayRep: {
          uz: "Bo'sh o'rinlar (`None`) bilan to'lib `2^n` xotira isrof bo'lishi mumkin",
          ru: "Пустые слоты (`None`) могут раздуть массив до `O(2^n)`",
          en: "Sparse gaps force up to `O(2^n)` wasted `None` slots",
        },
        nodeRep: {
          uz: "Aniq `O(n)` xotira — har mavjud tugun uchun bitta obyekt",
          ru: "Ровно `O(n)` памяти — только под реально существующие узлы",
          en: "Exact `O(n)` memory — only allocates existing nodes",
        },
      },
      {
        aspect: { uz: "Qayerda eng qulay?", ru: "Где лучше подходит?", en: "Best Fit" },
        arrayRep: {
          uz: "Binary Heap, Segment Tree, keshga do'st ixcham saqlash",
          ru: "Binary Heap (кучи), деревья отрезков (Segment Tree)",
          en: "Binary Heaps, Segment Trees, cache-friendly complete trees",
        },
        nodeRep: {
          uz: "BST, AVL / Red-Black daraxtlar, dinamik qo'shish/o'chirish",
          ru: "BST, AVL / красно-чёрные деревья, динамические изменения",
          en: "BSTs, balanced search trees, dynamic pointer rewiring",
        },
      },
    ],
    nodeCodeTitle: {
      uz: "Bog'langan tugun ko'rinishi (BST va umumiy daraxtlar uchun standart)",
      ru: "Связный узел `TreeNode` (стандарт для BST и обычных деревьев)",
      en: "Linked `TreeNode` Representation",
    },
    nodeCode: `class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

root = TreeNode(50, TreeNode(30), TreeNode(70))`,
    arrayCodeTitle: {
      uz: "Massivda indeks orqali saqlash (`complete` daraxtlar uchun)",
      ru: "Хранение в массиве по индексам (для `complete`-деревьев)",
      en: "Array Representation (`complete` trees)",
    },
    arrayCode: `tree = [50, 30, 70, 20, 40, 65]
i = 1  # value 30
left_child = tree[2 * i + 1]   # index 3 -> 20
right_child = tree[2 * i + 2]  # index 4 -> 40`,
  },

  bst: {
    heading: {
      uz: "B. Ikkilik Qidiruv Daraxtlari (BST)",
      ru: "B. Бинарные деревья поиска (BST)",
      en: "B. Binary Search Trees (BST)",
    },
    subtitle: {
      uz: "BST har bir tugunda qat'iy tartib qoidasini saqlaydi, shu sabab har qadamda daraxtning yarmini tashlab ketish mumkin.",
      ru: "BST поддерживает строгий порядок ключей в каждом узле, что позволяет на каждом шаге отбрасывать целое поддерево.",
      en: "A BST enforces a global ordering invariant at every node so search, insertion, and deletion discard half the search space per comparison in balanced trees.",
    },
    invariantTitle: {
      uz: "BST tartib invarianti",
      ru: "Инвариант порядка BST",
      en: "The BST Ordering Invariant",
    },
    invariantBody: {
      uz: "Har qanday `node` tuguni uchun: chap qism daraxtdagi BARCHA tugunlar `< node.val`, o'ng qism daraxtdagi BARCHA tugunlar `> node.val` bo'lishi shart.",
      ru: "Для каждого узла `node`: ВСЕ ключи в левом поддереве строго `< node.val`, а ВСЕ ключи в правом поддереве строго `> node.val`.",
      en: "For every `node`, EVERY descendant in its left subtree is strictly `< node.val`, and EVERY descendant in its right subtree is strictly `> node.val`.",
    },
    invariantTrap: {
      uz: "Muhim tuzoq: faqat `node.left.val < node.val < node.right.val` ni tekshirish yetarli emas! Masalan, `50` ildizining chap o'ng nabirasi `60` bo'lib qolsa (`50 -> left: 30 -> right: 60`), `30 < 60` to'g'ri ko'ringani bilan `60 > 50` bo'lgani uchun BST invarianti buziladi.",
      ru: "Частая ошибка: проверять только непосредственных детей `node.left.val < node.val < node.right.val`. Если в левом поддереве корня `50` окажется внук `60` (`50 -> 30 -> 60`), локально `30 < 60` верно, но глобальный инвариант `60 < 50` нарушен!",
      en: "Common trap: checking only immediate children (`node.left.val < node.val < node.right.val`) is NOT enough! If `50` has left child `30` whose right child is `60`, `60 > 30` looks fine locally yet violates `60 < 50` globally.",
    },
    inorderSortedNote: {
      uz: "Nega BST da `Inorder` (Left -> Root -> Right) saralangan natija beradi? Chunki `node` dan oldin undan kichik barcha chap elementlar, keyin `node.val`, undan keyin esa undan katta barcha o'ng elementlar o'qiladi!",
      ru: "Почему обход `Inorder` (Left -> Root -> Right) на BST выдаёт отсортированный массив? Потому что сначала рекурсивно выводятся все меньшие элементы слева, затем сам корень `node.val`, а затем все большие элементы справа.",
      en: "Why does `Inorder` (Left -> Root -> Right) on a BST always emit sorted ascending order? Because every smaller value in `left` prints before `node.val`, and every larger value in `right` prints strictly after it.",
    },
    operations: [
      {
        id: "search",
        title: { uz: "1. Qidiruv (`Search`)", ru: "1. Поиск (`Search`)", en: "1. BST Search" },
        summary: {
          uz: "Har tugunda `target` ni `node.val` bilan solishtiramiz: teng bo'lsa topildi, kichik bo'lsa `node.left`, katta bo'lsa `node.right` ga o'tamiz.",
          ru: "Сравниваем `target` с `node.val`: при равенстве возвращаем узел, если меньше — идём в `left`, если больше — в `right`.",
          en: "Compare `target` against `node.val`: return if equal, go `left` if smaller, or go `right` if larger until found or `None`.",
        },
        steps: {
          uz: [
            "`curr = root` dan boshlang.",
            "`curr is None` bo'lsa qiymat mavjud emas (`return None`).",
            "`target < curr.val` bo'lsa `curr = curr.left`, `target > curr.val` bo'lsa `curr = curr.right`.",
          ],
          ru: [
            "Начинаем с `curr = root`.",
            "Если `curr is None`, элемента нет в дереве (`return None`).",
            "При `target < curr.val` переходим влево, при `target > curr.val` — вправо.",
          ],
          en: [
            "Start at `curr = root`.",
            "If `curr is None`, `target` is absent (`return None`).",
            "Branch left when `target < curr.val`, or right when `target > curr.val`.",
          ],
        },
        code: `def bst_search(root, target):
    curr = root
    while curr is not None:
        if target == curr.val:
            return curr
        curr = curr.left if target < curr.val else curr.right
    return None`,
      },
      {
        id: "insert",
        title: { uz: "2. Qo'shish (`Insert`)", ru: "2. Вставка (`Insert`)", en: "2. BST Insertion" },
        summary: {
          uz: "Yangi qiymat qidiruv kabi pastga tushadi va bo'sh (`None`) farzand o'rniga yangi barg tugun sifatida ulanadi.",
          ru: "Новый ключ спускается как при поиске и присоединяется новым листом в первую встреченную пустую ссылку `None`.",
          en: "Insertion descends just like search until hitting an empty `None` child slot, where the new leaf node is attached.",
        },
        steps: {
          uz: [
            "Agar `root is None` bo'lsa, yangi tugun ildiz bo'ladi.",
            "Aks holda `<` / `>` qoidasi bilan `None` bo'sh o'rin topilguncha pastga tushing.",
            "Ota tugunning chap yoki o'ng havolasini `TreeNode(val)` ga bog'lang.",
          ],
          ru: [
            "Если `root is None`, возвращаем новый `TreeNode(val)` как корень.",
            "Иначе спускаемся по `<` / `>` до пустого места.",
            "Привязываем новый узел к `left` или `right` без перестройки остальных узлов.",
          ],
          en: [
            "Base case: if `root is None`, return `TreeNode(val)`.",
            "Otherwise recurse `left` if `val < root.val` or `right` if `val > root.val`.",
            "Re-assign `root.left` / `root.right` cleanly on return.",
          ],
        },
        code: `def bst_insert(root, val):
    if root is None:
        return TreeNode(val)
    if val < root.val:
        root.left = bst_insert(root.left, val)
    elif val > root.val:
        root.right = bst_insert(root.right, val)
    return root`,
      },
      {
        id: "minmax",
        title: { uz: "3. Minimum va Maksimum", ru: "3. Минимум и Максимум", en: "3. Minimum & Maximum" },
        summary: {
          uz: "Eng kichik qiymat doimo eng chap (`left`) chetda, eng katta qiymat esa eng o'ng (`right`) chetda joylashadi.",
          ru: "Минимум всегда находится в самом левом узле поддерева, а максимум — в самом правом.",
          en: "Because smaller values always branch left and larger values branch right, minimum is the leftmost node and maximum is the rightmost node.",
        },
        steps: {
          uz: [
            "`find_min(node)`: `node.left` `None` bo'lguncha chapga yuring.",
            "`find_max(node)`: `node.right` `None` bo'lguncha o'ngga yuring.",
            "`find_min(root.right)` BST da ikki farzandli tugunni o'chirishda `inorder successor` ni topadi.",
          ],
          ru: [
            "`find_min(node)`: идём по `node.left`, пока не упрёмся в `None`.",
            "`find_max(node)`: идём по `node.right`, пока не упрёмся в `None`.",
            "`find_min(root.right)` находит `inorder successor` — ключ для замены при удалении узла с двумя детьми.",
          ],
          en: [
            "`find_min(node)` follows `node.left` until `node.left is None`.",
            "`find_max(node)` follows `node.right` until `node.right is None`.",
            "`find_min(node.right)` gives the inorder successor used in two-child deletion.",
          ],
        },
        code: `def bst_min(node):
    while node.left is not None:
        node = node.left
    return node.val

def bst_max(node):
    while node.right is not None:
        node = node.right
    return node.val`,
      },
      {
        id: "delete-leaf",
        title: { uz: "4a. O'chirish — 1-holat: Barg tugun", ru: "4a. Удаление — Случай 1: Лист", en: "4a. Delete Case 1: Leaf Node" },
        summary: {
          uz: "Agar o'chirilayotgan tugunning farzandi bo'lmasa (`left` va `right` ikkalasi `None`), ota havolasi shunchaki `None` ga almashtiriladi.",
          ru: "Если у удаляемого узла нет потомков, мы просто возвращаем `None` родителю.",
          en: "When the target node has no children (`left is None` and `right is None`), unlink it by returning `None` to its parent.",
        },
        steps: {
          uz: [
            "Tugunni `<` / `>` orqali toping (masalan `20`).",
            "Farzandlar yo'q -> `return None`.",
            "BST invarianti boshqa tugunlarda o'zgarishsiz qoladi.",
          ],
          ru: [
            "Находим целевой лист (например, `20`).",
            "Потомков нет -> возвращаем `None`.",
            "Остальное дерево сохраняет инвариант без сдвигов.",
          ],
          en: [
            "Locate the target leaf (e.g., `20`).",
            "Both children are `None` -> return `None`.",
            "Parent pointer updates cleanly and BST order remains intact.",
          ],
        },
        code: `# Inside bst_delete when node.val == key:
if node.left is None and node.right is None:
    return None  # Parent's pointer becomes None`,
      },
      {
        id: "delete-one",
        title: { uz: "4b. O'chirish — 2-holat: Bitta farzand", ru: "4b. Удаление — Случай 2: Один потомок", en: "4b. Delete Case 2: One Child" },
        summary: {
          uz: "Tugunning faqat bitta qism daraxti bo'lsa, o'sha mavjud farzandni yuqoriga ko'tarib tugun o'rniga ulaymiz.",
          ru: "Если у узла только один потомок, просто «подтягиваем» этого единственного потомка на место удалённого узла.",
          en: "If the target node has only one child, bypass the target node by returning its single non-empty child directly to its parent.",
        },
        steps: {
          uz: [
            "Masalan `70` ning faqat chap farzandi `65` bor.",
            "`70` ni o'chirishda `root.right = 65` qilib qaytaramiz.",
            "`65` ning barcha qism daraxti ham o'z tartibida `50` dan katta bo'lgani uchun invariant buzilmaydi.",
          ],
          ru: [
            "Например, у `70` есть только левый потомок `65`.",
            "Удаляя `70`, возвращаем `65` родителю `50`.",
            "Всё поддерево `65` уже находилось справа от `50`, поэтому порядок сохраняется.",
          ],
          en: [
            "Suppose `70` has only left child `65`.",
            "Return `65` directly to parent `50`.",
            "Everything under `65` was already strictly on the same side of `50`, preserving the BST invariant.",
          ],
        },
        code: `if node.left is None:
    return node.right
if node.right is None:
    return node.left`,
      },
      {
        id: "delete-two",
        title: { uz: "4c. O'chirish — 3-holat: Ikkita farzand", ru: "4c. Удаление — Случай 3: Два потомка", en: "4c. Delete Case 3: Two Children" },
        summary: {
          uz: "Ikkala farzandi ham bor tugunni o'chirish uchun uning o'ng qism daraxtidagi eng kichik qiymat (`inorder successor`) ni topib qiymatni almashtiramiz, so'ng o'sha `successor` ni o'ngdan o'chiramiz.",
          ru: "Когда у узла два потомка, заменяем его значение на `inorder successor` (минимум в правом поддереве), а затем удаляем этого преемника справа (у него точно 0 или 1 потомок).",
          en: "With two children, find the `inorder successor` (smallest value in `node.right`), copy its value into `node`, and recursively delete that successor from `node.right` (guaranteed to have 0 or 1 child).",
        },
        steps: {
          uz: [
            "O'ng qism daraxtning eng chap tugunini toping (`succ = find_min(node.right)`).",
            "`succ.val` chapdagi barchadan katta va o'ngdagi qolgan barchadan kichik — shuning uchun BST tartibini saqlaydi.",
            "`node.val = succ.val` qo'yib, `node.right = bst_delete(node.right, succ.val)` ni chaqiring (bu doim 1- yoki 2-holatga tushadi).",
          ],
          ru: [
            "Найдите самый левый узел в правом поддереве (`succ`).",
            "`succ.val` больше всего левого поддерева и меньше всех остальных узлов справа.",
            "Присвойте `node.val = succ.val` и удалите `succ.val` из `node.right` (у преемника слева `None`, то есть случай 1 или 2).",
          ],
          en: [
            "Locate `succ` = leftmost node inside `node.right`.",
            "`succ.val` sits immediately above all left-subtree keys and below all remaining right-subtree keys.",
            "Assign `node.val = succ.val`, then delete `succ.val` from `node.right` (which reduces to Leaf or One-Child deletion).",
          ],
        },
        code: `def bst_delete(root, key):
    if root is None:
        return None
    if key < root.val:
        root.left = bst_delete(root.left, key)
    elif key > root.val:
        root.right = bst_delete(root.right, key)
    else:
        if root.left is None:
            return root.right
        if root.right is None:
            return root.left
        succ = root.right
        while succ.left is not None:
            succ = succ.left
        root.val = succ.val
        root.right = bst_delete(root.right, succ.val)
    return root`,
      },
    ],
  },

  traversals: {
    heading: {
      uz: "C. Daraxtni aylanib chiqish (Traversals)",
      ru: "C. Обходы дерева (Traversals)",
      en: "C. Binary Tree Traversals",
    },
    subtitle: {
      uz: "Chiziqli massivda faqat bitta tartib bor; daraxtda esa chuqurlik bo'yicha 3 xil DFS (Preorder, Inorder, Postorder) va kenglik bo'yicha BFS (Level-order) mavjud.",
      ru: "В линейном списке обход один, а в дереве есть три DFS-обхода в глубину (Preorder, Inorder, Postorder) и один BFS-обход по уровням (Level-order).",
      en: "Trees can be visited depth-first in three recursive orders (DFS) or breadth-first level by level using a queue (BFS).",
    },
    items: [
      {
        id: "preorder",
        name: { uz: "Preorder (Root -> Left -> Right)", ru: "Preorder (Корень -> Лево -> Право)", en: "Preorder (Root -> Left -> Right)" },
        orderRule: {
          uz: "Avval joriy tugunni qayd eting, so'ng chap qism daraxtni, keyin o'ng qism daraxtni aylaning.",
          ru: "Сначала посещаем сам узел, затем полностью левое поддерево, затем правое.",
          en: "Process the current node first, then traverse its entire left subtree, then its right subtree.",
        },
        dataStructure: {
          uz: "Rekursiya steki (DFS Call Stack)",
          ru: "Стек вызовов рекурсии (DFS)",
          en: "DFS Recursion Call Stack",
        },
        useCase: {
          uz: "Daraxtdan aniq nusxa ko'chirish (serialize) yoki ildizdan bargga yo'l qurish.",
          ru: "Копирование структуры дерева (сериализация) и построение префиксных выражений.",
          en: "Cloning/serializing a tree structurally or evaluating prefix syntax trees.",
        },
        code: `def preorder(node, out):
    if node is None:
        return
    out.append(node.val)     # 1. Root
    preorder(node.left, out) # 2. Left
    preorder(node.right, out)# 3. Right`,
      },
      {
        id: "inorder",
        name: { uz: "Inorder (Left -> Root -> Right)", ru: "Inorder (Лево -> Корень -> Право)", en: "Inorder (Left -> Root -> Right)" },
        orderRule: {
          uz: "Avval chap qism daraxtni tugating, keyin tugunning o'zini oling, so'ng o'ngga o'ting.",
          ru: "Сначала обходим левое поддерево, затем обрабатываем узел, затем идём в правое поддерево.",
          en: "Traverse the left subtree first, record the current node in between, then traverse the right subtree.",
        },
        dataStructure: {
          uz: "Rekursiya steki (DFS Call Stack)",
          ru: "Стек вызовов рекурсии (DFS)",
          en: "DFS Recursion Call Stack",
        },
        useCase: {
          uz: "BST elementlarini o'suvchi saralangan tartibda chiqarish va `k`-eng kichik qiymatni topish.",
          ru: "Получение отсортированного по возрастанию списка ключей из BST и поиск k-го минимума.",
          en: "Retrieving sorted ascending values from a BST, validating BST order, and finding the k-th smallest key.",
        },
        code: `def inorder(node, out):
    if node is None:
        return
    inorder(node.left, out)  # 1. Left
    out.append(node.val)     # 2. Root
    inorder(node.right, out) # 3. Right`,
      },
      {
        id: "postorder",
        name: { uz: "Postorder (Left -> Right -> Root)", ru: "Postorder (Лево -> Право -> Корень)", en: "Postorder (Left -> Right -> Root)" },
        orderRule: {
          uz: "Avval chap va o'ng farzandlar natijasini hisoblang, tugunning o'zini eng oxirida qayta ishlang.",
          ru: "Сначала полностью обходим оба поддерева (левое и правое), и только в конце обрабатываем сам узел.",
          en: "Finish both left and right subtrees before processing the parent node last.",
        },
        dataStructure: {
          uz: "Rekursiya steki (DFS Call Stack)",
          ru: "Стек вызовов рекурсии (DFS)",
          en: "DFS Recursion Call Stack",
        },
        useCase: {
          uz: "Pastdan yuqoriga hisob-kitoblar: daraxt balandligi, tugunlar yig'indisi yoki xavfsiz xotira tozalash.",
          ru: "Вычисления снизу вверх: высота дерева, размер поддеревьев, удаление узлов или вычисление выражений.",
          en: "Bottom-up aggregation (subtree height, subtree sums, LCA) or freeing child resources before parent.",
        },
        code: `def postorder(node, out):
    if node is None:
        return
    postorder(node.left, out)  # 1. Left
    postorder(node.right, out) # 2. Right
    out.append(node.val)       # 3. Root`,
      },
      {
        id: "level-order",
        name: { uz: "Level-order (BFS Navbat)", ru: "Level-order (BFS с очередью)", en: "Level-order (BFS Queue)" },
        orderRule: {
          uz: "Daraxtni yuqoridan pastga har bir qavat (`level 0`, `level 1`, ...) bo'yicha chapdan o'ngga o'qiydi.",
          ru: "Обходит дерево слой за слоем сверху вниз, слева направо внутри каждого уровня.",
          en: "Visits every node tier by tier from top (`depth 0`) downward, left to right within each level.",
        },
        dataStructure: {
          uz: "FIFO Navbat (`collections.deque`)",
          ru: "Очередь FIFO (`collections.deque`)",
          en: "FIFO Queue (`collections.deque`)",
        },
        useCase: {
          uz: "Eng yaqin barg/eng qisqa yo'l (minimum depth) va daraxt qavatlarini guruhlash.",
          ru: "Поиск минимальной глубины, кратчайшего пути от корня и группировка узлов по уровням.",
          en: "Finding minimum tree depth, level averages, right-side views, and shortest unweighted paths.",
        },
        code: `from collections import deque

def level_order(root):
    if root is None:
        return []
    out, q = [], deque([root])
    while q:
        curr = q.popleft()
        out.append(curr.val)
        if curr.left:
            q.append(curr.left)
        if curr.right:
            q.append(curr.right)
    return out`,
      },
    ],
  },

  complexity: {
    heading: {
      uz: "D. Murakkablik: Muvozanatli va Og'gan BST",
      ru: "D. Сложность: Сбалансированный и Вырожденный BST",
      en: "D. Time & Space Complexity Analysis",
    },
    subtitle: {
      uz: "BST amallari tugunlar soni `n` ga emas, bevosita daraxt balandligi `h` ga proporsional: `O(h)`.",
      ru: "Скорость поиска, вставки и удаления в BST зависит не напрямую от `n`, а от высоты `h`: `O(h)`.",
      en: "Every BST path operation costs `O(h)` where `h` is the tree height — making balance the decisive factor between `O(log n)` and `O(n)`.",
    },
    stackCaveatTitle: {
      uz: "Rekursiv chaqiruv steki (`Call Stack`) xotirasi",
      ru: "Память стека вызовов рекурсии (`Call Stack`)",
      en: "Recursive Call Stack & Queue Space",
    },
    stackCaveatBody: {
      uz: "Aylanishlar (`Preorder`/`Inorder`/`Postorder`) har tugunga bir marta kirgani uchun vaqti doim `O(n)`. Ammo rekursiya steki `h` chuqurlikkacha yetadi: muvozanatli daraxtda `O(log n)`, og'gan daraxtda esa `O(n)` xotira sarflaydi. BFS navbati esa eng keng darajadagi tugunlar soni `w` (`<= n/2`) ga teng `O(n)` xotira egallaydi.",
      ru: "Обходы посещают каждый из `n` узлов ровно один раз, поэтому время всегда `O(n)`. Но стек вызовов рекурсии занимает `O(h)` памяти: `O(log n)` на сбалансированном дереве и `O(n)` на вырожденном. Очередь BFS в худшем случае хранит самый широкий слой, что также даёт `O(n)` памяти.",
      en: "DFS traversals visit each of the `n` nodes once (`O(n)` time), yet their recursion call stack uses `O(h)` memory — `O(log n)` when balanced, up to `O(n)` when skewed. Level-order BFS holds the widest level in its queue, taking up to `O(n)` space on a full bottom layer.",
    },
    rows: [
      {
        operation: { uz: "BST Qidiruv (`Search`)", ru: "Поиск в BST (`Search`)", en: "BST Search" },
        balancedBst: "O(log n)",
        skewedBst: "O(n)",
        space: "O(1) iter / O(h) rec",
        note: {
          uz: "Iterativ `while curr` `O(1)` xotira, rekursiya `O(h)` stek oladi.",
          ru: "Итеративный цикл тратит `O(1)` памяти, рекурсия — `O(h)` на стек.",
          en: "Iterative loop runs in `O(1)` space; recursive version uses `O(h)` stack.",
        },
      },
      {
        operation: { uz: "BST Qo'shish (`Insert`)", ru: "Вставка в BST (`Insert`)", en: "BST Insert" },
        balancedBst: "O(log n)",
        skewedBst: "O(n)",
        space: "O(h) stack",
        note: {
          uz: "Faqat bitta ildiz-barg yo'li bo'ylab tushadi.",
          ru: "Спускается ровно по одному пути от корня к листу.",
          en: "Follows a single root-to-leaf path in `O(h)` comparisons.",
        },
      },
      {
        operation: { uz: "BST O'chirish (`Delete`)", ru: "Удаление в BST (`Delete`)", en: "BST Delete" },
        balancedBst: "O(log n)",
        skewedBst: "O(n)",
        space: "O(h) stack",
        note: {
          uz: "2-farzand holatida ham `inorder successor` pastga tushib `O(h)` da topiladi.",
          ru: "Даже при поиске преемника путь вниз не превышает высоту `h`.",
          en: "Even when searching down for an inorder successor, total path work stays `O(h)`.",
        },
      },
      {
        operation: { uz: "DFS Aylanishlar (Pre/In/Post)", ru: "DFS Обходы (Pre/In/Post)", en: "DFS Traversals" },
        balancedBst: "O(n)",
        skewedBst: "O(n)",
        space: "O(log n) vs O(n)",
        note: {
          uz: "Barcha `n` tugun o'qiladi; stek chuqurligi `O(h)` ga teng.",
          ru: "Посещаются все `n` узлов; глубина стека рекурсии равна `O(h)`.",
          en: "Visits all `n` nodes in `O(n)` time; stack memory scales with height `h`.",
        },
      },
      {
        operation: { uz: "Level-order Aylanish (BFS)", ru: "Обход по уровням (BFS)", en: "Level-order (BFS)" },
        balancedBst: "O(n)",
        skewedBst: "O(n)",
        space: "O(n) queue",
        note: {
          uz: "Muvozanatli to'la daraxtning oxirgi qavati ~`n/2` tugunni navbatda ushlaydi.",
          ru: "В сбалансированном дереве последний уровень содержит до `n/2` узлов в очереди.",
          en: "Bottom level of a balanced tree can hold up to `~n/2` nodes simultaneously in the queue.",
        },
      },
    ],
    useCasesHeading: {
      uz: "Daraxtlar amaliyotda qachon foydali?",
      ru: "Где деревья применяются на практике",
      en: "Practical Applications of Trees",
    },
    useCases: [
      {
        title: { uz: "Ma'lumotlar bazasi indekslari", ru: "Индексы баз данных (B-Tree)", en: "Database Indexes & Range Queries" },
        whyTree: {
          uz: "Hash-jadvallar `=` ni tez topsa ham, `BETWEEN 100 AND 500` kabi diapazon so'rovlarida tartiblangan B/B+ daraxtlar va BST lar `O(log n + k)` da ishlaydi.",
          ru: "Хеш-таблица не поддерживает диапазоны, а сбалансированные деревья поиска находят интервалы `BETWEEN a AND b` за `O(log n + k)`.",
          en: "Unlike hash maps, balanced search trees keep keys sorted so range queries (`>= low` and `<= high`) run in `O(log n + k)`.",
        },
      },
      {
        title: { uz: "Fayl tizimlari va HTML DOM", ru: "Файловые системы и HTML DOM", en: "File Systems & Browser DOM" },
        whyTree: {
          uz: "Papkalar ichidagi fayllar va veb-sahifadagi ichma-ich teglar tabiiy daraxt iyerarxiyasini hosil qiladi; Preorder/BFS ularni tartibli kezadi.",
          ru: "Вложенные папки и HTML-теги образуют естественное дерево; Preorder и BFS обходят их по иерархии.",
          en: "Nested folders and HTML elements form natural parent-child trees traversed top-down with DFS and BFS.",
        },
      },
      {
        title: { uz: "Kompilyatorlar (AST) va Avtoto'ldirish", ru: "Синтаксические деревья (AST) и автодополнение", en: "Compiler ASTs & Ordered Sets" },
        whyTree: {
          uz: "Ifoda daraxtlari (`Postorder` hisoblash) va `TreeSet` / `SortedMap` tuzilmalari tartibni doimiy saqlab turish uchun daraxtdan foydalanadi.",
          ru: "Деревья выражений вычисляются обходом `Postorder`, а структуры `TreeSet`/`OrderedMap` поддерживают порядок при динамических вставках.",
          en: "Compilers evaluate syntax trees post-order, while ordered maps maintain min/max/next-greater queries dynamically.",
        },
      },
    ],
  },

  exercises: [
    {
      id: "ex-tree-height",
      title: {
        uz: "1-mashq: Daraxt balandligi va Postorder fikrlash",
        ru: "Упражнение 1: Высота дерева и обход Postorder",
        en: "Exercise 1: Tree Height & Call Stack Complexity",
      },
      code: `def tree_height(node):
    if node is None:
        return -1
    left_h = tree_height(node.left)
    right_h = tree_height(node.right)
    return 1 + max(left_h, right_h)`,
      reasoningSteps: {
        uz: [
          "1-qadam: Har bir tugun chap va o'ng farzandlar balandligini hisoblab, keyin `1 + max(...)` qaytaradi — bu `Postorder` (Left -> Right -> Root) usuli.",
          "2-qadam: Har bir `n` ta tugunga funksiya aynan 1 marta kiradi -> vaqt murakkabligi `O(n)`.",
          "3-qadam: Chaqiruvlar steki bir vaqtning o'zida ildizdan barggacha bo'lgan bitta yo'lni ushlaydi -> xotira `O(h)` (`O(log n)` muvozanatli, `O(n)` og'gan daraxtda).",
        ],
        ru: [
          "Шаг 1: Узел сначала ждёт ответы от `left` и `right`, и только затем считает `1 + max(...)` — классический `Postorder`.",
          "Шаг 2: Каждый из `n` узлов посещается ровно один раз -> время `O(n)`.",
          "Шаг 3: Стек вызовов хранит одну активную ветку от корня -> память `O(h)` (`O(log n)` при балансе, `O(n)` в худшем случае).",
        ],
        en: [
          "Step 1: Waiting for both children before combining `1 + max(left_h, right_h)` follows a bottom-up `Postorder` pattern.",
          "Step 2: Every node is visited once, doing `O(1)` work per node -> total time is `O(n)`.",
          "Step 3: Recursion depth equals height `h`, so call stack space is `O(h)` (`O(log n)` balanced, `O(n)` skewed).",
        ],
      },
      options: [
        {
          uz: "Vaqt O(log n), Xotira O(1)",
          ru: "Время O(log n), Память O(1)",
          en: "Time O(log n), Space O(1)",
        },
        {
          uz: "Vaqt O(n), Xotira O(h)",
          ru: "Время O(n), Память O(h)",
          en: "Time O(n), Space O(h)",
        },
        {
          uz: "Vaqt O(n^2), Xotira O(n)",
          ru: "Время O(n^2), Память O(n)",
          en: "Time O(n^2), Space O(n)",
        },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Balandlikni aniqlash uchun daraxtdagi barcha `n` ta tugunni ko'rib chiqish shart (`O(n)`), rekursiya steki esa daraxt balandligi `h` ga teng `O(h)` xotira egallaydi.",
        ru: "Чтобы узнать высоту, нужно обойти все `n` узлов (`O(n)`), а глубина стека рекурсии равна высоте `O(h)`.",
        en: "Finding exact height must inspect every branch (`O(n)` time), while the active call stack only grows to height `O(h)`.",
      },
    },
    {
      id: "ex-validate-bst",
      title: {
        uz: "2-mashq: Nima uchun mahalliy tekshiruv xato beradi?",
        ru: "Упражнение 2: Почему локальная проверка BST неверна?",
        en: "Exercise 2: Global Bounds for `validate_bst`",
      },
      code: `def is_valid_bst(node, low=float("-inf"), high=float("inf")):
    if node is None:
        return True
    if not (low < node.val < high):
        return False
    return (
        is_valid_bst(node.left, low, node.val)
        and is_valid_bst(node.right, node.val, high)
    )`,
      reasoningSteps: {
        uz: [
          "1-qadam: Chapga tushganda yuqori chegara `high = node.val` ga torayadi — demak chap tarafdagi barcha nabiralar ham ildizdan kichik bo'lishi shart.",
          "2-qadam: O'ngga tushganda pastki chegara `low = node.val` ga oshadi.",
          "3-qadam: `node.left.val < node.val` deb yozish o'rniga `(low, high)` oralig'ini uzatish `[50 -> left:30 -> right:60]` kabi yashirin xatolarni ushlaydi!",
        ],
        ru: [
          "Шаг 1: При переходе влево верхняя граница сужается до `node.val` — это ограничивает всех потомков слева.",
          "Шаг 2: При переходе вправо нижняя граница повышается до `node.val`.",
          "Шаг 3: Передача интервала `(low, high)` ловит скрытые нарушения вроде `60` в левом поддереве корня `50`.",
        ],
        en: [
          "Step 1: Recursing left tightens the strict upper ceiling to `node.val`, protecting every deeper descendant.",
          "Step 2: Recursing right raises the strict lower floor to `node.val`.",
          "Step 3: Carrying `(low, high)` bounds catches illegal nodes like `60` tucked inside the left subtree of `50`.",
        ],
      },
      options: [
        {
          uz: "Vaqt O(n) — har tugun uchun `(low, high)` oralig'i bir marta tekshiriladi",
          ru: "Время O(n) — интервал `(low, high)` проверяется один раз в каждом узле",
          en: "Time O(n) — checks global `(low, high)` bounds once per node",
        },
        {
          uz: "Vaqt O(log n) — faqat bitta barggacha boradi",
          ru: "Время O(log n) — проверяет только один путь до листа",
          en: "Time O(log n) — inspects only one root-to-leaf path",
        },
        {
          uz: "Vaqt O(n^2) — har tugun uchun butun pastki qism daraxt qayta skanerlanadi",
          ru: "Время O(n^2) — поддерево пересканируется в каждом узле",
          en: "Time O(n^2) — rescans subtrees at each level",
        },
      ],
      correctIndex: 0,
      explanation: {
        uz: "`(low, high)` chegaralarini yuqoridan pastga uzatish orqali har bir tugun atigi `O(1)` taqqoslash bajaradi, jami vaqt esa `O(n)` bo'ladi.",
        ru: "Передача границ `(low, high)` позволяет проверить каждый узел за `O(1)`, давая линейное время `O(n)` вместо `O(n^2)`.",
        en: "Passing `(low, high)` down avoids rescanning subtrees, checking each of the `n` nodes in `O(1)` for `O(n)` total time.",
      },
    },
    {
      id: "ex-bst-kth",
      title: {
        uz: "3-mashq: BST da ketma-ket saralangan kiritish oqibati",
        ru: "Упражнение 3: Вставка отсортированного списка в BST",
        en: "Exercise 3: Inserting `[1, 2, 3, ..., n]` into an Unbalanced BST",
      },
      code: `root = None
for x in range(1, n + 1):
    root = bst_insert(root, x)

found = bst_search(root, n)`,
      reasoningSteps: {
        uz: [
          "1-qadam: Har bir keyingi `x` oldingi barcha qiymatlardan katta, shuning uchun `bst_insert` har safar faqat `right` ko'rsatkichi bo'ylab tushadi.",
          "2-qadam: Natijada daraxt balandligi `h = n - 1` bo'lgan o'ngga og'gan zanjirga (skewed tree) aylanadi.",
          "3-qadam: Oxirgi element `n` ni qidirish (`bst_search`) barcha `n` ta tugunni bosib o'tadi (`O(n)`). Demak, `n` ta kiritishning o'zi `1 + 2 + ... + n = O(n^2)` ga aylanadi!",
        ],
        ru: [
          "Шаг 1: Каждый следующий `x` больше предыдущих, поэтому вставка всегда идёт только по правым ссылкам.",
          "Шаг 2: Высота дерева вырастает до `h = n - 1` (вырожденный список).",
          "Шаг 3: Поиск `n` проходит все `n` узлов за `O(n)`, а сама серия из `n` вставок без балансировки занимает `1 + 2 + ... + n = O(n^2)`!",
        ],
        en: [
          "Step 1: Every inserted `x` exceeds all prior nodes, so every call walks exclusively down `right` pointers.",
          "Step 2: Height degrades to `h = n - 1` (a right-skewed linked list).",
          "Step 3: One `bst_search(root, n)` takes `O(n)` comparisons, and building all `n` inserts unguarded takes `1 + 2 + ... + n = O(n^2)`!",
        ],
      },
      options: [
        {
          uz: "Kiritish sikli O(n log n), qidiruv O(log n)",
          ru: "Цикл вставки O(n log n), поиск O(log n)",
          en: "Insert loop O(n log n), Search O(log n)",
        },
        {
          uz: "Kiritish sikli O(n), qidiruv O(1)",
          ru: "Цикл вставки O(n), поиск O(1)",
          en: "Insert loop O(n), Search O(1)",
        },
        {
          uz: "Kiritish sikli O(n^2), qidiruv O(n)",
          ru: "Цикл вставки O(n^2), поиск O(n)",
          en: "Insert loop O(n^2), Search O(n)",
        },
      ],
      correctIndex: 2,
      explanation: {
        uz: "Muvozanatsiz BST ga saralangan ma'lumot kiritilganda har bir `x`-kiritish `x` ta qadam yuradi (`O(n^2)`), oxirgi elementni qidirish esa `O(n)` ga tushadi. Shuning uchun amalda AVL yoki Red-Black muvozanatli daraxtlar ishlatiladi.",
        ru: "При вставке по возрастанию `x`-я операция делает `x` шагов (`O(n^2)` суммарно), а поиск в конце деградирует до `O(n)`.",
        en: "Sorted insertion turns an un-rebalanced BST into a linear chain: building it costs `1 + 2 + ... + n = O(n^2)` and searching the last element costs `O(n)`.",
      },
    },
  ],

  quiz: [
    {
      id: "tq1",
      prompt: {
        uz: "`[50, 30, 70, 20, 40, 65]` BST da `Inorder` (Left -> Root -> Right) aylanish qaysi ketma-ketlikni chiqaradi?",
        ru: "Какую последовательность выдаст обход `Inorder` (Left -> Root -> Right) для BST `[50, 30, 70, 20, 40, 65]`?",
        en: "Which sequence does `Inorder` traversal produce on BST `[50, 30, 70, 20, 40, 65]`?",
      },
      options: [
        { uz: "[50, 30, 20, 40, 70, 65]", ru: "[50, 30, 20, 40, 70, 65]", en: "[50, 30, 20, 40, 70, 65]" },
        { uz: "[20, 30, 40, 50, 65, 70]", ru: "[20, 30, 40, 50, 65, 70]", en: "[20, 30, 40, 50, 65, 70]" },
        { uz: "[20, 40, 30, 65, 70, 50]", ru: "[20, 40, 30, 65, 70, 50]", en: "[20, 40, 30, 65, 70, 50]" },
        { uz: "[50, 30, 70, 20, 40, 65]", ru: "[50, 30, 70, 20, 40, 65]", en: "[50, 30, 70, 20, 40, 65]" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "BST invariantiga ko'ra `Inorder` doimo o'suvchi saralangan ketma-ketlikni beradi: `[20, 30, 40, 50, 65, 70]`. Boshqa variantlar mos ravishda Preorder, Postorder va Level-order natijalaridir.",
        ru: "По инварианту BST обход `Inorder` всегда возвращает элементы по возрастанию: `[20, 30, 40, 50, 65, 70]`.",
        en: "Because left descendants < node < right descendants, `Inorder` always emits keys in sorted order: `[20, 30, 40, 50, 65, 70]` (the others are Preorder, Postorder, and Level-order).",
      },
    },
    {
      id: "tq2",
      prompt: {
        uz: "BST da ikkita farzandi bor tugun (`node`) ni o'chirganda uning o'rniga qaysi qiymat ko'chiriladi?",
        ru: "Какой ключ переносится на место удаляемого узла в BST, если у него два потомка?",
        en: "When deleting a BST node with two children, which replacement value preserves the BST invariant?",
      },
      options: [
        {
          uz: "O'ng qism daraxtning eng kichik tuguni (`inorder successor`, yoki chapning eng kattasi)",
          ru: "Минимальный узел правого поддерева (`inorder successor`, либо максимум слева)",
          en: "The smallest node in its right subtree (inorder successor) — or largest in left subtree",
        },
        {
          uz: "Har doim ildiz tugun (`root.val`)",
          ru: "Всегда корень всего дерева (`root.val`)",
          en: "Always the root of the entire tree",
        },
        {
          uz: "Istalgan eng yaqin barg tugun",
          ru: "Любой ближайший лист",
          en: "Any arbitrary leaf node",
        },
        {
          uz: "O'ng farzandning o'ng farzandi",
          ru: "Обязательно правый потомок правого потомка",
          en: "Always the right grandchild",
        },
      ],
      correctIndex: 0,
      explanation: {
        uz: "O'ng qism daraxtning eng chap tuguni (`inorder successor`) chapdagi barchadan katta, o'ngda qolgan barchadan esa kichik bo'lib, ko'pi bilan 1 ta farzandga ega bo'ladi.",
        ru: "Минимум правого поддерева больше всех ключей левого поддерева и меньше всех остальных справа, причём слева от него `None`.",
        en: "The inorder successor (leftmost node in `node.right`) is larger than all left descendants and smaller than all other right descendants, and has at most one child.",
      },
    },
    {
      id: "tq3",
      prompt: {
        uz: "Qaysi ma'lumotlar tuzilmasi daraxtni qavatma-qavat (`Level-order` BFS) aylanishda asosiy rol o'ynaydi?",
        ru: "Какая структура данных используется для поуровневого обхода дерева (`Level-order` BFS)?",
        en: "Which auxiliary data structure drives a `Level-order` (BFS) traversal?",
      },
      options: [
        { uz: "LIFO Stek (Stack)", ru: "Стек (LIFO Stack)", en: "LIFO Stack" },
        { uz: "FIFO Navbat (`Queue` / `deque`)", ru: "Очередь FIFO (`Queue` / `deque`)", en: "FIFO Queue (`deque`)" },
        { uz: "Ikki bog'lamli ro'yxat indeksi", ru: "Массив префиксных сумм", en: "Prefix sum array" },
        { uz: "Priority Queue shart emas, oddiy `set`", ru: "Только хеш-множество `set`", en: "An unordered `set`" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Navbat (FIFO) birinchi kirgan joriy qavat tugunlarini keyingi qavat farzandlaridan oldin qayta ishlashni kafolatlaydi.",
        ru: "Очередь FIFO гарантирует, что все узлы текущего уровня обработаются строго до узлов следующего уровня.",
        en: "A FIFO queue ensures nodes queued at depth `d` are popped and processed before any child discovered at depth `d + 1`.",
      },
    },
    {
      id: "tq4",
      prompt: {
        uz: "Qaysi turdagi ikkilik daraxt indeks formulalari (`2*i+1`, `2*i+2`) orqali massivga bo'sh joy qoldirmay joylashadi?",
        ru: "Какой вид бинарного дерева плотно укладывается в массив по формулам `2*i+1` и `2*i+2` без пустых ячеек?",
        en: "Which binary tree shape packs into a flat array using `2*i + 1` and `2*i + 2` with zero wasted gaps?",
      },
      options: [
        { uz: "Og'gan daraxt (Skewed Tree)", ru: "Вырожденное дерево (Skewed)", en: "Skewed Tree" },
        { uz: "Har qanday umumiy daraxt", ru: "Любое произвольное дерево", en: "Any arbitrary binary tree" },
        { uz: "Tugallangan ikkilik daraxt (`Complete Binary Tree`)", ru: "Завершённое дерево (`Complete Binary Tree`)", en: "Complete Binary Tree" },
        { uz: "Faqat bitta ildizli daraxt", ru: "Только дерево с одним потомком у каждого узла", en: "A unary chain" },
      ],
      correctIndex: 2,
      explanation: {
        uz: "`Complete Binary Tree` barcha darajalarni bo'shliqsiz chapdan o'ngga to'ldirgani uchun massivdagi indekslar ketma-ket `0 .. n-1` ni egallaydi.",
        ru: "В завершённом дереве уровни заполняются подряд слева направо, поэтому индексы `0 .. n-1` не содержат пустых пропусков.",
        en: "A complete binary tree fills every level left-to-right with no holes, matching indices `0 .. n-1` consecutively.",
      },
    },
    {
      id: "tq5",
      prompt: {
        uz: "Ildiz `50`, chap farzand `30`, va `30` ning o'ng farzandi `55` bo'lgan daraxt to'g'ri BST hisoblanadimi?",
        ru: "Является ли корректным BST дерево: корень `50`, левый потомок `30`, а правый потомок узла `30` равен `55`?",
        en: "Is a tree with root `50`, left child `30`, and `30`'s right child `55` a valid BST?",
      },
      options: [
        { uz: "Ha, chunki `30 < 50` va `55 > 30`", ru: "Да, так как `30 < 50` и `55 > 30`", en: "Yes, because `30 < 50` and `55 > 30`" },
        {
          uz: "Yo'q, chunki `55` ildiz `50` ning chap qism daraxtida turib `50` dan katta (`55 > 50`)",
          ru: "Нет, потому что `55` находится в левом поддереве корня `50`, хотя `55 > 50`",
          en: "No, because `55` lies in `50`'s left subtree even though `55 > 50`",
        },
        { uz: "Ha, faqat `Preorder` da muammo chiqmaydi", ru: "Да, если не запускать поиск `55`", en: "Yes, as long as `55` is never searched" },
        { uz: "Buni aniqlab bo'lmaydi", ru: "Нельзя определить без высоты дерева", en: "Cannot be determined" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "BST invarianti globaldir: `50` ning chap qism daraxtidagi BARCHA tugunlar `< 50` bo'lishi shart. Agar `55` ni qidirsak, ildizda `55 > 50` deb o'ngga o'tamiz va chapdagi `55` ni topa olmaymiz!",
        ru: "Инвариант BST глобален: все узлы слева от `50` обязаны быть меньше `50`. Иначе поиск числа `55` уйдёт вправо от `50` и не найдёт его.",
        en: "BST ordering is global: every node in `50`'s left subtree must be `< 50`. Otherwise searching `55` branches right at `50` and misses `55` completely.",
      },
    },
  ],
};
