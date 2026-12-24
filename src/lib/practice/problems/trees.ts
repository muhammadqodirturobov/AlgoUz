import type { PracticeProblem } from "../types";

export const TREES_PROBLEMS: PracticeProblem[] = [
  {
    id: 98,
    slug: "tree-max-depth",
    difficulty: "easy",
    category: "trees",
    functionName: "max_tree_depth",
    title: {
      uz: "Ikkilik daraxtning maksimal chuqurligi",
      ru: "Максимальная глубина бинарного дерева",
      en: "Maximum Depth of Binary Tree",
    },
    statement: {
      uz: "Ikkilik daraxt satrma-satr (level-order) massiv `level` ko'rinishida berilgan (`None` bo'sh tugunni bildiradi). Ildizdan eng uzoq barggacha bo'lgan tugunlar sonini (daraxt balandligini) `O(n)` vaqtda qaytaring; bo'sh daraxt `0` qaytaradi.",
      ru: "Бинарное дерево задано массивом обхода по уровням `level` (`None` обозначает отсутствие узла). Верните число узлов на самом длинном пути от корня до листа за `O(n)` (`0` для пустого дерева).",
      en: "A binary tree is given as a compact level-order list `level` (`None` marks absent children). Return the number of nodes along the longest root-to-leaf path in `O(n)` time (`0` for an empty tree).",
    },
    constraints: {
      uz: "0 <= len(level) <= 10^4",
      ru: "0 <= len(level) <= 10^4",
      en: "0 <= len(level) <= 10^4",
    },
    starterCode: `from collections import deque

class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build_tree(level):
    if not level or level[0] is None:
        return None
    root = TreeNode(level[0])
    q = deque([root])
    i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i])
            q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i])
            q.append(node.right)
        i += 1
    return root

def max_tree_depth(level):
    root = build_tree(level)
    # Return max depth in nodes
    pass
`,
    editorialMeta: {
      patternTag: "tree-dfs-max-depth",
      inspiredConcepts: ["leetcode:maximum-depth-binary-tree", "algomaster:tree-dfs"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[3, 9, 20, null, null, 15, 7]]", expectedJson: "3", displayInput: "level = [3,9,20,null,null,15,7]", displayExpected: "3" },
      { id: "s2", argsJson: "[[1, null, 2]]", expectedJson: "2", displayInput: "level = [1,null,2]", displayExpected: "2" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "0", displayInput: "empty tree", displayExpected: "0" },
      { id: "h2", argsJson: "[[null]]", expectedJson: "0", displayInput: "null root", displayExpected: "0" },
      { id: "h3", argsJson: "[[42]]", expectedJson: "1", displayInput: "single node", displayExpected: "1" },
      { id: "h4", argsJson: "[[1, 2, null, 3, null, 4]]", expectedJson: "4", displayInput: "left-skewed chain", displayExpected: "4" },
      { id: "h5", argsJson: "[[1, null, 2, null, 3, null, 4, null, 5]]", expectedJson: "5", displayInput: "right-skewed chain", displayExpected: "5" },
      { id: "h6", argsJson: "[[-1, -2, -3, -4, -5, -6, -7]]", expectedJson: "3", displayInput: "complete tree with negatives", displayExpected: "3" },
      { id: "h7", argsJson: JSON.stringify([Array.from({ length: 63 }, (_, i) => i + 1)]), expectedJson: "6", displayInput: "complete 63-node tree", displayExpected: "6" },
    ],
  },
  {
    id: 99,
    slug: "invert-binary-tree",
    difficulty: "easy",
    category: "trees",
    functionName: "invert_tree",
    title: {
      uz: "Ikkilik daraxtni ko'zgu aksiga aylantirish",
      ru: "Инвертировать бинарное дерево",
      en: "Invert Binary Tree",
    },
    statement: {
      uz: "Satrma-satr `level` massivida berilgan ikkilik daraxtning har bir tuguni uchun chap va o'ng bolalarini almashtiring. Natijaviy daraxtni oxirgi ortiqcha `None` larsiz `level-order` ro'yxat ko'rinishida qaytaring.",
      ru: "Для каждого узла бинарного дерева, заданного массивом `level`, поменяйте местами левое и правое поддеревья. Верните результат в компактном формате level-order (без завершающих `None`).",
      en: "Swap the left and right subtrees of every node in the binary tree given by compact level-order list `level`, returning the inverted tree in trimmed level-order format (no trailing `None`).",
    },
    constraints: {
      uz: "0 <= len(level) <= 5000",
      ru: "0 <= len(level) <= 5000",
      en: "0 <= len(level) <= 5000",
    },
    starterCode: `from collections import deque

class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build_tree(level):
    if not level or level[0] is None:
        return None
    root = TreeNode(level[0])
    q = deque([root])
    i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i])
            q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i])
            q.append(node.right)
        i += 1
    return root

def to_level(root):
    if not root:
        return []
    out, q = [], deque([root])
    while q:
        node = q.popleft()
        if node is None:
            out.append(None)
        else:
            out.append(node.val)
            q.append(node.left)
            q.append(node.right)
    while out and out[-1] is None:
        out.pop()
    return out

def invert_tree(level):
    root = build_tree(level)
    # Swap left/right recursively or via queue
    return to_level(root)
`,
    editorialMeta: {
      patternTag: "tree-mirror-swap",
      inspiredConcepts: ["leetcode:invert-binary-tree", "algomaster:tree-basics"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[4, 2, 7, 1, 3, 6, 9]]", expectedJson: "[4, 7, 2, 9, 6, 3, 1]", displayInput: "level = [4,2,7,1,3,6,9]", displayExpected: "[4,7,2,9,6,3,1]" },
      { id: "s2", argsJson: "[[2, 1, 3]]", expectedJson: "[2, 3, 1]", displayInput: "level = [2,1,3]", displayExpected: "[2,3,1]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "[]", displayInput: "empty tree", displayExpected: "[]" },
      { id: "h2", argsJson: "[[5]]", expectedJson: "[5]", displayInput: "single node", displayExpected: "[5]" },
      { id: "h3", argsJson: "[[1, 2]]", expectedJson: "[1, null, 2]", displayInput: "only left child flips right", displayExpected: "[1,null,2]" },
      { id: "h4", argsJson: "[[1, null, 2]]", expectedJson: "[1, 2]", displayInput: "only right child flips left", displayExpected: "[1,2]" },
      { id: "h5", argsJson: "[[1, 2, 3, null, 4]]", expectedJson: "[1, 3, 2, null, null, 4]", displayInput: "asymmetric inner child", displayExpected: "[1,3,2,null,null,4]" },
      { id: "h6", argsJson: "[[-1, -2, -3, -4]]", expectedJson: "[-1, -3, -2, null, null, null, -4]", displayInput: "negatives with sparse leaf", displayExpected: "[-1,-3,-2,null,null,null,-4]" },
      { id: "h7", argsJson: "[[5, 5, 5, 1, 2, 2, 1]]", expectedJson: "[5, 5, 5, 1, 2, 2, 1]", displayInput: "symmetric tree stays equal", displayExpected: "[5,5,5,1,2,2,1]" },
    ],
  },
  {
    id: 100,
    slug: "identical-trees-check",
    difficulty: "easy",
    category: "trees",
    functionName: "are_trees_equal",
    title: {
      uz: "Ikki ikkilik daraxt aynan bir xilmi?",
      ru: "Проверка идентичности двух деревьев",
      en: "Identical Binary Trees",
    },
    statement: {
      uz: "Ikkita ikkilik daraxt `a` va `b` satrma-satr massivlarda berilgan. Ularning tuzilishi va barcha mos tugun qiymatlari bir xil bo'lsa `True`, aks holda `False` qaytaring.",
      ru: "Даны два бинарных дерева `a` и `b` в формате level-order. Верните `True`, если их структура и значения всех соответствующих узлов полностью совпадают.",
      en: "Given two binary trees `a` and `b` in level-order form, return `True` if they have identical structure and matching node values at every position.",
    },
    constraints: {
      uz: "0 <= len(a), len(b) <= 5000",
      ru: "0 <= len(a), len(b) <= 5000",
      en: "0 <= len(a), len(b) <= 5000",
    },
    starterCode: `from collections import deque

class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build_tree(level):
    if not level or level[0] is None:
        return None
    root = TreeNode(level[0])
    q = deque([root])
    i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i])
            q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i])
            q.append(node.right)
        i += 1
    return root

def are_trees_equal(a, b):
    p, q = build_tree(a), build_tree(b)
    # Compare structure and values recursively
    pass
`,
    editorialMeta: {
      patternTag: "tree-structural-equality",
      inspiredConcepts: ["leetcode:same-tree", "algomaster:tree-dfs"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 2, 3], [1, 2, 3]]", expectedJson: "true", displayInput: "a = [1,2,3], b = [1,2,3]", displayExpected: "True" },
      { id: "s2", argsJson: "[[1, 2], [1, null, 2]]", expectedJson: "false", displayInput: "a = [1,2], b = [1,null,2]", displayExpected: "False" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], []]", expectedJson: "true", displayInput: "both empty", displayExpected: "True" },
      { id: "h2", argsJson: "[[], [1]]", expectedJson: "false", displayInput: "one empty", displayExpected: "False" },
      { id: "h3", argsJson: "[[1, 2, 1], [1, 1, 2]]", expectedJson: "false", displayInput: "same multiset, swapped children", displayExpected: "False" },
      { id: "h4", argsJson: "[[1, 2, 3, null, null], [1, 2, 3]]", expectedJson: "true", displayInput: "trailing nulls represent same tree", displayExpected: "True" },
      { id: "h5", argsJson: "[[-5, -2, 0], [-5, -2, 0]]", expectedJson: "true", displayInput: "negative values match", displayExpected: "True" },
      { id: "h6", argsJson: "[[1, 2, 3, 4], [1, 2, 3, 5]]", expectedJson: "false", displayInput: "deep leaf differs", displayExpected: "False" },
      { id: "h7", argsJson: "[[1, 1, null, 1], [1, 1, 1]]", expectedJson: "false", displayInput: "all 1s, different shapes", displayExpected: "False" },
    ],
  },
  {
    id: 101,
    slug: "root-to-leaf-path-sum",
    difficulty: "easy",
    category: "trees",
    functionName: "has_path_sum",
    title: {
      uz: "Ildizdan barggacha maqsadli yig'indi",
      ru: "Сумма пути от корня до листа",
      en: "Root-to-Leaf Target Path Sum",
    },
    statement: {
      uz: "Ikkilik daraxt `level` va `target` soni berilgan. Ildizdan biror barg tugungacha (ikkala bolasi ham `None` bo'lgan tugungacha) yo'l qiymatlari yig'indisi aynan `target` ga teng bo'lsa `True`, aks holda `False` qaytaring.",
      ru: "Дано бинарное дерево `level` и число `target`. Верните `True`, если существует путь от корня до листа (узла без обоих потомков), сумма значений которого равна `target`.",
      en: "Given binary tree `level` and integer `target`, return `True` if there exists a root-to-leaf path (ending at a node with no children) whose values sum to `target`.",
    },
    constraints: {
      uz: "0 <= len(level) <= 10^4, -10^5 <= val, target <= 10^5",
      ru: "0 <= len(level) <= 10^4, -10^5 <= val, target <= 10^5",
      en: "0 <= len(level) <= 10^4, -10^5 <= val, target <= 10^5",
    },
    starterCode: `from collections import deque

class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build_tree(level):
    if not level or level[0] is None:
        return None
    root = TreeNode(level[0])
    q = deque([root])
    i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i])
            q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i])
            q.append(node.right)
        i += 1
    return root

def has_path_sum(level, target):
    root = build_tree(level)
    # Match sum strictly at leaf nodes
    pass
`,
    editorialMeta: {
      patternTag: "tree-root-leaf-dfs",
      inspiredConcepts: ["leetcode:path-sum", "algomaster:tree-dfs"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1], 22]", expectedJson: "true", displayInput: "5->4->11->2 = 22", displayExpected: "True" },
      { id: "s2", argsJson: "[[1, 2, 3], 5]", expectedJson: "false", displayInput: "level = [1,2,3], target = 5", displayExpected: "False" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], 0]", expectedJson: "false", displayInput: "empty tree target 0", displayExpected: "False" },
      { id: "h2", argsJson: "[[7], 7]", expectedJson: "true", displayInput: "single leaf matches", displayExpected: "True" },
      { id: "h3", argsJson: "[[1, 2], 1]", expectedJson: "false", displayInput: "root is not a leaf", displayExpected: "False" },
      { id: "h4", argsJson: "[[-2, null, -3], -5]", expectedJson: "true", displayInput: "all negative path", displayExpected: "True" },
      { id: "h5", argsJson: "[[1, -2, -3, 1, 3, -2, null, -1], -1]", expectedJson: "true", displayInput: "mixed signs cancel to -1", displayExpected: "True" },
      { id: "h6", argsJson: "[[1, 2, null, 3], 3]", expectedJson: "false", displayInput: "partial prefix 1+2 stops before leaf", displayExpected: "False" },
      { id: "h7", argsJson: "[[1, 2, null, 3], 6]", expectedJson: "true", displayInput: "skewed full path 1+2+3", displayExpected: "True" },
    ],
  },
  {
    id: 102,
    slug: "diameter-binary-tree",
    difficulty: "easy",
    category: "trees",
    functionName: "binary_tree_diameter",
    title: {
      uz: "Ikkilik daraxt diametri",
      ru: "Диаметр бинарного дерева",
      en: "Diameter of Binary Tree",
    },
    statement: {
      uz: "Ikkilik daraxt `level` berilgan. Istalgan ikki tugun orasidagi eng uzun yo'lning qirralar (edges) sonini `O(n)` vaqtda toping (bu yo'l ildizdan o'tishi shart emas). Bo'sh yoki bitta tugunli daraxt `0` qaytaradi.",
      ru: "Дано бинарное дерево `level`. Найдите длину (в рёбрах) самого длинного пути между любыми двумя узлами за `O(n)` (путь не обязан проходить через корень). Для пустого дерева или одного узла верните `0`.",
      en: "Given binary tree `level`, return the length (in edges) of the longest path between any two nodes in `O(n)` time. The path may or may not pass through the root; empty or single-node trees return `0`.",
    },
    constraints: {
      uz: "0 <= len(level) <= 10^4",
      ru: "0 <= len(level) <= 10^4",
      en: "0 <= len(level) <= 10^4",
    },
    starterCode: `from collections import deque

class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build_tree(level):
    if not level or level[0] is None:
        return None
    root = TreeNode(level[0])
    q = deque([root])
    i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i])
            q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i])
            q.append(node.right)
        i += 1
    return root

def binary_tree_diameter(level):
    root = build_tree(level)
    # Track max(left_height + right_height) in postorder DFS
    pass
`,
    editorialMeta: {
      patternTag: "tree-postorder-diameter",
      inspiredConcepts: ["leetcode:diameter-of-binary-tree", "algomaster:tree-dfs"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 2, 3, 4, 5]]", expectedJson: "3", displayInput: "level = [1,2,3,4,5]", displayExpected: "3" },
      { id: "s2", argsJson: "[[1, 2]]", expectedJson: "1", displayInput: "level = [1,2]", displayExpected: "1" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "0", displayInput: "empty tree", displayExpected: "0" },
      { id: "h2", argsJson: "[[9]]", expectedJson: "0", displayInput: "single node", displayExpected: "0" },
      { id: "h3", argsJson: "[[1, 2, 3, 4, 5, null, null, 6, null, null, 7, 8]]", expectedJson: "5", displayInput: "longest path skips root", displayExpected: "5" },
      { id: "h4", argsJson: "[[1, 2, null, 3, null, 4]]", expectedJson: "3", displayInput: "skewed chain of 4 nodes", displayExpected: "3" },
      { id: "h5", argsJson: "[[1, 2, 3, 4, 5, 6, 7]]", expectedJson: "4", displayInput: "perfect depth-3 tree", displayExpected: "4" },
      { id: "h6", argsJson: "[[1, 2, 3]]", expectedJson: "2", displayInput: "three-node triangle", displayExpected: "2" },
      { id: "h7", argsJson: JSON.stringify([Array.from({ length: 31 }, (_, i) => i + 1)]), expectedJson: "8", displayInput: "complete 31-node tree", displayExpected: "8" },
    ],
  },
  {
    id: 103,
    slug: "level-order-rows",
    difficulty: "medium",
    category: "trees",
    functionName: "level_order_groups",
    title: {
      uz: "Daraxtni satrma-satr (BFS) guruhlash",
      ru: "Обход дерева по уровням",
      en: "Binary Tree Level-Order Rows",
    },
    statement: {
      uz: "Ikkilik daraxt `level` berilgan. Navbat (`deque`) yordamida BFS bajarib, tugun qiymatlarini har bir qatlam bo'yicha alohida ro'yxatlarda (`List[List[int]]`) qaytaring.",
      ru: "Дано бинарное дерево `level`. Выполните обход BFS с помощью очереди `deque` и верните значения узлов, сгруппированные по уровням (`List[List[int]]`).",
      en: "Given binary tree `level`, perform a BFS traversal using a queue (`deque`) and return node values grouped into one list per depth level.",
    },
    constraints: {
      uz: "0 <= len(level) <= 10^4",
      ru: "0 <= len(level) <= 10^4",
      en: "0 <= len(level) <= 10^4",
    },
    starterCode: `from collections import deque

class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build_tree(level):
    if not level or level[0] is None:
        return None
    root = TreeNode(level[0])
    q = deque([root])
    i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i])
            q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i])
            q.append(node.right)
        i += 1
    return root

def level_order_groups(level):
    root = build_tree(level)
    # Process len(q) nodes per level
    pass
`,
    editorialMeta: {
      patternTag: "tree-bfs-level-groups",
      inspiredConcepts: ["leetcode:binary-tree-level-order-traversal", "algomaster:tree-bfs"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[3, 9, 20, null, null, 15, 7]]", expectedJson: "[[3], [9, 20], [15, 7]]", displayInput: "level = [3,9,20,null,null,15,7]", displayExpected: "[[3],[9,20],[15,7]]" },
      { id: "s2", argsJson: "[[1]]", expectedJson: "[[1]]", displayInput: "level = [1]", displayExpected: "[[1]]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "[]", displayInput: "empty tree", displayExpected: "[]" },
      { id: "h2", argsJson: "[[null]]", expectedJson: "[]", displayInput: "null root", displayExpected: "[]" },
      { id: "h3", argsJson: "[[1, 2, null, 3, null, 4]]", expectedJson: "[[1], [2], [3], [4]]", displayInput: "left-skewed tree", displayExpected: "[[1],[2],[3],[4]]" },
      { id: "h4", argsJson: "[[-1, 2, -3, 4, null, null, 5]]", expectedJson: "[[-1], [2, -3], [4, 5]]", displayInput: "negatives and sparse level", displayExpected: "[[-1],[2,-3],[4,5]]" },
      { id: "h5", argsJson: "[[1, 2, 3, 4, 5, 6, 7]]", expectedJson: "[[1], [2, 3], [4, 5, 6, 7]]", displayInput: "complete 7-node tree", displayExpected: "[[1],[2,3],[4,5,6,7]]" },
      { id: "h6", argsJson: "[[5, 5, 5, null, 5]]", expectedJson: "[[5], [5, 5], [5]]", displayInput: "duplicate node values", displayExpected: "[[5],[5,5],[5]]" },
      { id: "h7", argsJson: "[[10, null, 20, 30, null, null, 40]]", expectedJson: "[[10], [20], [30], [40]]", displayInput: "zigzag single-branch tree", displayExpected: "[[10],[20],[30],[40]]" },
    ],
  },
  {
    id: 104,
    slug: "right-side-view-nodes",
    difficulty: "medium",
    category: "trees",
    functionName: "right_side_view",
    title: {
      uz: "Daraxtning o'ng tomondan ko'rinishi",
      ru: "Вид бинарного дерева справа",
      en: "Binary Tree Right Side View",
    },
    statement: {
      uz: "Ikkilik daraxt `level` berilgan. O'ng tomondan qaralganda har bir qatlamda ko'rinadigan eng o'ngdagi tugun qiymatlarini yuqoridan pastga ro'yxatda qaytaring (`O(n)`).",
      ru: "Дано бинарное дерево `level`. Верните значения самых правых видимых узлов на каждом уровне сверху вниз (`O(n)`).",
      en: "Given binary tree `level`, return the values of the rightmost visible node at each depth level from top to bottom in `O(n)` time.",
    },
    constraints: {
      uz: "0 <= len(level) <= 10^4",
      ru: "0 <= len(level) <= 10^4",
      en: "0 <= len(level) <= 10^4",
    },
    starterCode: `from collections import deque

class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build_tree(level):
    if not level or level[0] is None:
        return None
    root = TreeNode(level[0])
    q = deque([root])
    i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i])
            q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i])
            q.append(node.right)
        i += 1
    return root

def right_side_view(level):
    root = build_tree(level)
    # Record the last node visited at each BFS level
    pass
`,
    editorialMeta: {
      patternTag: "tree-bfs-right-view",
      inspiredConcepts: ["leetcode:binary-tree-right-side-view", "algomaster:tree-bfs"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 2, 3, null, 5, null, 4]]", expectedJson: "[1, 3, 4]", displayInput: "level = [1,2,3,null,5,null,4]", displayExpected: "[1, 3, 4]" },
      { id: "s2", argsJson: "[[1, 2, 3, 4]]", expectedJson: "[1, 3, 4]", displayInput: "deepest node sits on left", displayExpected: "[1, 3, 4]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "[]", displayInput: "empty tree", displayExpected: "[]" },
      { id: "h2", argsJson: "[[9]]", expectedJson: "[9]", displayInput: "single node", displayExpected: "[9]" },
      { id: "h3", argsJson: "[[1, 2, null, 3, null, 4]]", expectedJson: "[1, 2, 3, 4]", displayInput: "all left branch visible", displayExpected: "[1, 2, 3, 4]" },
      { id: "h4", argsJson: "[[1, null, 3]]", expectedJson: "[1, 3]", displayInput: "right child only", displayExpected: "[1, 3]" },
      { id: "h5", argsJson: "[[-1, -2, -3, null, -5]]", expectedJson: "[-1, -3, -5]", displayInput: "negative values", displayExpected: "[-1, -3, -5]" },
      { id: "h6", argsJson: "[[1, 2, 3, 4, 5, 6, 7]]", expectedJson: "[1, 3, 7]", displayInput: "complete tree", displayExpected: "[1, 3, 7]" },
      { id: "h7", argsJson: "[[10, 20, 30, 40, 50, null, null, 60]]", expectedJson: "[10, 30, 50, 60]", displayInput: "left subtree deeper than right", displayExpected: "[10, 30, 50, 60]" },
    ],
  },
  {
    id: 105,
    slug: "validate-bst-bounds",
    difficulty: "medium",
    category: "trees",
    functionName: "is_valid_bst",
    title: {
      uz: "Ikkilik qidiruv daraxtini (BST) tekshirish",
      ru: "Проверка валидности BST",
      en: "Validate Binary Search Tree",
    },
    statement: {
      uz: "Ikkilik daraxt `level` berilgan. U qat'iy BST shartiga (chap qism daraxtdagi barcha qiymatlar `< node.val`, o'ng qism daraxtdagi barcha qiymatlar `> node.val`) javob bersa `True`, aks holda `False` qaytaring. Bo'sh daraxt `True` hisoblanadi.",
      ru: "Дано бинарное дерево `level`. Верните `True`, если оно является корректным BST (все узлы левого поддерева строго `< node.val`, правого — строго `> node.val`). Пустое дерево валидно.",
      en: "Given binary tree `level`, return `True` if it satisfies the strict BST invariant (every node in the left subtree is strictly `< node.val`, and every node in the right subtree is strictly `> node.val`). Empty trees are valid.",
    },
    constraints: {
      uz: "0 <= len(level) <= 10^4, -10^9 <= val <= 10^9",
      ru: "0 <= len(level) <= 10^4, -10^9 <= val <= 10^9",
      en: "0 <= len(level) <= 10^4, -10^9 <= val <= 10^9",
    },
    starterCode: `from collections import deque

class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build_tree(level):
    if not level or level[0] is None:
        return None
    root = TreeNode(level[0])
    q = deque([root])
    i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i])
            q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i])
            q.append(node.right)
        i += 1
    return root

def is_valid_bst(level):
    root = build_tree(level)
    # Propagate strict (low, high) bounds
    pass
`,
    editorialMeta: {
      patternTag: "bst-bounds-validation",
      inspiredConcepts: ["leetcode:validate-binary-search-tree", "algomaster:bst-invariant"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[2, 1, 3]]", expectedJson: "true", displayInput: "level = [2,1,3]", displayExpected: "True" },
      { id: "s2", argsJson: "[[5, 1, 4, null, null, 3, 6]]", expectedJson: "false", displayInput: "level = [5,1,4,null,null,3,6]", displayExpected: "False" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "true", displayInput: "empty tree valid", displayExpected: "True" },
      { id: "h2", argsJson: "[[0]]", expectedJson: "true", displayInput: "single node", displayExpected: "True" },
      { id: "h3", argsJson: "[[5, 4, 6, null, null, 3, 7]]", expectedJson: "false", displayInput: "3 violates root 5 bound", displayExpected: "False" },
      { id: "h4", argsJson: "[[2, 2, 2]]", expectedJson: "false", displayInput: "duplicates violate strict BST", displayExpected: "False" },
      { id: "h5", argsJson: "[[-10, -20, -5, null, -15, -7, 0]]", expectedJson: "true", displayInput: "valid negative BST", displayExpected: "True" },
      { id: "h6", argsJson: "[[10, 5, 15, null, 12]]", expectedJson: "false", displayInput: "12 in left subtree > root 10", displayExpected: "False" },
      { id: "h7", argsJson: "[[8, 3, 10, 1, 6, null, 14, null, null, 4, 7, 13]]", expectedJson: "true", displayInput: "classic valid BST", displayExpected: "True" },
    ],
  },
  {
    id: 106,
    slug: "kth-smallest-in-bst",
    difficulty: "medium",
    category: "trees",
    functionName: "kth_smallest_bst",
    title: {
      uz: "BST dagi K-chi eng kichik element",
      ru: "K-й наименьший элемент в BST",
      en: "Kth Smallest Element in BST",
    },
    statement: {
      uz: "To'g'ri ikkilik qidiruv daraxti `level` va `k` (1-indeksli) soni berilgan. BST ning `inorder` aylanish tartibi o'suvchi bo'lishidan foydalanib, `k`-chi eng kichik qiymatni qaytaring.",
      ru: "Дано корректное BST `level` и число `k` (1-индексация). Используя свойство отсортированности `inorder`-обхода BST, верните `k`-й наименьший элемент.",
      en: "Given a valid BST `level` and 1-indexed integer `k`, return the `k`-th smallest node value by leveraging sorted inorder traversal.",
    },
    constraints: {
      uz: "1 <= k <= node_count <= 10^4",
      ru: "1 <= k <= node_count <= 10^4",
      en: "1 <= k <= node_count <= 10^4",
    },
    starterCode: `from collections import deque

class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build_tree(level):
    if not level or level[0] is None:
        return None
    root = TreeNode(level[0])
    q = deque([root])
    i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i])
            q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i])
            q.append(node.right)
        i += 1
    return root

def kth_smallest_bst(level, k):
    root = build_tree(level)
    # Stop iterative inorder traversal on the k-th pop
    pass
`,
    editorialMeta: {
      patternTag: "bst-inorder-kth",
      inspiredConcepts: ["leetcode:kth-smallest-element-in-a-bst", "algomaster:bst-inorder"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[3, 1, 4, null, 2], 1]", expectedJson: "1", displayInput: "BST [3,1,4,null,2], k = 1", displayExpected: "1" },
      { id: "s2", argsJson: "[[5, 3, 6, 2, 4, null, null, 1], 3]", expectedJson: "3", displayInput: "BST [5,3,6,2,4,null,null,1], k = 3", displayExpected: "3" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[42], 1]", expectedJson: "42", displayInput: "single node k = 1", displayExpected: "42" },
      { id: "h2", argsJson: "[[5, 3, 6, 2, 4, null, null, 1], 6]", expectedJson: "6", displayInput: "k = n largest element", displayExpected: "6" },
      { id: "h3", argsJson: "[[8, 3, 10, 1, 6, null, 14, null, null, 4, 7, 13], 5]", expectedJson: "7", displayInput: "k = 5 interior node", displayExpected: "7" },
      { id: "h4", argsJson: "[[-10, -20, -5, -30, -15], 2]", expectedJson: "-20", displayInput: "negative BST k = 2", displayExpected: "-20" },
      { id: "h5", argsJson: "[[10, 5, null, 2, null, 1], 3]", expectedJson: "5", displayInput: "left-skewed BST", displayExpected: "5" },
      { id: "h6", argsJson: "[[1, null, 2, null, 3, null, 4], 4]", expectedJson: "4", displayInput: "right-skewed BST", displayExpected: "4" },
      { id: "h7", argsJson: "[[8, 3, 10, 1, 6, null, 14, null, null, 4, 7, 13], 8]", expectedJson: "13", displayInput: "k = 8 deep right leaf", displayExpected: "13" },
    ],
  },
  {
    id: 107,
    slug: "bst-lowest-common-ancestor",
    difficulty: "medium",
    category: "trees",
    functionName: "bst_lca_value",
    title: {
      uz: "BST dagi eng quyi umumiy ajdod (LCA)",
      ru: "Наименьший общий предок в BST (LCA)",
      en: "Lowest Common Ancestor in BST",
    },
    statement: {
      uz: "Takrorlanmas qiymatli BST `level` hamda daraxtda mavjud ikki tugun qiymati `p` va `q` berilgan. BST tartib xossasidan foydalanib ularning eng quyi umumiy ajdodi qiymatini `O(h)` vaqt va `O(1)` xotirada qaytaring.",
      ru: "Дано BST `level` с уникальными значениями и два существующих значения `p` и `q`. Используя свойство BST, верните значение их наименьшего общего предка за `O(h)` времени и `O(1)` памяти.",
      en: "Given a BST `level` with distinct values and two values `p` and `q` present in the tree, return the value of their lowest common ancestor in `O(h)` time and `O(1)` space.",
    },
    constraints: {
      uz: "2 <= node_count <= 10^4",
      ru: "2 <= node_count <= 10^4",
      en: "2 <= node_count <= 10^4",
    },
    starterCode: `from collections import deque

class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build_tree(level):
    if not level or level[0] is None:
        return None
    root = TreeNode(level[0])
    q = deque([root])
    i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i])
            q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i])
            q.append(node.right)
        i += 1
    return root

def bst_lca_value(level, p, q):
    root = build_tree(level)
    # Walk down until p and q split around curr.val
    pass
`,
    editorialMeta: {
      patternTag: "bst-lca-split-point",
      inspiredConcepts: ["leetcode:lowest-common-ancestor-of-a-bst", "algomaster:bst-lca"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 2, 8]", expectedJson: "6", displayInput: "BST root=6, p=2, q=8", displayExpected: "6" },
      { id: "s2", argsJson: "[[6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 2, 4]", expectedJson: "2", displayInput: "BST root=6, p=2, q=4", displayExpected: "2" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[2, 1], 2, 1]", expectedJson: "2", displayInput: "root is ancestor of child", displayExpected: "2" },
      { id: "h2", argsJson: "[[6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 3, 5]", expectedJson: "4", displayInput: "deep left siblings", displayExpected: "4" },
      { id: "h3", argsJson: "[[6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 7, 9]", expectedJson: "8", displayInput: "right subtree siblings", displayExpected: "8" },
      { id: "h4", argsJson: "[[-10, -20, -5, -30, -15], -30, -15]", expectedJson: "-20", displayInput: "negative values", displayExpected: "-20" },
      { id: "h5", argsJson: "[[6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 5, 0]", expectedJson: "2", displayInput: "swapped order p > q", displayExpected: "2" },
      { id: "h6", argsJson: "[[1, null, 2, null, 3, null, 4], 3, 4]", expectedJson: "3", displayInput: "right-skewed ancestor", displayExpected: "3" },
      { id: "h7", argsJson: "[[8, 3, 10, 1, 6, null, 14, null, null, 4, 7, 13], 13, 14]", expectedJson: "14", displayInput: "deep right parent-child", displayExpected: "14" },
    ],
  },
  {
    id: 108,
    slug: "count-good-path-nodes",
    difficulty: "medium",
    category: "trees",
    functionName: "count_visible_nodes",
    title: {
      uz: "Yo'l bo'yicha ko'rinadigan tugunlar soni",
      ru: "Число видимых («хороших») узлов дерева",
      en: "Count Good Root-to-Node Peaks",
    },
    statement: {
      uz: "Ikkilik daraxt `level` berilgan. Ildizdan `u` tugunigacha bo'lgan yo'lda `u.val` dan qat'iy katta tugun bo'lmasa, `u` «ko'rinadigan» (good) tugun deyiladi. Shunday tugunlar sonini `O(n)` vaqtda qaytaring.",
      ru: "Дано бинарное дерево `level`. Узел `u` называется «хорошим», если на пути от корня до `u` нет узлов со значением строго больше `u.val`. Верните количество таких узлов за `O(n)`.",
      en: "Given binary tree `level`, a node `u` is considered 'good' if no node on the path from the root to `u` has a value strictly greater than `u.val`. Return the count of good nodes in `O(n)` time.",
    },
    constraints: {
      uz: "0 <= len(level) <= 10^4, -10^5 <= val <= 10^5",
      ru: "0 <= len(level) <= 10^4, -10^5 <= val <= 10^5",
      en: "0 <= len(level) <= 10^4, -10^5 <= val <= 10^5",
    },
    starterCode: `from collections import deque

class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build_tree(level):
    if not level or level[0] is None:
        return None
    root = TreeNode(level[0])
    q = deque([root])
    i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i])
            q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i])
            q.append(node.right)
        i += 1
    return root

def count_visible_nodes(level):
    root = build_tree(level)
    # Pass running max along root-to-node DFS
    pass
`,
    editorialMeta: {
      patternTag: "tree-dfs-running-max",
      inspiredConcepts: ["leetcode:count-good-nodes-in-binary-tree", "algomaster:tree-dfs"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[3, 1, 4, 3, null, 1, 5]]", expectedJson: "4", displayInput: "level = [3,1,4,3,null,1,5]", displayExpected: "4" },
      { id: "s2", argsJson: "[[3, 3, null, 4, 2]]", expectedJson: "3", displayInput: "level = [3,3,null,4,2]", displayExpected: "3" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "0", displayInput: "empty tree", displayExpected: "0" },
      { id: "h2", argsJson: "[[1]]", expectedJson: "1", displayInput: "single root always good", displayExpected: "1" },
      { id: "h3", argsJson: "[[-10, -20, -5, -30, -10]]", expectedJson: "3", displayInput: "all negatives with equal tie", displayExpected: "3" },
      { id: "h4", argsJson: "[[5, 5, 5, 5, 5]]", expectedJson: "5", displayInput: "all equal values are good", displayExpected: "5" },
      { id: "h5", argsJson: "[[10, 9, 8, 7, 6, 5, 4]]", expectedJson: "1", displayInput: "strictly decreasing from root", displayExpected: "1" },
      { id: "h6", argsJson: "[[1, 2, 3, 4, 5, 6, 7]]", expectedJson: "7", displayInput: "strictly increasing paths", displayExpected: "7" },
      { id: "h7", argsJson: "[[2, null, 4, 10, 8, null, null, 4]]", expectedJson: "4", displayInput: "independent branch maxima", displayExpected: "4" },
    ],
  },
  {
    id: 109,
    slug: "max-tree-path-sum",
    difficulty: "hard",
    category: "trees",
    functionName: "max_path_sum",
    title: {
      uz: "Ikkilik daraxtdagi eng katta yo'l yig'indisi",
      ru: "Максимальная сумма пути в бинарном дереве",
      en: "Binary Tree Maximum Path Sum",
    },
    statement: {
      uz: "Bo'sh bo'lmagan ikkilik daraxt `level` berilgan (qiymatlar manfiy ham bo'lishi mumkin). Istalgan tugundan boshlanib istalgan tugunda tugaydigan bo'sh bo'lmagan yo'l qiymatlarining eng katta yig'indisini `O(n)` vaqtda toping.",
      ru: "Дано непустое бинарное дерево `level` (значения могут быть отрицательными). Найдите максимальную сумму непустого пути между любыми двумя узлами за `O(n)`.",
      en: "Given a non-empty binary tree `level` (node values may be negative), return the maximum sum of any non-empty path connecting any two nodes in `O(n)` time.",
    },
    constraints: {
      uz: "1 <= node_count <= 10^4, -10^4 <= val <= 10^4",
      ru: "1 <= node_count <= 10^4, -10^4 <= val <= 10^4",
      en: "1 <= node_count <= 10^4, -10^4 <= val <= 10^4",
    },
    starterCode: `from collections import deque

class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build_tree(level):
    if not level or level[0] is None:
        return None
    root = TreeNode(level[0])
    q = deque([root])
    i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i])
            q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i])
            q.append(node.right)
        i += 1
    return root

def max_path_sum(level):
    root = build_tree(level)
    # Clamp child branch gains with max(0, gain)
    pass
`,
    editorialMeta: {
      patternTag: "tree-postorder-max-path-sum",
      inspiredConcepts: ["leetcode:binary-tree-maximum-path-sum", "algomaster:tree-dp"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 2, 3]]", expectedJson: "6", displayInput: "level = [1,2,3]", displayExpected: "6" },
      { id: "s2", argsJson: "[[-10, 9, 20, null, null, 15, 7]]", expectedJson: "42", displayInput: "15 -> 20 -> 7 = 42", displayExpected: "42" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[-3]]", expectedJson: "-3", displayInput: "single negative node", displayExpected: "-3" },
      { id: "h2", argsJson: "[[-10, -2, -5, -1, -4]]", expectedJson: "-1", displayInput: "all negative tree picks least negative", displayExpected: "-1" },
      { id: "h3", argsJson: "[[2, -1]]", expectedJson: "2", displayInput: "drops negative child", displayExpected: "2" },
      { id: "h4", argsJson: "[[5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1]]", expectedJson: "48", displayInput: "arch 7+11+4+5+8+13", displayExpected: "48" },
      { id: "h5", argsJson: "[[-2, 6, null, 0, -6]]", expectedJson: "6", displayInput: "best path is single positive node", displayExpected: "6" },
      { id: "h6", argsJson: "[[1, -2, -3, 1, 3, -2, null, -1]]", expectedJson: "3", displayInput: "positive leaf overrides negative root", displayExpected: "3" },
      { id: "h7", argsJson: "[[9, 6, -3, null, null, -6, 2, null, null, 2, null, -6, -6, -6]]", expectedJson: "16", displayInput: "tricky multi-branch negative pruning", displayExpected: "16" },
    ],
  },
  {
    id: 110,
    slug: "construct-from-preorder-inorder",
    difficulty: "hard",
    category: "trees",
    functionName: "build_tree_level",
    title: {
      uz: "Preorder va Inorder asosida daraxtni tiklash",
      ru: "Восстановление дерева по Preorder и Inorder",
      en: "Reconstruct Tree from Preorder & Inorder",
    },
    statement: {
      uz: "Takrorlanmas tugun qiymatlariga ega ikkilik daraxtning `preorder` va `inorder` ro'yxatlari berilgan. Daraxtni `O(n)` vaqtda tiklab, uni ixcham `level-order` ro'yxati ko'rinishida (oxirgi `None` larsiz) qaytaring.",
      ru: "Даны обходы `preorder` и `inorder` бинарного дерева с уникальными значениями узлов. Восстановите дерево за `O(n)` и верните его компактный массив `level-order` (без завершающих `None`).",
      en: "Given `preorder` and `inorder` traversals of a binary tree with distinct values, reconstruct the tree in `O(n)` time and return it in trimmed level-order format.",
    },
    constraints: {
      uz: "0 <= len(preorder) == len(inorder) <= 5000",
      ru: "0 <= len(preorder) == len(inorder) <= 5000",
      en: "0 <= len(preorder) == len(inorder) <= 5000",
    },
    starterCode: `from collections import deque

class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_level(root):
    if not root:
        return []
    out, q = [], deque([root])
    while q:
        node = q.popleft()
        if node is None:
            out.append(None)
        else:
            out.append(node.val)
            q.append(node.left)
            q.append(node.right)
    while out and out[-1] is None:
        out.pop()
    return out

def build_tree_level(preorder, inorder):
    # Map inorder values -> index for O(1) splits
    pass
`,
    editorialMeta: {
      patternTag: "tree-traversal-reconstruction",
      inspiredConcepts: ["leetcode:construct-binary-tree-preorder-inorder", "algomaster:tree-reconstruction"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[3, 9, 20, 15, 7], [9, 3, 15, 20, 7]]", expectedJson: "[3, 9, 20, null, null, 15, 7]", displayInput: "pre=[3,9,20,15,7], in=[9,3,15,20,7]", displayExpected: "[3,9,20,null,null,15,7]" },
      { id: "s2", argsJson: "[[-1], [-1]]", expectedJson: "[-1]", displayInput: "single negative node", displayExpected: "[-1]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], []]", expectedJson: "[]", displayInput: "empty traversals", displayExpected: "[]" },
      { id: "h2", argsJson: "[[1, 2, 3], [3, 2, 1]]", expectedJson: "[1, 2, null, 3]", displayInput: "left-skewed tree", displayExpected: "[1,2,null,3]" },
      { id: "h3", argsJson: "[[1, 2, 3], [1, 2, 3]]", expectedJson: "[1, null, 2, null, 3]", displayInput: "right-skewed tree", displayExpected: "[1,null,2,null,3]" },
      { id: "h4", argsJson: "[[4, 2, 1, 3, 6, 5, 7], [1, 2, 3, 4, 5, 6, 7]]", expectedJson: "[4, 2, 6, 1, 3, 5, 7]", displayInput: "perfect BST", displayExpected: "[4,2,6,1,3,5,7]" },
      { id: "h5", argsJson: "[[1, 2, 4, 5, 3], [4, 2, 5, 1, 3]]", expectedJson: "[1, 2, 3, 4, 5]", displayInput: "asymmetric complete tree", displayExpected: "[1,2,3,4,5]" },
      { id: "h6", argsJson: "[[10, 20, 40, 30, 50], [40, 20, 10, 30, 50]]", expectedJson: "[10, 20, 30, 40, null, null, 50]", displayInput: "outer leaves on both sides", displayExpected: "[10,20,30,40,null,null,50]" },
      { id: "h7", argsJson: "[[-5, -10, 0, 8], [-10, -5, 8, 0]]", expectedJson: "[-5, -10, 0, null, null, 8]", displayInput: "negative values with inner leaf", displayExpected: "[-5,-10,0,null,null,8]" },
    ],
  },
  {
    id: 111,
    slug: "binary-tree-cameras",
    difficulty: "hard",
    category: "trees",
    functionName: "min_tree_cameras",
    title: {
      uz: "Daraxtni kuzatuvchi minimal kameralar soni",
      ru: "Минимум камер для покрытия бинарного дерева",
      en: "Minimum Cameras to Cover Tree",
    },
    statement: {
      uz: "Ikkilik daraxt `level` berilgan. Bir tugunga o'rnatilgan kamera o'zini, ota tugunini va bevosita bolalarini kuzata oladi. Butun daraxtdagi barcha tugunlarni kuzatish uchun kerak bo'ladigan minimal kameralar sonini `O(n)` vaqtda toping.",
      ru: "Дано бинарное дерево `level`. Камера в узле контролирует сам узел, его родителя и непосредственных детей. Найдите минимальное число камер, покрывающих все узлы дерева, за `O(n)`.",
      en: "Given binary tree `level`, a camera placed at a node monitors itself, its parent, and its immediate children. Return the minimum number of cameras needed to monitor every node in `O(n)` time.",
    },
    constraints: {
      uz: "0 <= len(level) <= 10^4",
      ru: "0 <= len(level) <= 10^4",
      en: "0 <= len(level) <= 10^4",
    },
    starterCode: `from collections import deque

class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build_tree(level):
    if not level or level[0] is None:
        return None
    root = TreeNode(level[0])
    q = deque([root])
    i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i])
            q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i])
            q.append(node.right)
        i += 1
    return root

def min_tree_cameras(level):
    root = build_tree(level)
    # Postorder greedy states: 0 = needs camera, 1 = has camera, 2 = covered
    pass
`,
    editorialMeta: {
      patternTag: "tree-greedy-postorder-states",
      inspiredConcepts: ["leetcode:binary-tree-cameras", "algomaster:tree-dp"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[0, 0, null, 0, 0]]", expectedJson: "1", displayInput: "level = [0,0,null,0,0]", displayExpected: "1" },
      { id: "s2", argsJson: "[[0, 0, null, 0, null, 0, null, null, 0]]", expectedJson: "2", displayInput: "5-node chain", displayExpected: "2" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "0", displayInput: "empty tree", displayExpected: "0" },
      { id: "h2", argsJson: "[[0]]", expectedJson: "1", displayInput: "single node needs 1 camera", displayExpected: "1" },
      { id: "h3", argsJson: "[[0, 0, 0]]", expectedJson: "1", displayInput: "root covers both children", displayExpected: "1" },
      { id: "h4", argsJson: "[[0, 0, 0, 0, 0, 0, 0]]", expectedJson: "2", displayInput: "complete 7-node tree", displayExpected: "2" },
      { id: "h5", argsJson: "[[0, 0, null, 0, null, 0]]", expectedJson: "2", displayInput: "4-node path", displayExpected: "2" },
      { id: "h6", argsJson: "[[0, 0, null, 0, null, 0, null, 0, null, 0]]", expectedJson: "2", displayInput: "6-node path needs 2 cameras", displayExpected: "2" },
      { id: "h7", argsJson: JSON.stringify([Array(15).fill(0)]), expectedJson: "5", displayInput: "complete 15-node tree", displayExpected: "5" },
    ],
  },
];
