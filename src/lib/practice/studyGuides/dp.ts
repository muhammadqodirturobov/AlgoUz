import type { ProblemStudyGuide } from "./types";

/**
 * Modular study guides for the 7 new Batch 10 Dynamic Programming problems (IDs 144-150).
 * Legacy DP problems #9 (climbing-stairs-ways), #11 (max-subarray-kadane), and
 * #14 (coin-change-min) retain their animated walkthrough guides in guides.ts.
 */
export const DP_STUDY_GUIDES: Record<string, ProblemStudyGuide> = {
  "min-cost-stair-climb": {
    slug: "min-cost-stair-climb",
    intuition: {
      uz: "`i`-pog'onaga yetib kelish narxi `dp[i] = cost[i] + min(dp[i-1], dp[i-2])`. Oxiridan o'tib ketish (`len(cost)`) uchun oxirgi ikki holatdan kichigini olamiz.",
      ru: "Стоимость выхода на ступеньку `i`: `dp[i] = cost[i] + min(dp[i-1], dp[i-2])`. До вершины можно шагнуть с `n-1` или `n-2`.",
      en: "Each step costs `cost[i] + min(dp[i-1], dp[i-2])`; the top is reached by stepping off either of the last two steps.",
    },
    bruteForce: {
      title: { uz: "To'liq 1D DP jadvali", ru: "Полная таблица 1D DP", en: "1D DP Array" },
      summary: { uz: "Har bir pog'onadan o'tib ketishning minimal narxini massivda saqlaymiz.", ru: "Храним минимальную стоимость достижения каждой ступеньки в массиве.", en: "Store the minimum cost to reach step `i` for every index `0..n`." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Butun massiv saqlanadi.", ru: "Хранится массив длиной `n + 1`.", en: "Uses a length `n + 1` DP array." },
      code: `def min_climbing_cost(cost):
    n = len(cost)
    if n <= 1:
        return 0
    dp = [0] * (n + 1)
    for i in range(2, n + 1):
        dp[i] = min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2])
    return dp[n]`,
    },
    optimal: {
      title: { uz: "Doimiy xotirali rolling DP", ru: "Rolling DP с O(1) памятью", en: "O(1)-Space Rolling DP" },
      summary: { uz: "Faqat oxirgi ikki qiymat `prev2` va `prev1` ni yangilab borish kifoya.", ru: "Достаточно хранить только два последних значения `prev2` и `prev1`.", en: "Keep only the last two DP states since each transition looks back two steps." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Qo'shimcha xotira ishlatilmaydi.", ru: "Постоянная дополнительная память.", en: "Constant auxiliary space." },
      code: `def min_climbing_cost(cost):
    n = len(cost)
    if n <= 1:
        return 0
    prev2, prev1 = 0, 0
    for i in range(2, n + 1):
        cur = min(prev1 + cost[i - 1], prev2 + cost[i - 2])
        prev2, prev1 = prev1, cur
    return prev1`,
    },
    edgeCases: [
      { uz: "Bo'sh yoki 1 elementli massivda narx to'lamasdan tepaga chiqish mumkin -> `0`.", ru: "Для 0 или 1 ступеньки ответ `0`.", en: "Length `0` or `1` returns `0`." },
      { uz: "2 elementli massivda (`[10, 2]`) arzonrog'idan boshlaymiz -> `2`.", ru: "Для двух ступенек выбираем меньшую цену.", en: "For two steps, answer is `min(cost[0], cost[1])`." },
    ],
    commonMistakes: [
      { uz: "Oxirida `dp[n - 1]` ni qaytarib, `n - 2` dan sakrash variantini unutish.", ru: "Вернуть `dp[n - 1]` вместо `min(dp[n - 1], dp[n - 2])`.", en: "Returning cost of standing on `n - 1` rather than stepping past `n`." },
      { uz: "Har doim `0`-pog'onadan boshlashni majburiy deb hisoblash.", ru: "Считать, что старт возможен только с индекса `0`.", en: "Assuming you must pay `cost[0]` instead of optionally starting at `1`." },
    ],
    relatedSlugs: ["climbing-stairs-ways", "house-robber-max"],
  },
  "house-robber-max": {
    slug: "house-robber-max",
    intuition: {
      uz: "`i`-element uchun ikki tanlov bor: tashlab ketish (`prev1`) yoki uni olib `i-2` dagi maksimal natijaga qo'shish (`prev2 + nums[i]`).",
      ru: "Для элемента `i` два варианта: пропустить (`prev1`) или взять вместе с лучшим результатом до `i-2` (`prev2 + nums[i]`).",
      en: "At each house choose `max(skip, take)` = `max(prev1, prev2 + x)` so no two chosen indices are adjacent.",
    },
    bruteForce: {
      title: { uz: "1D DP jadvali", ru: "Таблица 1D DP", en: "1D DP Array" },
      summary: { uz: "Har bir prefiks uchun maksimal qo'shni bo'lmagan yig'indini massivda saqlaymiz.", ru: "Храним оптимальную сумму для каждого префикса.", en: "Store the best non-adjacent sum for every prefix length." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Butun prefiks jadvali saqlanadi.", ru: "Память пропорциональна `n`.", en: "Linear extra memory for the table." },
      code: `def max_non_adjacent_sum(nums):
    n = len(nums)
    if n == 0:
        return 0
    if n == 1:
        return nums[0]
    dp = [0] * n
    dp[0] = nums[0]
    dp[1] = max(nums[0], nums[1])
    for i in range(2, n):
        dp[i] = max(dp[i - 1], dp[i - 2] + nums[i])
    return dp[-1]`,
    },
    optimal: {
      title: { uz: "Ikki o'zgaruvchili rolling DP", ru: "Rolling DP с двумя переменными", en: "O(1)-Space Take/Skip DP" },
      summary: { uz: "`prev2` va `prev1` bilan barcha elementlarni bitta siklda qayta ishlaymiz.", ru: "Обновляем пару `(prev2, prev1)` за один проход.", en: "Advance `(prev2, prev1)` cleanly across all values in one pass." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Optimal vaqt va xotira.", ru: "Оптимальные время и память.", en: "Optimal linear time and constant memory." },
      code: `def max_non_adjacent_sum(nums):
    prev2 = prev1 = 0
    for x in nums:
        prev2, prev1 = prev1, max(prev1, prev2 + x)
    return prev1`,
    },
    edgeCases: [
      { uz: "Bo'sh ro'yxat `[]` -> `0`, bitta element `[8]` -> `8`.", ru: "Пустой список даёт `0`, один элемент — само значение.", en: "Empty list returns `0`; single element returns `nums[0]`." },
      { uz: "Ikki o'rtadagi elementni tashlab ketish optimal bo'lishi mumkin: `[2, 1, 1, 2] -> 4`.", ru: "Иногда выгодно пропустить два элемента подряд (`[2, 1, 1, 2] -> 4`).", en: "Skipping two consecutive houses can be optimal (`[2, 1, 1, 2] -> 4`)." },
    ],
    commonMistakes: [
      { uz: "Faqat juft va toq indekslar yig'indisini taqqoslash (`[2, 1, 1, 2]` da xato beradi).", ru: "Сравнивать только сумму чётных и нечётных позиций.", en: "Taking `max(even_sum, odd_sum)`, which fails on `[2, 1, 1, 2]`." },
      { uz: "`dp[1] = nums[1]` deb qo'yish (`max(nums[0], nums[1])` o'rniga).", ru: "Присвоить `dp[1] = nums[1]` вместо `max(nums[0], nums[1])`.", en: "Setting `dp[1] = nums[1]` instead of `max(nums[0], nums[1])`." },
    ],
    relatedSlugs: ["min-cost-stair-climb", "max-subarray-kadane"],
  },
  "unique-grid-paths": {
    slug: "unique-grid-paths",
    intuition: {
      uz: "Har bir katakka faqat tepadan yoki chapdan kirish mumkin: `dp[r][c] = dp[r-1][c] + dp[r][c-1]`. Birinchi satr va birinchi ustun qiymati `1` ga teng.",
      ru: "В клетку `(r, c)` можно попасть сверху или слева: `dp[r][c] = dp[r-1][c] + dp[r][c-1]`.",
      en: "Paths into `(r, c)` equal the sum of paths from above and from the left; row 0 and col 0 are all `1`s.",
    },
    bruteForce: {
      title: { uz: "2D DP jadvali", ru: "Двумерная таблица DP", en: "2D Grid DP Table" },
      summary: { uz: "`m x n` o'lchamli jadvalni to'ldirib, pastki o'ng burchakni qaytaramiz.", ru: "Заполняем всю сетку `m x n` и возвращаем `dp[m-1][n-1]`.", en: "Fill an `m x n` table explicitly and return the bottom-right cell." },
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      complexityNote: { uz: "Butun matritsa xotirada saqlanadi.", ru: "Хранится вся таблица `m x n`.", en: "Stores the full 2D grid." },
      code: `def count_grid_paths(m, n):
    dp = [[1] * n for _ in range(m)]
    for r in range(1, m):
        for c in range(1, n):
            dp[r][c] = dp[r - 1][c] + dp[r][c - 1]
    return dp[m - 1][n - 1]`,
    },
    optimal: {
      title: { uz: "1D satr bo'yicha siqilgan DP", ru: "Сжатая 1D DP-строка", en: "1D Rolling-Row DP" },
      summary: { uz: "Oldingi `dp[c]` tepadan kelgan yo'llarni, `dp[c-1]` esa chapdan kelgan yo'llarni beradi.", ru: "`dp[c]` хранит значение сверху, а `dp[c-1]` — уже обновлённое слева.", en: "In-place row update `dp[c] += dp[c - 1]` combines above (`dp[c]`) and left (`dp[c - 1]`)." },
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(min(m, n))",
      complexityNote: { uz: "Kichik o'lcham bo'yicha bitta qator ishlatiladi.", ru: "Одна строка длиной `min(m, n)`.", en: "Only one row of size `min(m, n)` is allocated." },
      code: `def count_grid_paths(m, n):
    rows, cols = (m, n) if m >= n else (n, m)
    dp = [1] * cols
    for _ in range(1, rows):
        for c in range(1, cols):
            dp[c] += dp[c - 1]
    return dp[-1]`,
    },
    edgeCases: [
      { uz: "`1 x 1`, `1 x n` va `m x 1` matritsalarda yagona yo'l mavjud -> `1`.", ru: "В одной строке или одном столбце всегда ровно `1` путь.", en: "Single-row or single-column grids always return `1`." },
      { uz: "Simmetriya: `count_grid_paths(m, n) == count_grid_paths(n, m)`.", ru: "Симметрия: `(m, n)` и `(n, m)` дают одинаковый результат.", en: "Result is symmetric in `m` and `n`." },
    ],
    commonMistakes: [
      { uz: "Birinchi satr/ustunni `0` bilan boshlash natijasida butun jadval nol bo'lib qolishi.", ru: "Инициализация краёв нулями вместо единиц.", en: "Initializing row 0 and col 0 to `0` instead of `1`." },
      { uz: "1D DP yangilanishida `c` ni o'ngdan chapga yurib yuborish (bu yerda chapdan o'ngga yurish kerak).", ru: "Обход столбцов справа налево вместо слева направо.", en: "Looping columns right-to-left (which misses the updated left neighbor)." },
    ],
    relatedSlugs: ["longest-common-subseq", "climbing-stairs-ways"],
  },
  "longest-increasing-subseq": {
    slug: "longest-increasing-subseq",
    intuition: {
      uz: "`tails[k]` — uzunligi `k + 1` bo'lgan o'suvchi qism ketma-ketlikning eng kichik mumkin bo'lgan oxirgi elementi. `tails` har doim saralangan bo'lgani uchun `bisect_left` bilan `O(log n)` da yangilanadi.",
      ru: "`tails[k]` хранит минимальный возможный конец возрастающей подпоследовательности длины `k + 1`. Массив отсортирован, поэтому подходит `bisect_left`.",
      en: "`tails[k]` stores the smallest ending value of any increasing subsequence of length `k + 1`; it stays sorted, enabling binary search with `bisect_left`.",
    },
    bruteForce: {
      title: { uz: "Klassik O(n^2) DP", ru: "Классический O(n^2) DP", en: "Classic O(n^2) DP" },
      summary: { uz: "Har bir `i` uchun undan oldingi kichikroq `nums[j] < nums[i]` elementlardan eng uzunini tanlaymiz.", ru: "Для каждого `i` проверяем все `j < i` с `nums[j] < nums[i]`.", en: "Check all earlier strictly smaller elements to compute `dp[i]`." },
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Oddiy va aniq, ammo katta massivda sekin.", ru: "Просто и наглядно, но квадратично по времени.", en: "Straightforward quadratic DP." },
      code: `def length_of_lis(nums):
    if not nums:
        return 0
    n = len(nums)
    dp = [1] * n
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i] and dp[j] + 1 > dp[i]:
                dp[i] = dp[j] + 1
    return max(dp)`,
    },
    optimal: {
      title: { uz: "Patience Sorting + bisect_left", ru: "Бинарный поиск по массиву tails", en: "O(n log n) Patience Sorting" },
      summary: { uz: "`bisect_left` qat'iy o'suvchi shartni (`<`) saqlab, teng elementlarni ustiga yozadi.", ru: "`bisect_left` заменяет первый элемент `>= x`, сохраняя строгий рост.", en: "Use `bisect_left` so equal elements replace in place rather than extending length." },
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Har bir element uchun bitta `log n` qidiruv.", ru: "Один бинарный поиск на каждый элемент.", en: "One binary search per element." },
      code: `from bisect import bisect_left

def length_of_lis(nums):
    tails = []
    for x in nums:
        pos = bisect_left(tails, x)
        if pos == len(tails):
            tails.append(x)
        else:
            tails[pos] = x
    return len(tails)`,
    },
    edgeCases: [
      { uz: "Barcha elementlar bir xil bo'lsa (`[7, 7, 7]`) qat'iy o'sish uchun natija `1`.", ru: "Для равных элементов `[7, 7, 7]` ответ `1`.", en: "All-equal arrays return `1` (strictly increasing)." },
      { uz: "Bo'sh massiv `[]` -> `0`, manfiy sonlar ham to'g'ri ishlaydi.", ru: "Пустой список даёт `0`; отрицательные числа поддерживаются.", en: "Empty input returns `0`; negatives handled normally." },
    ],
    commonMistakes: [
      { uz: "`bisect_left` o'rniga `bisect_right` ishlatib, teng elementlarni ham sanab yuborish.", ru: "Использование `bisect_right` вместо `bisect_left` (даёт неубывающую последовательность).", en: "Using `bisect_right`, which computes non-decreasing instead of strictly increasing length." },
      { uz: "`tails` massivini haqiqiy LIS elementlari deb o'ylash (faqat uning uzunligi to'g'ri).", ru: "Считать, что сам массив `tails` всегда является валидной LIS.", en: "Treating `tails` contents as the actual subsequence (only its length is guaranteed)." },
    ],
    relatedSlugs: ["longest-common-subseq", "max-subarray-kadane"],
  },
  "longest-common-subseq": {
    slug: "longest-common-subseq",
    intuition: {
      uz: "Agar `a[i-1] == b[j-1]` bo'lsa `1 + dp[i-1][j-1]`, aks holda `max(dp[i-1][j], dp[i][j-1])`.",
      ru: "При совпадении символов берём `1 + dp[i-1][j-1]`, иначе максимум из `dp[i-1][j]` и `dp[i][j-1]`.",
      en: "Match extends diagonal `1 + dp[i-1][j-1]`; mismatch takes the best of dropping one char from either string.",
    },
    bruteForce: {
      title: { uz: "2D DP jadvali", ru: "Полная 2D таблица DP", en: "2D Prefix DP Table" },
      summary: { uz: "`(m + 1) x (n + 1)` jadvalda barcha prefiks juftliklari uchun LCS uzunligini hisoblaymiz.", ru: "Считаем таблицу размером `(m + 1) x (n + 1)`.", en: "Compute full `(m + 1) x (n + 1)` prefix table." },
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      complexityNote: { uz: "Katta satrlarda 2D jadval ko'proq xotira oladi.", ru: "Полная матрица занимает `O(m * n)` памяти.", en: "Full 2D table memory." },
      code: `def lcs_length(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        ca = a[i - 1]
        for j in range(1, n + 1):
            if ca == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = dp[i - 1][j] if dp[i - 1][j] >= dp[i][j - 1] else dp[i][j - 1]
    return dp[m][n]`,
    },
    optimal: {
      title: { uz: "Xotira tejamkor 1D DP satri", ru: "Оптимизированный 1D DP по строке", en: "O(min(m,n))-Space Rolling DP" },
      summary: { uz: "Diagonal qiymatni `prev_diag` o'zgaruvchisida saqlab, faqat bitta qator bilan ishlaymiz.", ru: "Храним диагональ в `prev_diag`, оставляя лишь одну строку длиной `min(m, n)`.", en: "Track the overwritten diagonal in `prev_diag` to collapse memory to a single row." },
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(min(m, n))",
      complexityNote: { uz: "Xotira kvadratikdan chiziqligacha tushadi.", ru: "Память снижена до `O(min(m, n))`.", en: "Memory reduced from `O(m * n)` to `O(min(m, n))`." },
      code: `def lcs_length(a, b):
    if len(b) > len(a):
        a, b = b, a
    n = len(b)
    dp = [0] * (n + 1)
    for ca in a:
        prev_diag = 0
        for j in range(1, n + 1):
            temp = dp[j]
            if ca == b[j - 1]:
                dp[j] = prev_diag + 1
            elif dp[j - 1] > dp[j]:
                dp[j] = dp[j - 1]
            prev_diag = temp
    return dp[n]`,
    },
    edgeCases: [
      { uz: "Satrlardan biri bo'sh bo'lsa natija `0`.", ru: "Если хотя бы одна строка пуста, ответ `0`.", en: "Any empty string immediately gives `0`." },
      { uz: "Umumiy belgisi yo'q satrlar (`\"abc\"`, `\"def\"`) -> `0`.", ru: "Строки без общих символов дают `0`.", en: "Disjoint alphabets return `0`." },
    ],
    commonMistakes: [
      { uz: "1D versiyada `prev_diag` ni saqlamasdan `dp[j - 1]` ni ishlatib yuborish.", ru: "Потеря диагонального значения до перезаписи `dp[j]`.", en: "Overwriting `dp[j]` without caching `temp` for the next column's diagonal." },
      { uz: "Uzluksiz qism satr (substring) bilan qism ketma-ketlikni (subsequence) adashtirish.", ru: "Сбрасывать счётчик в `0` при несовпадении (как для подстроки).", en: "Resetting to `0` on mismatch (which computes longest common substring instead)." },
    ],
    relatedSlugs: ["longest-increasing-subseq", "unique-grid-paths"],
  },
  "partition-equal-subset": {
    slug: "partition-equal-subset",
    intuition: {
      uz: "Umumiy yig'indi toq bo'lsa bo'lib bo'lmaydi. Aks holda masala `total // 2` yig'indisini hosil qiluvchi qism to'plam bormi (0/1 Subset Sum) savoliga aylanadi.",
      ru: "Если сумма нечётная, разбиение невозможно. Иначе задача сводится к проверке, достижима ли сумма `total // 2` (0/1 Subset Sum).",
      en: "An odd total is impossible; otherwise reduce to 0/1 subset-sum testing whether `total // 2` is reachable.",
    },
    bruteForce: {
      title: { uz: "Erishilgan yig'indilar to'plami (Set DP)", ru: "Множество достижимых сумм", en: "Reachable-Sums Set DP" },
      summary: { uz: "Har bir element uchun mavjud yig'indilarga uni qo'shib yangi to'plam hosil qilamiz.", ru: "Поддерживаем `set` всех сумм, не превышающих `target`.", en: "Maintain a set of all reachable subset sums `<= target`." },
      timeComplexity: "O(n * target)",
      spaceComplexity: "O(target)",
      complexityNote: { uz: "To'plam bilan yozish juda qisqa, lekin xeshlash xarajati bor.", ru: "Очень лаконично, но есть накладные расходы на `set`.", en: "Readable set-based DP with hashing overhead." },
      code: `def can_partition_equal(nums):
    total = sum(nums)
    if total % 2 == 1:
        return False
    target = total // 2
    sums = {0}
    for x in nums:
        next_sums = set(sums)
        for s in sums:
            if s + x == target:
                return True
            if s + x < target:
                next_sums.add(s + x)
        sums = next_sums
    return target in sums`,
    },
    optimal: {
      title: { uz: "1D teskari yo'nalishli 0/1 DP", ru: "1D DP с обратным проходом", en: "1D Reverse-Loop Subset Sum" },
      summary: { uz: "Har bir `x` uchun `s` ni `target` dan `x` gacha kamaytirib boramiz, toki bitta element ikki marta ishlatilmasin.", ru: "Идём от `target` вниз к `x`, чтобы каждый элемент участвовал не более одного раза.", en: "Iterate capacity backward from `target` down to `x` so each item is used at most once." },
      timeComplexity: "O(n * target)",
      spaceComplexity: "O(target)",
      complexityNote: { uz: "Tezkor massiv indekslash va erta qaytish.", ru: "Быстрый булев массив и ранний выход.", en: "Fast boolean table with early exit once `dp[target]` becomes `True`." },
      code: `def can_partition_equal(nums):
    total = sum(nums)
    if total % 2 == 1:
        return False
    target = total // 2
    dp = [False] * (target + 1)
    dp[0] = True
    for x in nums:
        for s in range(target, x - 1, -1):
            if dp[s - x]:
                dp[s] = True
        if dp[target]:
            return True
    return dp[target]`,
    },
    edgeCases: [
      { uz: "Juft yig'indili bo'lsa ham bo'linmasligi mumkin (`[1, 2, 5]` -> yig'indi 8, lekin 4 hosil bo'lmaydi).", ru: "Даже при чётной сумме разбиение может быть невозможно (`[1, 2, 5]`).", en: "Even sum does not guarantee feasibility (`[1, 2, 5]` sums to `8` but cannot hit `4`)." },
      { uz: "Bo'sh ro'yxat `[]` da ikkala qism yig'indisi `0` -> `True`.", ru: "Пустой список разбивается на два пустых с суммой `0` -> `True`.", en: "Empty input partitions trivially into `0/0` (`True`)." },
    ],
    commonMistakes: [
      { uz: "Ichki siklni `x` dan `target` gacha (oldinga) yurgizib, bitta sonni bir necha marta ishlatib yuborish.", ru: "Прямой проход цикла по сумме вместо обратного.", en: "Iterating sums forward from `x` to `target`, illegally reusing the same item." },
      { uz: "Juftlik tekshiruvini (`total % 2 == 1`) unutish.", ru: "Забыть проверку нечётности общей суммы.", en: "Forgetting the odd-total check before integer division." },
    ],
    relatedSlugs: ["knapsack-max-value", "coin-change-min"],
  },
  "knapsack-max-value": {
    slug: "knapsack-max-value",
    intuition: {
      uz: "Har bir buyumni faqat bir marta olish mumkin (0/1). 1D massivda sig'imni `cap` dan `w` gacha orqaga yuritsak, `dp[c - w]` doim oldingi buyumlar holatini ko'rsatadi.",
      ru: "Каждый предмет берётся не более одного раза. Обратный цикл по вместимости гарантирует, что `dp[c - w]` относится к предыдущему слою.",
      en: "Sweeping capacity downward ensures `dp[c - w]` still holds the previous row (without item `i`), enforcing the 0/1 constraint in 1D.",
    },
    bruteForce: {
      title: { uz: "2D 0/1 Ryukzak jadvali", ru: "Двумерная таблица рюкзака 0/1", en: "2D 0/1 Knapsack Table" },
      summary: { uz: "`dp[i][c]` — dastlabki `i` ta buyum va `c` sig'im bilan olinadigan maksimal qiymat.", ru: "`dp[i][c]` хранит лучшую ценность для первых `i` предметов и вместимости `c`.", en: "Classic `(n + 1) x (cap + 1)` table comparing skip vs take for each item." },
      timeComplexity: "O(n * cap)",
      spaceComplexity: "O(n * cap)",
      complexityNote: { uz: "Aniq va tushunarli, lekin xotira `O(n * cap)`.", ru: "Наглядно, но требует `O(n * cap)` памяти.", en: "Easy to trace, quadratic table memory." },
      code: `def zero_one_knapsack(weights, values, cap):
    n = len(weights)
    dp = [[0] * (cap + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        w, v = weights[i - 1], values[i - 1]
        for c in range(cap + 1):
            dp[i][c] = dp[i - 1][c]
            if w <= c and dp[i - 1][c - w] + v > dp[i][c]:
                dp[i][c] = dp[i - 1][c - w] + v
    return dp[n][cap]`,
    },
    optimal: {
      title: { uz: "1D teskari sig'imli DP", ru: "1D DP с обратным циклом по весу", en: "1D Reverse-Capacity DP" },
      summary: { uz: "Faqat `cap + 1` uzunlikdagi massivda `c = cap..w` bo'yicha orqaga yangilaymiz.", ru: "Обновляем один массив длиной `cap + 1` в обратном порядке `cap..w`.", en: "Update a single `cap + 1` array from `cap` down to `w` for each item." },
      timeComplexity: "O(n * cap)",
      spaceComplexity: "O(cap)",
      complexityNote: { uz: "Xotira `n` marta qisqaradi.", ru: "Память сокращена до `O(cap)`.", en: "Memory reduced by a factor of `n`." },
      code: `def zero_one_knapsack(weights, values, cap):
    dp = [0] * (cap + 1)
    for w, v in zip(weights, values):
        for c in range(cap, w - 1, -1):
            cand = dp[c - w] + v
            if cand > dp[c]:
                dp[c] = cand
    return dp[cap]`,
    },
    edgeCases: [
      { uz: "Buyumlar yo'q, `cap == 0` yoki barcha buyumlar sig'imdan og'ir -> `0`.", ru: "Пустой набор, `cap == 0` или слишком тяжёлые предметы дают `0`.", en: "Empty input, zero capacity, or all items overweight return `0`." },
      { uz: "Qiymat/vazn nisbati bo'yicha ochko'z tanlov xato beradi (`[10,20,30]`, `[60,100,120]`, `50` -> `220`).", ru: "Жадный выбор по удельной ценности ошибается на классическом контрпримере -> `220`.", en: "Greedy value-per-weight ratio fails (`[10,20,30]`, `[60,100,120]`, `cap=50` -> `220`)." },
    ],
    commonMistakes: [
      { uz: "Sig'im siklini oldinga yurish (`range(w, cap + 1)`) natijasida cheksiz (unbounded) ryukzak yechilib qolishi.", ru: "Прямой проход по `c` решает неограниченный рюкзак вместо 0/1.", en: "Iterating `c` upward solves unbounded knapsack (reusing items) instead of 0/1." },
      { uz: "Qiymat/vazn nisbati (ratio) bo'yicha ochko'z saralab qo'yish.", ru: "Применение жадной стратегии от дробного рюкзака к задаче 0/1.", en: "Applying fractional-knapsack greedy sorting to indivisible 0/1 items." },
    ],
    relatedSlugs: ["partition-equal-subset", "coin-change-min"],
  },
};
