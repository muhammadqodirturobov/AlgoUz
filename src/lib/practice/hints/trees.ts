import type { LocalizedText } from "@/lib/practice/types";

export const TREES_HINTS: Record<string, LocalizedText[]> = {
  "tree-max-depth": [
    {
      "uz": "Tugunning chuqurligi uning chap va o'ng qism daraxtlari chuqurliklarining kattasiga `1` qo'shilganiga teng.",
      "ru": "Глубина узла равна `1 + max(глубина_левого, глубина_правого)`.",
      "en": "Every node's height equals `1 + max(depth(left), depth(right))`."
    },
    {
      "uz": "Asosiy holat (base case): agar tugun `None` bo'lsa `0` qaytaring.",
      "ru": "Базовый случай: пустой узел (`None`) возвращает `0`.",
      "en": "Base case: an empty (`None`) subtree has depth `0`."
    },
    {
      "uz": "Juda chuqur daraxtlarda rekursiya chegarasidan qochish uchun `deque` bilan qatlam-qatlam BFS (iterativ) bajarish ham mumkin.",
      "ru": "Для очень глубоких деревьев можно считать число уровней итеративно через BFS.",
      "en": "Iterative level-by-level BFS avoids recursion-depth limits on heavily skewed trees."
    }
  ],
  "invert-binary-tree": [
    {
      "uz": "Har bir tugunda `node.left` va `node.right` ko'rsatkichlarini almashtirib, bolalariga ham xuddi shu amalni qo'llang.",
      "ru": "В каждом узле поменяйте местами `node.left` и `node.right`, затем обработайте обоих детей.",
      "en": "At every non-null node, swap `node.left` and `node.right`, then repeat on its children."
    },
    {
      "uz": "Navbat (`deque`) bilan iterativ yursangiz `node.left, node.right = node.right, node.left` qilish juda toza ko'rinadi.",
      "ru": "В итеративном BFS используйте `node.left, node.right = node.right, node.left` и кладите непустых детей в очередь.",
      "en": "Using a BFS queue, swap children and enqueue non-null descendants until empty."
    },
    {
      "uz": "Qaytarishda `to_level(root)` oxiridagi ortiqcha `None` larni olib tashlashni unutmang.",
      "ru": "При выводе удалите завершающие `None` с помощью готовой функции `to_level`.",
      "en": "Pass the resulting root to `to_level(root)` so trailing `None` placeholders are trimmed."
    }
  ],
  "identical-trees-check": [
    {
      "uz": "Ikkala tugun ham `None` bo'lsa mos keladi (`True`); faqat bittasi `None` bo'lsa `False`.",
      "ru": "Два пустых узла равны (`True`); если пуст только один — `False`.",
      "en": "Two `None` nodes match (`True`); if only one is `None`, return `False`."
    },
    {
      "uz": "Qiymatlar tengligini (`p.val == q.val`) tekshirgach, chap-chap va o'ng-o'ng juftliklarini solishtiring.",
      "ru": "После проверки `p.val == q.val` рекурсивно или через очередь сравните пары левых и правых детей.",
      "en": "After confirming `p.val == q.val`, compare `(p.left, q.left)` and `(p.right, q.right)`."
    },
    {
      "uz": "Xom `level` massivlarini to'g'ridan-to'g'ri solishtirmang — oxiridagi qo'shimcha `None` lar bir xil daraxtni bildiradi.",
      "ru": "Не сравнивайте списки `a == b` напрямую из-за возможных завершающих `None`.",
      "en": "Avoid raw `a == b` comparison because trailing `None` entries still encode the exact same tree."
    }
  ],
  "root-to-leaf-path-sum": [
    {
      "uz": "Yo'l faqat barg tugunda (ya'ni `not node.left and not node.right`) yakunlanishi shart!",
      "ru": "Проверять остаток суммы нужно строго в листе (`not node.left and not node.right`).",
      "en": "Check the remaining sum only at true leaf nodes (`not node.left and not node.right`)."
    },
    {
      "uz": "Har qadamda `rem = target - node.val` ni chap va o'ng bolalarga uzating.",
      "ru": "На каждом шаге передавайте вниз уменьшенный остаток `target - node.val`.",
      "en": "Subtract `node.val` from the remaining target as you descend to each child."
    },
    {
      "uz": "Manfiy tugun qiymatlari bo'lishi mumkinligi uchun `rem < 0` bo'lganda erta to'xtamang!",
      "ru": "Из-за возможных отрицательных значений не отсекайте ветки при `rem < 0`.",
      "en": "Do not prune when `rem < 0` because negative child values can still reach the target."
    }
  ],
  "diameter-binary-tree": [
    {
      "uz": "Biror tugundan o'tadigan eng uzun yo'l qirralari soni uning chap va o'ng qism daraxtlari balandliklari yig'indisiga (`lh + rh`) teng.",
      "ru": "Самый длинный путь через узел равен сумме высот его левого и правого поддеревьев (`lh + rh`).",
      "en": "The longest path turning through a node has `left_height + right_height` edges."
    },
    {
      "uz": "Postorder DFS da har bir tugun `lh + rh` bilan global `best` ni yangilab, otasiga `1 + max(lh, rh)` qaytaradi.",
      "ru": "В postorder-обходе обновляйте `best = max(best, lh + rh)` и возвращайте родителю `1 + max(lh, rh)`.",
      "en": "In postorder DFS, update `best = max(best, lh + rh)` and return `1 + max(lh, rh)` to the parent."
    },
    {
      "uz": "Eng uzun yo'l ildizdan o'tmasligi ham mumkin — shuning uchun javob faqat ildizda emas, barcha tugunlar bo'ylab olinadi.",
      "ru": "Максимум может лежать целиком в поддереве, поэтому проверяется каждый узел.",
      "en": "Because the diameter may skip the root entirely, update `best` at every node."
    }
  ],
  "level-order-rows": [
    {
      "uz": "Har bir qatlamni alohida ro'yxatga yig'ish uchun sikl boshida joriy navbat uzunligini (`level_size = len(q)`) eslab qoling.",
      "ru": "В начале каждой итерации фиксируйте `level_size = len(q)`, чтобы отделить текущий уровень.",
      "en": "Snapshot `level_size = len(q)` at the start of each loop iteration to isolate one depth level."
    },
    {
      "uz": "Ichki `for _ in range(level_size)` siklida tugunlarni chiqarib `row` ga qo'shing va bolalarini navbat oxiriga soling.",
      "ru": "Во внутреннем цикле извлекайте ровно `level_size` узлов, добавляя их детей в конец очереди.",
      "en": "Pop exactly `level_size` nodes into `row`, enqueuing their non-null left and right children."
    },
    {
      "uz": "Bo'sh daraxtda navbatga `None` qo'shmasdan darhol `[]` qaytaring.",
      "ru": "Для пустого дерева сразу возвращайте `[]`.",
      "en": "Guard `if not root: return []` before starting BFS."
    }
  ],
  "right-side-view-nodes": [
    {
      "uz": "O'ng tomondan qaralganda har bir qatlamning eng oxirgi (eng o'ngdagi) tuguni ko'rinadi.",
      "ru": "Справа виден последний узел каждого уровня BFS.",
      "en": "From the right side, you see exactly the last node dequeued at each BFS level."
    },
    {
      "uz": "`level_size = len(q)` bilan BFS yuriting va `i == level_size - 1` bo'lganda `node.val` ni natijaga qo'shing.",
      "ru": "Обходите уровни по `level_size` и записывайте значение узла при `i == level_size - 1`.",
      "en": "Run level-sized BFS and append `node.val` when `i == level_size - 1`."
    },
    {
      "uz": "Chap qism daraxt o'ngdan chuqurroq bo'lishi mumkin — shuning uchun faqat `node.right` bo'ylab yurish xato!",
      "ru": "Левое поддерево может быть глубже правого — идти только по `node.right` недостаточно.",
      "en": "Never walk only `node.right`: a deeper left subtree becomes visible below the right branch."
    }
  ],
  "validate-bst-bounds": [
    {
      "uz": "Faqat bevosita bolalarni solishtirish yetarli emas — ildizdan keladigan barcha ajdod chegaralarini uzatish kerak.",
      "ru": "Сравнения только с непосредственным родителем недостаточно: нужно передавать границы `(low, high)` от всех предков.",
      "en": "Checking only immediate children fails; propagate strict `(low, high)` bounds from every ancestor."
    },
    {
      "uz": "Chap bolaga `(low, node.val)`, o'ng bolaga `(node.val, high)` oralig'ini bering (`low < node.val < high`).",
      "ru": "Для левого ребёнка передавайте `(low, node.val)`, для правого — `(node.val, high)`.",
      "en": "Pass `(low, node.val)` left and `(node.val, high)` right, requiring strict `low < node.val < high`."
    },
    {
      "uz": "Takroriy qiymatlar qat'iy BST ni buzadi; boshlang'ich chegarani `(-inf, +inf)` qilib oling.",
      "ru": "Дубликаты нарушают строгое BST; начинайте с границ `(-inf, +inf)`.",
      "en": "Start with `(-inf, +inf)` and use strict `<` so duplicate values return `False`."
    }
  ],
  "kth-smallest-in-bst": [
    {
      "uz": "BST da `inorder` (chap -> ildiz -> o'ng) aylanish qiymatlarni qat'iy o'sish tartibida beradi.",
      "ru": "`Inorder`-обход (лево -> узел -> право) перебирает узлы BST строго по возрастанию.",
      "en": "Inorder traversal (left -> node -> right) visits BST nodes in ascending sorted order."
    },
    {
      "uz": "Stek yordamida iterativ inorder yuriting: chapga oxirigacha tushib, har bir `pop()` da `k` ni `1` ga kamaytiring.",
      "ru": "В итеративном `inorder` спускайтесь максимально влево и уменьшайте `k` при каждом `pop()`.",
      "en": "Run iterative inorder using a stack, decrementing `k` on each popped node."
    },
    {
      "uz": "`k == 0` bo'lgan zahoti `node.val` ni qaytaring — qolgan tugunlarni aylanish shart emas.",
      "ru": "Как только `k == 0`, сразу верните `node.val`.",
      "en": "Stop and return `node.val` the instant `k` reaches `0`."
    }
  ],
  "bst-lowest-common-ancestor": [
    {
      "uz": "Agar `p` va `q` ikkalasi ham `curr.val` dan kichik bo'lsa, LCA chap qism daraxtda; ikkalasi ham katta bo'lsa o'ngda.",
      "ru": "Если оба значения меньше `curr.val`, идите влево; если оба больше — вправо.",
      "en": "If both `p` and `q` are smaller than `curr.val`, go left; if both are larger, go right."
    },
    {
      "uz": "Aks holda (`p` va `q` ikki tomonda yoki biri `curr.val` ga teng) `curr.val` aniq LCA bo'ladi.",
      "ru": "Как только значения разделились (или одно равно `curr.val`), текущий узел — LCA.",
      "en": "The first node where `p` and `q` split (or match `curr.val`) is the exact LCA."
    },
    {
      "uz": "Bu amal iterativ `while curr:` siklida `O(h)` vaqt va `O(1)` qo'shimcha xotira oladi.",
      "ru": "Итеративный цикл `while curr:` работает за `O(h)` времени и `O(1)` памяти.",
      "en": "An iterative `while curr:` walk solves it in `O(h)` time and `O(1)` space."
    }
  ],
  "count-good-path-nodes": [
    {
      "uz": "Ildizdan joriy tugungacha bo'lgan eng katta qiymatni (`max_so_far`) DFS orqali pastga uzating.",
      "ru": "Передавайте вниз по DFS текущий максимум на пути от корня (`max_so_far`).",
      "en": "Carry the running path maximum (`max_so_far`) downward through DFS."
    },
    {
      "uz": "Agar `node.val >= max_so_far` bo'lsa hisoblagichni `+1` oshirib, yangi maksimum `max(max_so_far, node.val)` bilan davom eting.",
      "ru": "Если `node.val >= max_so_far`, прибавьте `1` и обновите `max_so_far`.",
      "en": "Count the node whenever `node.val >= max_so_far`, then pass `max(max_so_far, node.val)` to children."
    },
    {
      "uz": "Manfiy qiymatlar uchun `max_so_far` ni `0` emas, `root.val` dan boshlang!",
      "ru": "Начинайте `max_so_far` с `root.val`, а не с `0` (узлы могут быть отрицательными).",
      "en": "Initialize `max_so_far` to `root.val` (never `0`) to handle all-negative trees."
    }
  ],
  "max-tree-path-sum": [
    {
      "uz": "Har bir tugun otasiga faqat bitta shoxni (chap yoki o'ng) uzata oladi, lekin o'zida ikkala shoxni birlashtirib global maksimumga nomzod bo'ladi.",
      "ru": "Родителю узел отдаёт одну лучшую ветвь, но в глобальный ответ может войти сумма обеих ветвей через него.",
      "en": "A node may return only one branch gain to its parent, while evaluating the arch `left + node.val + right` as a candidate global answer."
    },
    {
      "uz": "Manfiy shox yig'indisini olmaslik uchun `max(0, dfs(child))` bilan kesing.",
      "ru": "Отрицательные ветви отсекайте через `max(0, dfs(child))`.",
      "en": "Clamp negative child contributions to `0` using `max(0, gain(child))`."
    },
    {
      "uz": "Barcha tugunlar manfiy bo'lishi mumkin — shuning uchun `best` ni `root.val` (yoki `-inf`) dan boshlang.",
      "ru": "Инициализируйте `best = float('-inf')` на случай полностью отрицательного дерева.",
      "en": "Initialize `best = float('-inf')` so all-negative trees return the largest single node."
    }
  ],
  "construct-from-preorder-inorder": [
    {
      "uz": "`preorder` dagi birinchi element har doim joriy qism daraxtning ildizi (`root`) bo'ladi.",
      "ru": "Первый элемент текущего отрезка `preorder` всегда является корнем поддерева.",
      "en": "The next element in `preorder` is always the root of the current subtree."
    },
    {
      "uz": "`inorder` qiymatlarini indeksga xaritalovchi lug'at (`pos`) tuzing — shunda ildizning chap va o'ng qismlari `O(1)` da ajratiladi.",
      "ru": "Постройте словарь `pos = {val: idx}` по `inorder` для разделения левой и правой частей за `O(1)`.",
      "en": "Build a dictionary mapping each `inorder` value to its index for `O(1)` subtree splits."
    },
    {
      "uz": "`preorder` tartibiga ko'ra avval CHAP qism daraxtni (`[l, mid - 1]`), keyin O'NG qism daraxtni (`[mid + 1, r]`) quring.",
      "ru": "Из-за порядка `preorder` стройте сначала левое поддерево, затем правое.",
      "en": "Consume `preorder` sequentially: build the left subtree `[l, mid - 1]` before the right subtree `[mid + 1, r]`."
    }
  ],
  "binary-tree-cameras": [
    {
      "uz": "Barg tugunga kamera qo'yishdan ko'ra uning otasiga kamera qo'yish har doim yaxshiroq (ota o'zini, bolasini va bobosini ham qoplaydi).",
      "ru": "Выгоднее ставить камеру на родителя листа, чем на сам лист: так покрывается больше узлов.",
      "en": "Greedily prefer placing cameras on parents of leaves rather than on leaves themselves."
    },
    {
      "uz": "Postorder DFS da 3 holat qaytaring: `0` = kuzatilmagan, `1` = kamera bor, `2` = kuzatilgan (`None` -> `2`).",
      "ru": "В postorder возвращайте 3 состояния: `0` — не покрыт, `1` — есть камера, `2` — покрыт (`None` -> `2`).",
      "en": "Return 3 states in postorder: `0` = needs camera, `1` = has camera, `2` = covered (`None` returns `2`)."
    },
    {
      "uz": "Agar biror bolasi `0` bo'lsa shu tugunga kamera qo'ying (`1`); bolalaridan biri `1` bo'lsa `2` qaytaring; aks holda `0`. Yakunda ildiz `0` bo'lsa yana `+1` qo'shing.",
      "ru": "Если хотя бы один ребёнок `0`, ставьте камеру (`1`); иначе если есть `1` — `2`; иначе `0`. В конце проверьте корень.",
      "en": "If either child is `0`, place a camera (`1`); else if either is `1`, return `2`; else `0`. Add `1` if the root ends in state `0`."
    }
  ]
};
