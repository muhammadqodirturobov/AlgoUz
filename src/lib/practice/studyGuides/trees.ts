import type { ProblemStudyGuide } from "./types";

const TREE_HELPER = `from collections import deque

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
    return root`;

const TO_LEVEL_HELPER = `def to_level(root):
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
    return out`;

export const TREES_STUDY_GUIDES: Record<string, ProblemStudyGuide> = {
  "tree-max-depth": {
    slug: "tree-max-depth",
    intuition: {
      uz: "Har bir tugunning chuqurligi uning bolalaridan eng chuquriga `1` qo'shilganiga teng. Bo'sh tugun `0` qaytaradi.",
      ru: "Глубина поддерева равна `1 + max(left, right)`. Пустое поддерево даёт `0`.",
      en: "Each subtree's height is `1 + max(depth(left), depth(right))`, with `0` for `None`.",
    },
    bruteForce: {
      title: { uz: "Rekursiv DFS", ru: "Рекурсивный DFS", en: "Recursive DFS" },
      summary: { uz: "Har bir tugundan chap va o'ng chuqurlikni rekursiv so'raymiz.", ru: "Рекурсивно вычисляем глубину обоих поддеревьев.", en: "Recursively compute left and right heights." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      complexityNote: { uz: "Juda chuqur zanjirlarda rekursiya steki `O(n)` ga chiqadi.", ru: "На вырожденном дереве стек вызовов достигает `O(n)`.", en: "Call stack reaches `O(n)` on skewed trees." },
      code: `${TREE_HELPER}

def max_tree_depth(level):
    def dfs(node):
        if not node:
            return 0
        return 1 + max(dfs(node.left), dfs(node.right))
    return dfs(build_tree(level))`,
    },
    optimal: {
      title: { uz: "Iterativ BFS (qatlam sanash)", ru: "Итеративный BFS по уровням", en: "Iterative Level-Order BFS" },
      summary: { uz: "Har bir qatlamni `deque` bilan sanab rekursiya chegarasidan saqlanamiz.", ru: "Считает уровни без риска переполнения стека рекурсии.", en: "Counts depth level-by-level with no recursion limit risk." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(w)",
      complexityNote: { uz: "`w` — eng keng qatlam kengligi.", ru: "`w` — максимальная ширина дерева.", en: "Linear time; `O(w)` queue width." },
      code: `${TREE_HELPER}

def max_tree_depth(level):
    root = build_tree(level)
    if not root:
        return 0
    q = deque([root])
    depth = 0
    while q:
        depth += 1
        for _ in range(len(q)):
            node = q.popleft()
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
    return depth`,
    },
    edgeCases: [
      { uz: "Bo'sh ro'yxat `[]` va `[None]` -> `0`.", ru: "Пустое дерево и `[None]` -> `0`.", en: "Empty `[]` and `[None]` return `0`." },
      { uz: "Bir tomonga og'gan zanjirsimon daraxtlar.", ru: "Вырожденные односторонние цепочки.", en: "Left- and right-skewed chains." },
    ],
    commonMistakes: [
      { uz: "Tugunlar soni o'rniga qirralar sonini (`depth - 1`) qaytarish.", ru: "Вернуть число рёбер вместо числа узлов.", en: "Returning edge count (`height - 1`) instead of node count." },
      { uz: "`level` massiv uzunligidan `log2(n)` deb taxmin qilish — siyrak daraxtlarda xato.", ru: "Считать глубину через `len(level)` — ломается на разреженных деревьях.", en: "Estimating depth from `len(level)` fails on skewed or sparse inputs." },
    ],
    relatedSlugs: ["diameter-binary-tree", "level-order-rows"],
  },
  "invert-binary-tree": {
    slug: "invert-binary-tree",
    intuition: {
      uz: "Ko'zgu aksiga aylantirish uchun har bir tugunning `left` va `right` ko'rsatkichlarini almashtirib chiqish kifoya.",
      ru: "Инверсия сводится к обмену `left` и `right` у каждого непустого узла дерева.",
      en: "Inverting a tree simply swaps `left` and `right` pointers at every node.",
    },
    bruteForce: {
      title: { uz: "Rekursiv almashtirish", ru: "Рекурсивный обмен", en: "Recursive Postorder Swap" },
      summary: { uz: "Avval bolalarni almashtirib, so'ng o'z ko'rsatkichlarini o'giramiz.", ru: "Рекурсивно меняем поддеревья местами.", en: "Recursively invert left and right children." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      complexityNote: { uz: "Har bir tugun bir marta ko'riladi.", ru: "Один визит на каждый узел.", en: "One visit per node." },
      code: `${TREE_HELPER}

${TO_LEVEL_HELPER}

def invert_tree(level):
    def inv(node):
        if not node:
            return None
        node.left, node.right = inv(node.right), inv(node.left)
        return node
    return to_level(inv(build_tree(level)))`,
    },
    optimal: {
      title: { uz: "Iterativ BFS almashtirish", ru: "Итеративный BFS обмен", en: "Iterative BFS Swap" },
      summary: { uz: "Rekursiyasiz navbat orqali har bir tugun bolalarini almashtiramiz.", ru: "Без рекурсии с помощью очереди `deque`.", en: "Swaps children iteratively with no call stack overhead." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(w)",
      complexityNote: { uz: "Chiziqli vaqt; `to_level` oxirgi `None` larni tozalaydi.", ru: "Линейное время; завершающие `None` обрезаются.", en: "Linear time with trimmed level-order serialization." },
      code: `${TREE_HELPER}

${TO_LEVEL_HELPER}

def invert_tree(level):
    root = build_tree(level)
    if not root:
        return []
    q = deque([root])
    while q:
        node = q.popleft()
        node.left, node.right = node.right, node.left
        if node.left:
            q.append(node.left)
        if node.right:
            q.append(node.right)
    return to_level(root)`,
    },
    edgeCases: [
      { uz: "Yolg'iz chap bola o'ngga o'tganda `[1, 2] -> [1, None, 2]` bo'ladi.", ru: "Левый ребёнок становится правым: `[1, 2] -> [1, None, 2]`.", en: "A lone left child shifts right (`[1, 2] -> [1, None, 2]`)." },
      { uz: "Simmetrik daraxt o'zgarmaydi.", ru: "Симметричное дерево остаётся прежним.", en: "Symmetric trees remain unchanged." },
    ],
    commonMistakes: [
      { uz: "Qatlam massivini teskari qilish (`row[::-1]`) — ichki `None` lar o'rni buziladi!", ru: "Просто переворачивать уровни без учёта `None`.", en: "Reversing level arrays fails when absent children appear asymmetrically." },
      { uz: "`node.left = node.right` yozib eski chap bolani yo'qotib yuborish.", ru: "Перезаписать `node.left` до сохранения старой ссылки.", en: "Overwriting `node.left` before saving it (use tuple swap)." },
    ],
    relatedSlugs: ["identical-trees-check", "level-order-rows"],
  },
  "identical-trees-check": {
    slug: "identical-trees-check",
    intuition: {
      uz: "Ikkita daraxt bir xil bo'lishi uchun ildizlar teng bo'lishi hamda chap-chap va o'ng-o'ng qism daraxtlar ham aynan teng bo'lishi shart.",
      ru: "Два дерева совпадают тогда и только тогда, когда равны корни, левые поддеревья и правые поддеревья.",
      en: "Two trees match iff their root values match and both corresponding subtrees match structurally and by value.",
    },
    bruteForce: {
      title: { uz: "Rekursiv juftlik taqqoslash", ru: "Рекурсивное сравнение пар", en: "Recursive Pair DFS" },
      summary: { uz: "Har bir `(p, q)` juftligini chuqurlik bo'ylab solishtiramiz.", ru: "Сравниваем узлы рекурсивно.", en: "Recursively compare matching node pairs." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      complexityNote: { uz: "Birinchi farqda darhol `False` qaytaradi.", ru: "Выходит сразу при первом расхождении.", en: "Short-circuits at the first mismatch." },
      code: `${TREE_HELPER}

def are_trees_equal(a, b):
    def same(p, q):
        if not p and not q:
            return True
        if not p or not q or p.val != q.val:
            return False
        return same(p.left, q.left) and same(p.right, q.right)
    return same(build_tree(a), build_tree(b))`,
    },
    optimal: {
      title: { uz: "Iterativ navbatli juftlik tekshiruvi", ru: "Итеративное сравнение через очередь", en: "Iterative Pair Queue" },
      summary: { uz: "Rekursiyasiz `(p, q)` juftliklarini `deque` da tekshiramiz.", ru: "Проверяет пары узлов итеративно.", en: "Checks node pairs iteratively without recursion depth limits." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(w)",
      complexityNote: { uz: "Tuzilish va qiymatni aniq solishtiradi.", ru: "Точно проверяет и форму, и значения.", en: "Verifies exact shape and node values." },
      code: `${TREE_HELPER}

def are_trees_equal(a, b):
    q = deque([(build_tree(a), build_tree(b))])
    while q:
        p, r = q.popleft()
        if not p and not r:
            continue
        if not p or not r or p.val != r.val:
            return False
        q.append((p.left, r.left))
        q.append((p.right, r.right))
    return True`,
    },
    edgeCases: [
      { uz: "Oxirida ortiqcha `None` bo'lgan `[1, 2, 3, None, None]` va `[1, 2, 3]` bir xil!", ru: "Завершающие `None` задают то же дерево.", en: "Trailing `None` padding encodes the same tree." },
      { uz: "Teng qiymatlar to'plami, lekin chap/o'ng almashgan -> `False`.", ru: "Одинаковые числа при разной форме -> `False`.", en: "Same values with swapped shapes return `False`." },
    ],
    commonMistakes: [
      { uz: "Ro'yxatlarni to'g'ridan-to'g'ri `a == b` bilan solishtirish.", ru: "Прямое сравнение `a == b` чувствительно к завершающим `None`.", en: "Comparing raw arrays `a == b` fails on trailing `None`." },
      { uz: "Faqat `inorder` ro'yxatlarini solishtirish — turli tuzilmalar bir xil `inorder` beradi!", ru: "Сравнение только `inorder` игнорирует форму дерева.", en: "Comparing only inorder traversals misses structural differences." },
    ],
    relatedSlugs: ["invert-binary-tree", "tree-max-depth"],
  },
  "root-to-leaf-path-sum": {
    slug: "root-to-leaf-path-sum",
    intuition: {
      uz: "Pastga tushayotganda qolgan yig'indi `rem = target - node.val` ni yuboramiz. Faqat ikkala bolasi ham `None` bo'lgan barg tugunda `rem == 0` ni tekshiramiz.",
      ru: "Передаём вниз остаток `target - node.val` и проверяем равенство `0` исключительно в листе.",
      en: "Pass the remaining target down to children and test `rem == node.val` strictly at leaf nodes.",
    },
    bruteForce: {
      title: { uz: "Barcha yo'llarni yig'ib tekshirish", ru: "Собрать все пути и проверить суммы", en: "Collect All Root-to-Leaf Paths" },
      summary: { uz: "Har bir barggacha bo'lgan yig'indilar ro'yxatini tuzamiz.", ru: "Записываем суммы всех корневых путей.", en: "Accumulate every leaf sum into a list." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Barcha barg yig'indilarini saqlaydi.", ru: "Хранит суммы всех листьев.", en: "Stores every leaf sum before checking." },
      code: `${TREE_HELPER}

def has_path_sum(level, target):
    root = build_tree(level)
    if not root:
        return False
    sums = []
    def dfs(node, cur):
        if not node:
            return
        cur += node.val
        if not node.left and not node.right:
            sums.append(cur)
            return
        dfs(node.left, cur)
        dfs(node.right, cur)
    dfs(root, 0)
    return target in sums`,
    },
    optimal: {
      title: { uz: "Erta to'xtaydigan DFS", ru: "DFS с ранним выходом", en: "Short-Circuiting Leaf DFS" },
      summary: { uz: "Birinchi mos barg topilishi bilan `True` qaytaradi.", ru: "Возвращает `True` сразу при первом совпадении.", en: "Returns `True` immediately on the first matching leaf." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      complexityNote: { uz: "Qo'shimcha ro'yxatsiz `O(h)` stek.", ru: "Без вспомогательного списка сумм.", en: "No extra list beyond recursion stack." },
      code: `${TREE_HELPER}

def has_path_sum(level, target):
    def dfs(node, rem):
        if not node:
            return False
        rem -= node.val
        if not node.left and not node.right:
            return rem == 0
        return dfs(node.left, rem) or dfs(node.right, rem)
    return dfs(build_tree(level), target)`,
    },
    edgeCases: [
      { uz: "Bo'sh daraxt va `target = 0` -> `False` (barg yo'q!).", ru: "Пустое дерево и `target = 0` -> `False`.", en: "Empty tree with `target = 0` returns `False`." },
      { uz: "Ichki tugunda yig'indi `target` ga yetsa ham barg bo'lmasa `False`.", ru: "Промежуточный узел не считается листом.", en: "Partial prefix sums stopping at internal nodes do not count." },
    ],
    commonMistakes: [
      { uz: "`not node` bo'lganda `rem == 0` qaytarish — bitta bolali tugunda xato beradi!", ru: "Проверять `rem == 0` на `None` вместо листа.", en: "Checking `rem == 0` at `None` mistakenly accepts one-child internal nodes." },
      { uz: "`rem < 0` bo'lsa kesish — manfiy tugunlar yig'indini yana kamaytirishi mumkin.", ru: "Отсекать при `rem < 0` при наличии отрицательных чисел.", en: "Pruning negative remaining targets breaks negative node values." },
    ],
    relatedSlugs: ["max-tree-path-sum", "count-good-path-nodes"],
  },
  "diameter-binary-tree": {
    slug: "diameter-binary-tree",
    intuition: {
      uz: "Har bir tugunda ikki shox uchrashib `lh + rh` qirrali yo'l hosil qiladi. Postorder DFS da bitta o'tishda ham balandlikni, ham global maksimum `lh + rh` ni hisoblaymiz.",
      ru: "В каждом узле сходятся левая и правая ветви длиной `lh + rh` рёбер. Postorder-обход вычисляет высоту и диаметр за один проход `O(n)`.",
      en: "Each node anchors a candidate path of `left_height + right_height` edges. Postorder DFS computes both heights and the global maximum in one pass.",
    },
    bruteForce: {
      title: { uz: "Har tugun uchun balandlikni qayta hisoblash", ru: "Пересчёт высоты для каждого узла", en: "Top-Down Height Recalculation" },
      summary: { uz: "Har bir tugundan chap/o'ng balandlikni alohida `O(n)` da olamiz.", ru: "Заново вычисляем высоты поддеревьев из каждого узла.", en: "Recompute subtree heights from every node." },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(h)",
      complexityNote: { uz: "Zanjirsimon daraxtda kvadratga chiqadi.", ru: "Квадратично на вырожденном дереве.", en: "Quadratic on skewed trees." },
      code: `${TREE_HELPER}

def binary_tree_diameter(level):
    def height(node):
        if not node:
            return 0
        return 1 + max(height(node.left), height(node.right))
    def solve(node):
        if not node:
            return 0
        through = height(node.left) + height(node.right)
        return max(through, solve(node.left), solve(node.right))
    return solve(build_tree(level))`,
    },
    optimal: {
      title: { uz: "Bir o'tishli Postorder DFS", ru: "Однопроходный Postorder DFS", en: "Single-Pass Postorder DFS" },
      summary: { uz: "Global `best` ni yangilab, otasiga `1 + max(lh, rh)` qaytaramiz.", ru: "Обновляет максимум `lh + rh` и возвращает высоту `1 + max(lh, rh)`.", en: "Updates `best` with `lh + rh` and returns `1 + max(lh, rh)`." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      complexityNote: { uz: "Har bir tugun faqat bir marta ko'riladi.", ru: "Каждый узел посещается ровно раз.", en: "Optimal linear time." },
      code: `${TREE_HELPER}

def binary_tree_diameter(level):
    best = 0
    def dfs(node):
        nonlocal best
        if not node:
            return 0
        lh = dfs(node.left)
        rh = dfs(node.right)
        if lh + rh > best:
            best = lh + rh
        return 1 + max(lh, rh)
    dfs(build_tree(level))
    return best`,
    },
    edgeCases: [
      { uz: "Bo'sh yoki 1 tugunli daraxt -> `0` qirra.", ru: "Пустое дерево или 1 узел -> `0`.", en: "Empty and single-node trees have diameter `0`." },
      { uz: "Eng uzun yo'l ildizdan o'tmay chap qism daraxt ichida joylashishi mumkin.", ru: "Диаметр может целиком лежать внутри поддерева.", en: "Longest path can stay completely inside one subtree." },
    ],
    commonMistakes: [
      { uz: "Qirralar soni o'rniga tugunlar sonini (`lh + rh + 1`) qaytarish.", ru: "Прибавить лишнюю `+1` к `lh + rh`.", en: "Adding `+1` (counting nodes instead of edges)." },
      { uz: "Faqat ildizdagi `height(left) + height(right)` ni olish.", ru: "Считать сумму высот только в корне.", en: "Checking only the root misses deeper subtree diameters." },
    ],
    relatedSlugs: ["tree-max-depth", "max-tree-path-sum"],
  },
  "level-order-rows": {
    slug: "level-order-rows",
    intuition: {
      uz: "BFS navbatida har qatlam boshlanishida `len(q)` ni eslab qolsak, ichki sikl aynan bitta chuqurlikdagi barcha tugunlarni bitta `row` ro'yxatiga yig'adi.",
      ru: "Фиксируя `len(q)` перед внутренним циклом, мы отделяем ровно один уровень дерева.",
      en: "Snapshotting `len(q)` before dequeuing isolates exactly one depth level per outer iteration.",
    },
    bruteForce: {
      title: { uz: "Chuqurlik indeksli DFS", ru: "DFS с передачей глубины", en: "Depth-Indexed DFS" },
      summary: { uz: "Har bir tugunni `rows[depth]` ro'yxatiga qo'shamiz.", ru: "Записываем узлы в `rows[depth]`.", en: "Append each node into `rows[depth]` via preorder DFS." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Chiziqli, lekin rekursiya stekidan foydalanadi.", ru: "Использует стек рекурсии.", en: "Uses recursion stack instead of explicit queue." },
      code: `${TREE_HELPER}

def level_order_groups(level):
    rows = []
    def dfs(node, d):
        if not node:
            return
        if d == len(rows):
            rows.append([])
        rows[d].append(node.val)
        dfs(node.left, d + 1)
        dfs(node.right, d + 1)
    dfs(build_tree(level), 0)
    return rows`,
    },
    optimal: {
      title: { uz: "Iterativ BFS (`deque`)", ru: "Итеративный BFS (`deque`)", en: "Iterative Level-Order BFS" },
      summary: { uz: "Standart navbatli yondashuv, chuqur daraxtlarda ham xavfsiz.", ru: "Классический обход в ширину без рекурсии.", en: "Canonical queue-based BFS safe at any depth." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Har bir tugun bir marta kiradi va chiqadi.", ru: "Один push/pop на узел.", en: "One enqueue and dequeue per node." },
      code: `${TREE_HELPER}

def level_order_groups(level):
    root = build_tree(level)
    if not root:
        return []
    q = deque([root])
    rows = []
    while q:
        row = []
        for _ in range(len(q)):
            node = q.popleft()
            row.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        rows.append(row)
    return rows`,
    },
    edgeCases: [
      { uz: "Bo'sh daraxt `[]` va `[None]` -> `[]`.", ru: "Пустое дерево -> `[]`.", en: "Empty and `[None]` return `[]`." },
      { uz: "Chuqurligi katta egri daraxtlar (`[[1],[2],[3],[4]]`).", ru: "Односторонние ветви.", en: "Skewed chains yield one-element rows." },
    ],
    commonMistakes: [
      { uz: "Qatlam o'lchamini saqlamasdan bitta tekis ro'yxat qaytarish.", ru: "Не сохранять `len(q)` перед обходом уровня.", en: "Forgetting to bound the inner loop by the level's starting queue length." },
      { uz: "`list.pop(0)` ishlatib `O(n²)` sekinlashuvga tushish.", ru: "Использовать `list.pop(0)` вместо `deque.popleft()`.", en: "Using `list.pop(0)` instead of `deque.popleft()`." },
    ],
    relatedSlugs: ["right-side-view-nodes", "tree-max-depth"],
  },
  "right-side-view-nodes": {
    slug: "right-side-view-nodes",
    intuition: {
      uz: "O'ngdan qaraganda har qatlamning eng oxirgi tuguni ko'rinadi — chap shox o'ngdan chuqurroq bo'lsa ham o'sha qatlamning oxirgi tuguni bo'lib ko'rinadi.",
      ru: "Справа виден ровно последний узел каждого уровня BFS — даже если он находится в левом поддереве.",
      en: "Each level's rightmost node is visible from the right, whether it lives in the right or deeper left subtree.",
    },
    bruteForce: {
      title: { uz: "To'liq level-order + oxirgi elementlar", ru: "Полный level-order + последний элемент", en: "Level-Order Last Elements" },
      summary: { uz: "Avval barcha qatlamlarni yig'ib `[row[-1] for row in rows]` olamiz.", ru: "Собираем все уровни и берём последние элементы.", en: "Build all level rows and take `row[-1]` from each." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Ortiqcha `row` ro'yxatlarini saqlaydi.", ru: "Хранит лишние списки уровней.", en: "Allocates unnecessary intermediate row lists." },
      code: `${TREE_HELPER}

def right_side_view(level):
    root = build_tree(level)
    if not root:
        return []
    q = deque([root])
    rows = []
    while q:
        row = []
        for _ in range(len(q)):
            node = q.popleft()
            row.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        rows.append(row)
    return [r[-1] for r in rows]`,
    },
    optimal: {
      title: { uz: "Har qatlamda oxirgi tugunni olish", ru: "Запись только последнего узла уровня", en: "Direct Last-In-Level BFS" },
      summary: { uz: "Oraliq ro'yxatsiz `i == size - 1` tugunini darhol natijaga yozamiz.", ru: "Сохраняет только один элемент на каждый уровень.", en: "Stores only one value per level while scanning BFS." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(w)",
      complexityNote: { uz: "Minimal qo'shimcha xotira.", ru: "Оптимально по памяти.", en: "Clean `O(w)` queue space." },
      code: `${TREE_HELPER}

def right_side_view(level):
    root = build_tree(level)
    if not root:
        return []
    q = deque([root])
    out = []
    while q:
        size = len(q)
        for i in range(size):
            node = q.popleft()
            if i == size - 1:
                out.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
    return out`,
    },
    edgeCases: [
      { uz: "Chap shox chuqurroq (`[1, 2, 3, 4] -> [1, 3, 4]`).", ru: "Левая ветвь глубже правой.", en: "Deeper left subtree becomes visible (`[1, 2, 3, 4] -> [1, 3, 4]`)." },
      { uz: "Bo'sh daraxt `[] -> []`.", ru: "Пустое дерево -> `[]`.", en: "Empty tree returns `[]`." },
    ],
    commonMistakes: [
      { uz: "Faqat `curr = curr.right` yurib chap qism daraxtdagi chuqur tugunlarni ko'rmaslik.", ru: "Спускаться только по `node.right`.", en: "Following only `node.right` misses deeper left-side nodes." },
      { uz: "`i == 0` olib chap ko'rinishni qaytarish.", ru: "Взять первый узел уровня вместо последнего.", en: "Checking `i == 0` returns the left view instead." },
    ],
    relatedSlugs: ["level-order-rows", "tree-max-depth"],
  },
  "validate-bst-bounds": {
    slug: "validate-bst-bounds",
    intuition: {
      uz: "BST sharti mahalliy emas, global: o'ng qism daraxtdagi HAR BIR tugun ildizdan qat'iy katta bo'lishi kerak. Shuning uchun `(low, high)` chegaralarini pastga uzatamiz.",
      ru: "Инвариант BST глобальный: каждый потомок справа обязан быть строго больше всех левых предков. Передаём строгий интервал `(low, high)`.",
      en: "The BST invariant is global across entire subtrees, not just parent-child pairs. Propagate strict `(low, high)` bounds downward.",
    },
    bruteForce: {
      title: { uz: "Inorder ro'yxatning qat'iy o'sishini tekshirish", ru: "Проверка строгого возрастания Inorder", en: "Inorder Sorted Check" },
      summary: { uz: "Inorder qiymatlarini yig'ib qo'shni juftliklar `<` ekanini tekshiramiz.", ru: "Собираем `inorder` и проверяем `vals[i] > vals[i - 1]`.", en: "Collect inorder values and verify strict increase." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Xato birinchi tugunda bo'lsa ham butun daraxtni saqlaydi.", ru: "Хранит весь список значений.", en: "Buffers all `n` values before checking." },
      code: `${TREE_HELPER}

def is_valid_bst(level):
    vals = []
    def inorder(node):
        if not node:
            return
        inorder(node.left)
        vals.append(node.val)
        inorder(node.right)
    inorder(build_tree(level))
    return all(vals[i] > vals[i - 1] for i in range(1, len(vals)))`,
    },
    optimal: {
      title: { uz: "Chegarali DFS (`low < val < high`)", ru: "DFS со строгими границами `(low, high)`", en: "Strict Bounds DFS" },
      summary: { uz: "Birinchi qoidabuzarlikda darhol `False` qaytaradi.", ru: "Мгновенный выход при нарушении границ.", en: "Short-circuits immediately upon any violation." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      complexityNote: { uz: "Qo'shimcha massiv talab qilmaydi.", ru: "Без массива значений.", en: "No value array allocation." },
      code: `${TREE_HELPER}

def is_valid_bst(level):
    def check(node, low, high):
        if not node:
            return True
        if not (low < node.val < high):
            return False
        return check(node.left, low, node.val) and check(node.right, node.val, high)
    return check(build_tree(level), float("-inf"), float("inf"))`,
    },
    edgeCases: [
      { uz: "Takroriy qiymatlar (`[2, 2, 2] -> False`) qat'iy BST emas.", ru: "Дубликаты запрещены (`[2, 2, 2] -> False`).", en: "Duplicate values fail strict BST inequality." },
      { uz: "Chuquroqdagi tugun ildiz chegarasini buzishi (`[5, 4, 6, None, None, 3, 7] -> False`).", ru: "Нарушение границы прадеда (`3 < 5` в правом поддереве).", en: "Deep descendant violating an ancestor bound (`[5, 4, 6, None, None, 3, 7] -> False`)." },
    ],
    commonMistakes: [
      { uz: "Faqat `node.left.val < node.val < node.right.val` ni tekshirish.", ru: "Проверять только непосредственных детей.", en: "Checking only immediate children misses ancestor violations." },
      { uz: "`<=` ishlatib takroriy qiymatli daraxtni `True` deb qabul qilish.", ru: "Использовать `<=` вместо строгого `<`.", en: "Using `<=` instead of strict `<`." },
    ],
    relatedSlugs: ["kth-smallest-in-bst", "bst-lowest-common-ancestor"],
  },
  "kth-smallest-in-bst": {
    slug: "kth-smallest-in-bst",
    intuition: {
      uz: "BST ni `inorder` tartibida aylansak tugunlar qat'iy o'sishda keladi. Iterativ stek yordamida aynan `k`-chi elementda to'xtaymiz.",
      ru: "`Inorder`-обход BST выдаёт элементы по возрастанию. Итеративный стек останавливается ровно на `k`-м элементе.",
      en: "Inorder traversal yields BST values sorted ascending. An iterative stack stops the moment the `k`-th node is popped.",
    },
    bruteForce: {
      title: { uz: "To'liq inorder + indeks", ru: "Полный inorder + индекс", en: "Full Inorder List" },
      summary: { uz: "Hamma qiymatlarni yig'ib `vals[k - 1]` ni olamiz.", ru: "Собираем все значения и берём `vals[k - 1]`.", en: "Collect all inorder values and index `k - 1`." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "`k = 1` bo'lsa ham butun daraxtni aylanadi.", ru: "Всегда обходит всё дерево.", en: "Visits all `n` nodes even when `k = 1`." },
      code: `${TREE_HELPER}

def kth_smallest_bst(level, k):
    vals = []
    def inorder(node):
        if not node:
            return
        inorder(node.left)
        vals.append(node.val)
        inorder(node.right)
    inorder(build_tree(level))
    return vals[k - 1]`,
    },
    optimal: {
      title: { uz: "Erta to'xtaydigan iterativ inorder", ru: "Итеративный inorder с ранней остановкой", en: "Early-Exit Iterative Inorder" },
      summary: { uz: "Faqat `k` ta tugun va balandlik `h` qadar yuradi.", ru: "Работает за `O(h + k)` времени и `O(h)` памяти.", en: "Stops immediately at the `k`-th smallest node (`O(h + k)`)." },
      timeComplexity: "O(h + k)",
      spaceComplexity: "O(h)",
      complexityNote: { uz: "Kichik `k` da sezilarli tezroq.", ru: "Выгодно при малом `k`.", en: "Faster when `k` is small relative to `n`." },
      code: `${TREE_HELPER}

def kth_smallest_bst(level, k):
    stack = []
    curr = build_tree(level)
    while stack or curr:
        while curr:
            stack.append(curr)
            curr = curr.left
        curr = stack.pop()
        k -= 1
        if k == 0:
            return curr.val
        curr = curr.right
    return -1`,
    },
    edgeCases: [
      { uz: "`k = 1` (minimum) va `k = n` (maksimum).", ru: "`k = 1` и `k = n`.", en: "Boundary queries `k = 1` and `k = n`." },
      { uz: "Manfiy sonli va bir tomonga egilgan BST lar.", ru: "Отрицательные значения и вырожденные BST.", en: "Negative values and skewed BST chains." },
    ],
    commonMistakes: [
      { uz: "0-indeksli deb `vals[k]` ni qaytarish (`k - 1` kerak).", ru: "Забыть, что `k` начинается с `1`.", en: "Treating 1-indexed `k` as 0-indexed." },
      { uz: "`inorder` o'rniga `preorder` yoki `level-order` ishlatish.", ru: "Использовать `preorder` вместо `inorder`.", en: "Using preorder instead of inorder traversal." },
    ],
    relatedSlugs: ["validate-bst-bounds", "bst-lowest-common-ancestor"],
  },
  "bst-lowest-common-ancestor": {
    slug: "bst-lowest-common-ancestor",
    intuition: {
      uz: "BST tartibi tufayli `p` va `q` qaysi tomonda ekanini darhol bilamiz: ikkalasi ham kichik bo'lsa chapga, katta bo'lsa o'ngga yurish; birinchi ajralish nuqtasi — aniq LCA.",
      ru: "Благодаря порядку BST мы идём влево, если оба `< curr.val`, и вправо, если оба `> curr.val`. Первая точка разделения — LCA.",
      en: "Move left while both `p, q < curr.val` and right while both `> curr.val`. The first split point (or match) is the exact LCA.",
    },
    bruteForce: {
      title: { uz: "Ikkala yo'lni saqlab solishtirish", ru: "Сравнение путей от корня", en: "Store & Compare Root Paths" },
      summary: { uz: "`p` va `q` ga bo'lgan yo'llarni yig'ib oxirgi umumiy tugunni qaytaramiz.", ru: "Находим последний общий узел двух путей.", en: "Collect paths to `p` and `q` and take the last shared node." },
      timeComplexity: "O(h)",
      spaceComplexity: "O(h)",
      complexityNote: { uz: "Ikki yo'l ro'yxatini saqlaydi.", ru: "Хранит два списка предков.", en: "Stores two ancestor lists." },
      code: `${TREE_HELPER}

def bst_lca_value(level, p, q):
    def path_to(root, target):
        out, cur = [], root
        while cur:
            out.append(cur.val)
            if target < cur.val:
                cur = cur.left
            elif target > cur.val:
                cur = cur.right
            else:
                break
        return out
    root = build_tree(level)
    pa, pb = path_to(root, p), path_to(root, q)
    lca = pa[0]
    for a, b in zip(pa, pb):
        if a == b:
            lca = a
        else:
            break
    return lca`,
    },
    optimal: {
      title: { uz: "Bir yo'lakay ajralish nuqtasini topish", ru: "Прямой спуск до точки разделения", en: "Iterative Split-Point Walk" },
      summary: { uz: "Hech qanday qo'shimcha massivsiz `O(h)` vaqt va `O(1)` xotira.", ru: "Константная память `O(1)`.", en: "Pure pointer walk in `O(h)` time and `O(1)` extra space." },
      timeComplexity: "O(h)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Muvozanatli BST da `O(log n)`.", ru: "На сбалансированном BST — `O(log n)`.", en: "`O(log n)` on balanced BSTs." },
      code: `${TREE_HELPER}

def bst_lca_value(level, p, q):
    curr = build_tree(level)
    while curr:
        if p < curr.val and q < curr.val:
            curr = curr.left
        elif p > curr.val and q > curr.val:
            curr = curr.right
        else:
            return curr.val
    return -1`,
    },
    edgeCases: [
      { uz: "Tugunlardan biri ikkinchisining ajdodi (`p = 2, q = 4 -> 2`).", ru: "Один узел является предком другого.", en: "One target is an ancestor of the other (`p = 2, q = 4 -> 2`)." },
      { uz: "`p > q` tartibida berilishi mumkin.", ru: "Порядок `p` и `q` произвольный.", en: "Works regardless of whether `p < q` or `p > q`." },
    ],
    commonMistakes: [
      { uz: "`p < curr.val < q` deb yozib `p > q` holatini unutish.", ru: "Предполагать, что всегда `p < q`.", en: "Assuming `p < q` without handling swapped input order." },
      { uz: "Butun daraxtni `O(n)` aylanish — BST tartibidan foydalanmaslik.", ru: "Не использовать свойство BST для `O(h)`.", en: "Running generic `O(n)` tree LCA instead of `O(h)` BST descent." },
    ],
    relatedSlugs: ["validate-bst-bounds", "kth-smallest-in-bst"],
  },
  "count-good-path-nodes": {
    slug: "count-good-path-nodes",
    intuition: {
      uz: "Ildizdan har bir tugungacha yo'l bo'ylab eng katta qiymat (`max_so_far`) ni uzatamiz. Agar `node.val >= max_so_far` bo'lsa tugun ko'rinadigan (good) hisoblanadi.",
      ru: "Передаём текущий максимум пути от корня. Узел «хороший», если `node.val >= max_so_far`.",
      en: "Pass the maximum value seen along the path from root. A node is good iff `node.val >= max_so_far`.",
    },
    bruteForce: {
      title: { uz: "Iterativ stekli DFS", ru: "Итеративный DFS со стеком", en: "Iterative Stack DFS" },
      summary: { uz: "Stekda `(node, max_so_far)` juftliklarini saqlaymiz.", ru: "Храним `(node, max_so_far)` в стеке.", en: "Track `(node, max_so_far)` frames iteratively." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Chuqur daraxtlarda rekursiyasiz xavfsiz.", ru: "Безопасен на глубоких деревьях.", en: "Avoids recursion depth limits." },
      code: `${TREE_HELPER}

def count_visible_nodes(level):
    root = build_tree(level)
    if not root:
        return 0
    stack = [(root, root.val)]
    count = 0
    while stack:
        node, mx = stack.pop()
        if node.val >= mx:
            count += 1
            mx = node.val
        if node.left:
            stack.append((node.left, mx))
        if node.right:
            stack.append((node.right, mx))
    return count`,
    },
    optimal: {
      title: { uz: "Preorder DFS (rekursiv)", ru: "Рекурсивный Preorder DFS", en: "Preorder DFS with Path Max" },
      summary: { uz: "Har bir shox mustaqil ravishda o'z `max_so_far` qiymatiga ega.", ru: "Каждая ветвь хранит собственный максимум пути.", en: "Each branch independently tracks its ancestor maximum." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      complexityNote: { uz: "Har bir tugunga bir marta tashrif.", ru: "Один визит на узел.", en: "Single linear traversal." },
      code: `${TREE_HELPER}

def count_visible_nodes(level):
    root = build_tree(level)
    if not root:
        return 0
    def dfs(node, mx):
        if not node:
            return 0
        good = 1 if node.val >= mx else 0
        nxt_mx = max(mx, node.val)
        return good + dfs(node.left, nxt_mx) + dfs(node.right, nxt_mx)
    return dfs(root, root.val)`,
    },
    edgeCases: [
      { uz: "Barcha tugunlar manfiy (`[-10, -20, -5, -30, -10] -> 3`).", ru: "Все узлы отрицательные.", en: "All-negative trees work when starting from `root.val`." },
      { uz: "Teng qiymatlar ham good hisoblanadi (`>=`).", ru: "Равные значения тоже считаются «хорошими».", en: "Equal ancestor values still count (`>=`)." },
    ],
    commonMistakes: [
      { uz: "`max_so_far` ni `0` dan boshlab manfiy daraxtda `0` qaytarish.", ru: "Инициализировать максимум нулём вместо `root.val`.", en: "Initializing `max_so_far = 0` fails all-negative trees." },
      { uz: "Global o'zgaruvchi `max_so_far` ishlatib qo'shni shoxga ta'sir o'tkazish.", ru: "Общий глобальный максимум портит соседние ветви.", en: "Mutating a shared max across sibling subtrees." },
    ],
    relatedSlugs: ["root-to-leaf-path-sum", "max-tree-path-sum"],
  },
  "max-tree-path-sum": {
    slug: "max-tree-path-sum",
    intuition: {
      uz: "Har bir tugunda ikki farqli narsani hisoblaymiz: 1) otasiga uzatish mumkin bo'lgan bitta eng yaxshi shox (`node.val + max(lg, rg)`); 2) shu tugundan o'tadigan eng yaxshi ark yo'li (`node.val + lg + rg`). Manfiy bolalarni `max(0, gain)` bilan kesamiz.",
      ru: "Для каждого узла различаем две величины: одну ветвь для родителя (`val + max(lg, rg)`) и полный путь-арку для ответа (`val + lg + rg`). Отрицательные ветви обнуляем.",
      en: "Separate the single-branch gain returned to the parent (`val + max(lg, rg)`) from the arch path updating global `best` (`val + lg + rg`), clamping negative child gains to `0`.",
    },
    bruteForce: {
      title: { uz: "Iterativ postorder DP", ru: "Итеративный postorder DP", en: "Iterative Postorder DP" },
      summary: { uz: "Rekursiyasiz lug'atda har bir tugun shox foydasini saqlaymiz.", ru: "Храним лучший односторонний вклад каждого узла.", en: "Compute child gains bottom-up without recursion." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Chuqur daraxtlarda stek xavfsiz.", ru: "Без риска переполнения стека.", en: "Safe on deeply skewed trees." },
      code: `${TREE_HELPER}

def max_path_sum(level):
    root = build_tree(level)
    gain = {None: 0}
    order, stack = [], [root]
    while stack:
        node = stack.pop()
        order.append(node)
        if node.left:
            stack.append(node.left)
        if node.right:
            stack.append(node.right)
    best = float("-inf")
    for node in reversed(order):
        lg = max(0, gain[node.left])
        rg = max(0, gain[node.right])
        best = max(best, node.val + lg + rg)
        gain[node] = node.val + max(lg, rg)
    return best`,
    },
    optimal: {
      title: { uz: "Postorder DFS (shox kesish bilan)", ru: "Postorder DFS с обнулением минусов", en: "Postorder Gain Clamping DFS" },
      summary: { uz: "Ixcham, aniq va `O(h)` xotirali klassik yechim.", ru: "Лаконичное классическое решение за `O(n)`.", en: "Classic `O(n)` time, `O(h)` stack solution." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      complexityNote: { uz: "Har bir tugun bitta martada hal qilinadi.", ru: "Один проход по дереву.", en: "Single postorder traversal." },
      code: `${TREE_HELPER}

def max_path_sum(level):
    best = float("-inf")
    def dfs(node):
        nonlocal best
        if not node:
            return 0
        lg = max(0, dfs(node.left))
        rg = max(0, dfs(node.right))
        best = max(best, node.val + lg + rg)
        return node.val + max(lg, rg)
    dfs(build_tree(level))
    return best`,
    },
    edgeCases: [
      { uz: "Yagona manfiy tugun `[[-3]] -> -3` (bo'sh yo'l mumkin emas!).", ru: "Единственный отрицательный узел -> `-3`.", en: "Single negative node must return `-3` (non-empty path)." },
      { uz: "Butun daraxt manfiy bo'lsa eng katta (eng kam manfiy) bitta tugun tanlanadi.", ru: "При всех отрицательных выбирается наибольший узел.", en: "All-negative trees return the least negative single node." },
    ],
    commonMistakes: [
      { uz: "Otasiga `node.val + lg + rg` qaytarish — bu yo'lni ikki shoxga bo'lib yuboradi!", ru: "Вернуть родителю сумму обеих ветвей.", en: "Returning both branches `val + lg + rg` forks the path illegally." },
      { uz: "`best = 0` dan boshlash — barcha manfiy daraxtda noto'g'ri `0` qaytaradi.", ru: "Начинать `best` с `0` вместо `-inf`.", en: "Initializing `best = 0` fails all-negative trees." },
    ],
    relatedSlugs: ["diameter-binary-tree", "binary-tree-cameras"],
  },
  "construct-from-preorder-inorder": {
    slug: "construct-from-preorder-inorder",
    intuition: {
      uz: "`preorder` dagi navbatdagi element har doim joriy qism daraxtning ildizi. `inorder` dagi pozitsiya lug'ati orqali chap va o'ng qismlarni `O(1)` da ajratamiz.",
      ru: "Очередной элемент `preorder` задаёт корень, а словарь индексов `inorder` мгновенно делит его на левое и правое поддеревья.",
      en: "Each next `preorder` item is the subtree root; an `inorder` index map splits its left and right subtrees in `O(1)` time.",
    },
    bruteForce: {
      title: { uz: "`inorder.index()` + kesish", ru: "Поиск `inorder.index()` и срезы", en: "Linear Split with Slicing" },
      summary: { uz: "Har qadamda `inorder.index(val)` chaqirib massivlarni kesamiz.", ru: "Ищем корень линейно и делаем срезы списков.", en: "Call `inorder.index()` and slice arrays each step." },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(n²)",
      complexityNote: { uz: "Katta egri daraxtda `O(n²)` vaqt va xotira.", ru: "Квадратично по времени и памяти.", en: "Quadratic time and slice allocations." },
      code: `from collections import deque

class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

${TO_LEVEL_HELPER}

def build_tree_level(preorder, inorder):
    def build(pre, ino):
        if not pre:
            return None
        val = pre[0]
        mid = ino.index(val)
        root = TreeNode(val)
        root.left = build(pre[1:1 + mid], ino[:mid])
        root.right = build(pre[1 + mid:], ino[mid + 1:])
        return root
    return to_level(build(preorder, inorder))`,
    },
    optimal: {
      title: { uz: "Xesh-jadval + chegara indekslari", ru: "Словарь индексов + границы отрезка", en: "Hash-Indexed O(n) Builder" },
      summary: { uz: "Massiv kesmasdan va `index()` qidirmasdan `O(n)` da tiklaydi.", ru: "Никаких срезов и линейного поиска.", en: "Zero slicing and `O(1)` split lookup." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Har bir tugun aniq bir marta yaratiladi.", ru: "Один вызов на узел.", en: "Optimal linear time." },
      code: `from collections import deque

class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

${TO_LEVEL_HELPER}

def build_tree_level(preorder, inorder):
    pos = {val: i for i, val in enumerate(inorder)}
    pi = 0
    def build(lo, hi):
        nonlocal pi
        if lo > hi:
            return None
        val = preorder[pi]
        pi += 1
        mid = pos[val]
        node = TreeNode(val)
        node.left = build(lo, mid - 1)
        node.right = build(mid + 1, hi)
        return node
    return to_level(build(0, len(inorder) - 1))`,
    },
    edgeCases: [
      { uz: "Bo'sh ro'yxatlar `[], [] -> []` va bitta tugun `[[-1], [-1]] -> [-1]`.", ru: "Пустой вход и один узел.", en: "Empty traversals and single-node trees." },
      { uz: "To'liq chapga yoki o'ngga og'gan daraxtlar.", ru: "Вырожденные лево- и правосторонние деревья.", en: "Fully left- and right-skewed trees." },
    ],
    commonMistakes: [
      { uz: "`build(mid + 1, hi)` (o'ng) ni chapdan oldin chaqirish — `pi` buziladi!", ru: "Строить правое поддерево раньше левого.", en: "Building the right subtree before left breaks `preorder` consumption order." },
      { uz: "`to_level` oxiridagi ortiqcha `None` larni qirqmaslik.", ru: "Забыть обрезать завершающие `None`.", en: "Leaving trailing `None` padding in serialized output." },
    ],
    relatedSlugs: ["level-order-rows", "invert-binary-tree"],
  },
  "binary-tree-cameras": {
    slug: "binary-tree-cameras",
    intuition: {
      uz: "Barglar ustida kamera qo'yish samarasiz; uning otasiga qo'yilsa bir nechta tugun qoplanadi. Postorder 3-holatli ochko'z strategiya (`0` = qoplamagan, `1` = kamera bor, `2` = qoplangan) eng kam kamerani beradi.",
      ru: "Камеру выгоднее ставить на родителя листа. Postorder с 3 состояниями (`0` — не покрыт, `1` — камера, `2` — покрыт) даёт точный оптимум за `O(n)`.",
      en: "Placing cameras on parents of leaves dominates placing them on leaves. Postorder greedy 3-state tracking (`0=needs`, `1=camera`, `2=covered`) is globally optimal.",
    },
    bruteForce: {
      title: { uz: "Iterativ postorder holat mashinasi", ru: "Итеративный postorder-автомат", en: "Iterative Postorder 3-State" },
      summary: { uz: "Rekursiyasiz teskari DFS tartibida 3 holatni hisoblaymiz.", ru: "Обходит дерево снизу вверх без рекурсии.", en: "Bottom-up 3-state greedy without recursion." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Chuqur daraxtlarda stek chegarasidan xoli.", ru: "Безопасен на любой глубине.", en: "Avoids recursion depth limits." },
      code: `${TREE_HELPER}

def min_tree_cameras(level):
    root = build_tree(level)
    if not root:
        return 0
    order, stack = [], [root]
    while stack:
        node = stack.pop()
        order.append(node)
        if node.left:
            stack.append(node.left)
        if node.right:
            stack.append(node.right)
    state = {None: 2}
    cams = 0
    for node in reversed(order):
        ls, rs = state[node.left], state[node.right]
        if ls == 0 or rs == 0:
            cams += 1
            state[node] = 1
        elif ls == 1 or rs == 1:
            state[node] = 2
        else:
            state[node] = 0
    return cams + (1 if state[root] == 0 else 0)`,
    },
    optimal: {
      title: { uz: "Ochko'z postorder DFS (3 holat)", ru: "Жадный postorder DFS (3 состояния)", en: "Greedy Postorder 3-State DFS" },
      summary: { uz: "Faqat bola `0` bo'lganda kamera o'rnatib, minimal sonni beradi.", ru: "Камера ставится только когда ребёнок не покрыт.", en: "Installs a camera only when a child is uncovered." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      complexityNote: { uz: "Har bir tugun bitta holat qaytaradi.", ru: "Один проход снизу вверх.", en: "Single linear postorder pass." },
      code: `${TREE_HELPER}

def min_tree_cameras(level):
    cams = 0
    def dfs(node):
        nonlocal cams
        if not node:
            return 2
        ls = dfs(node.left)
        rs = dfs(node.right)
        if ls == 0 or rs == 0:
            cams += 1
            return 1
        if ls == 1 or rs == 1:
            return 2
        return 0
    root_state = dfs(build_tree(level))
    return cams + (1 if root_state == 0 else 0)`,
    },
    edgeCases: [
      { uz: "Yagona ildiz `[0] -> 1` (yakunda `root_state == 0` tekshiruvi zarur!).", ru: "Один узел `[0] -> 1` — нужна финальная проверка корня.", en: "Single node `[0] -> 1` requires the final root-state check." },
      { uz: "Bo'sh daraxt `[] -> 0`.", ru: "Пустое дерево -> `0`.", en: "Empty tree requires `0` cameras." },
    ],
    commonMistakes: [
      { uz: "`dfs(None)` ni `0` qaytarib barcha barglarga kamera qo'yib yuborish.", ru: "Возвращать `0` для `None` вместо `2`.", en: "Returning `0` for `None` places cameras on every leaf." },
      { uz: "Ildiz oxirida `0` holatda qolganini tekshirmaslik.", ru: "Забыть добавить камеру, если корень остался `0`.", en: "Forgetting `+1` when the root finishes in state `0`." },
    ],
    relatedSlugs: ["max-tree-path-sum", "diameter-binary-tree"],
  },
};
