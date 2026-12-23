import type { ProblemStudyGuide } from "./types";

export const BINARY_SEARCH_STUDY_GUIDES: Record<string, ProblemStudyGuide> = {
  "first-last-target-span": {
    slug: "first-last-target-span",
    intuition: {
      uz: "Takroriy qiymatlar ichidan birinchi va oxirgi indeksni topish uchun ikki marta chegaraviy ikkilik qidiruv (`left_bound`: birinchi `>= target`, `right_bound`: birinchi `> target`) bajaramiz.",
      ru: "Для поиска первого и последнего вхождений запускаем два граничных бинарных поиска: первый индекс `>= target` и первый индекс `> target`.",
      en: "Run two boundary binary searches: the first index with `nums[i] >= target` (left bound) and the first index with `nums[i] > target` (right bound).",
    },
    bruteForce: {
      title: { uz: "Chiziqli skanerlash", ru: "Линейный проход", en: "Linear Scan" },
      summary: { uz: "Barcha elementlarni aylanib birinchi va oxirgi moslikni yozib boramiz.", ru: "Проходим весь список, обновляя первый и последний индекс.", en: "Scan every element tracking first and last match." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Massiv saralanganligidan foydalanmaydi.", ru: "Не использует отсортированность.", en: "Ignores the sorted property." },
      code: `def find_target_span(nums, target):
    first = last = -1
    for i, x in enumerate(nums):
        if x == target:
            if first == -1:
                first = i
            last = i
    return [first, last]`,
    },
    optimal: {
      title: { uz: "Ikki chegarali ikkilik qidiruv", ru: "Двойной граничный бинарный поиск", en: "Dual Boundary Binary Search" },
      summary: { uz: "Bitta `first_at_least(x)` yordamchi funksiyasi bilan `target` va `target + 1` chegaralarini topamiz.", ru: "Находим левую границу для `target` и `target + 1`.", en: "Use one `lower_bound(x)` helper for `target` and `target + 1`." },
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Har bir qidiruv oraliqni ikkiga bo'ladi.", ru: "Каждый поиск делит диапазон пополам.", en: "Two logarithmic passes with constant memory." },
      code: `def find_target_span(nums, target):
    def lower_bound(val):
        lo, hi = 0, len(nums)
        while lo < hi:
            mid = (lo + hi) // 2
            if nums[mid] < val:
                lo = mid + 1
            else:
                hi = mid
        return lo

    left = lower_bound(target)
    if left == len(nums) or nums[left] != target:
        return [-1, -1]
    right = lower_bound(target + 1) - 1
    return [left, right]`,
    },
    edgeCases: [
      { uz: "Bo'sh ro'yxat yoki mavjud bo'lmagan `target` -> `[-1, -1]`.", ru: "Пустой список или отсутствие `target` -> `[-1, -1]`.", en: "Empty list or absent target returns `[-1, -1]`." },
      { uz: "Hamma elementlar bir xil bo'lsa `[0, n - 1]`.", ru: "Все элементы равны -> `[0, n - 1]`.", en: "All elements equal target returns `[0, n - 1]`." },
    ],
    commonMistakes: [
      { uz: "`left == len(nums)` tekshirmasdan `nums[left]` ga murojaat qilish.", ru: "Обращение к `nums[left]` без проверки `left < len(nums)`.", en: "Indexing `nums[left]` without checking `left < len(nums)`." },
      { uz: "Topilgan nuqtadan `while` bilan chap/o'ngga yurish — bu `O(n)` ga tushadi.", ru: "Линейное расширение от найденного индекса ухудшает сложность до `O(n)`.", en: "Expanding linearly outward from one hit degrades to `O(n)` on duplicates." },
    ],
    relatedSlugs: ["binary-search-index", "lower-bound-insert"],
  },
  "integer-floor-sqrt": {
    slug: "integer-floor-sqrt",
    intuition: {
      uz: "Butun sonlar qatorida `x * x <= n` sharti monoton: kichik `x` larda rost, katta `x` larda yolg'on. Ikkilik qidiruv oxirgi rost nuqtani aniq topadi.",
      ru: "Предикат `x * x <= n` монотонен на `[0, n]`. Бинарный поиск находит максимальное целое, где он истинен.",
      en: "The predicate `x * x <= n` flips from `True` to `False` once on `[0, n]`, so binary search locates the largest valid integer exactly.",
    },
    bruteForce: {
      title: { uz: "Ketma-ket sinash", ru: "Последовательный перебор", en: "Incremental Scan" },
      summary: { uz: "`x = 0` dan `(x + 1) * (x + 1) <= n` bo'lguncha oshiramiz.", ru: "Увеличиваем `x`, пока `(x + 1)^2 <= n`.", en: "Increment `x` until `(x + 1) * (x + 1) > n`." },
      timeComplexity: "O(sqrt(n))",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "`n = 10^14` da `10^7` qadam talab qiladi.", ru: "Для `10^14` потребует `10^7` итераций.", en: "Takes `10^7` steps when `n = 10^14`." },
      code: `def floor_sqrt(n):
    x = 0
    while (x + 1) * (x + 1) <= n:
        x += 1
    return x`,
    },
    optimal: {
      title: { uz: "Butun sonli ikkilik qidiruv", ru: "Целочисленный бинарный поиск", en: "Integer Binary Search" },
      summary: { uz: "Suzuvchi nuqtali xatosiz, Python katta butun arifmetikasi bilan `O(log n)` da ishlaydi.", ru: "Точный расчёт без погрешностей `float`.", en: "Exact integer arithmetic avoids floating-point precision drift." },
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "`n = 10^14` uchun atigi ~47 ta iteratsiya.", ru: "Около 47 шагов для `n = 10^14`.", en: "Roughly 47 iterations even for `n = 10^14`." },
      code: `def floor_sqrt(n):
    lo, hi = 0, n
    ans = 0
    while lo <= hi:
        mid = (lo + hi) // 2
        sq = mid * mid
        if sq <= n:
            ans = mid
            lo = mid + 1
        else:
            hi = mid - 1
    return ans`,
    },
    edgeCases: [
      { uz: "`n = 0 -> 0` va `n = 1 -> 1`.", ru: "`n = 0 -> 0` и `n = 1 -> 1`.", en: "Handles `n = 0 -> 0` and `n = 1 -> 1`." },
      { uz: "`10^8 - 1 -> 9999`, `10^8 -> 10000` (chegara tekshiruvi).", ru: "Граница `10^8 - 1 -> 9999` и `10^8 -> 10000`.", en: "Checks exact boundary `99999999 -> 9999` vs `100000000 -> 10000`." },
    ],
    commonMistakes: [
      { uz: "`n >= 2` da `hi = n // 2` ni `n = 1` ga ham qo'llab `0` qaytarish.", ru: "Ставить `hi = n // 2` без учёта `n = 1`.", en: "Setting `hi = n // 2` without handling `n = 1`." },
      { uz: "`float` (`math.sqrt`) ishlatib katta sonlarda yaxlitlash xatosiga uchrash.", ru: "Использование `float` теряет точность на больших `n`.", en: "Using `float` square roots risks precision loss on huge integers." },
    ],
    relatedSlugs: ["min-shipping-capacity", "binary-search-index"],
  },
  "smallest-char-above": {
    slug: "smallest-char-above",
    intuition: {
      uz: "Biz `target` dan qat'iy katta birinchi belgini qidiramiz (`upper_bound`). Agar hammasi `<= target` bo'lsa, `% len(letters)` natijani `letters[0]` ga aylantiradi.",
      ru: "Ищем первую букву строго больше `target`. Операция `% len(letters)` возвращает `letters[0]` при выходе за правый край.",
      en: "Find the first index strictly greater than `target` (upper bound). Indexing with `% len(letters)` wraps cleanly to `letters[0]`.",
    },
    bruteForce: {
      title: { uz: "Chiziqli qidiruv", ru: "Линейный поиск", en: "Linear Scan" },
      summary: { uz: "Birinchi `ch > target` topilganda qaytaramiz.", ru: "Возвращаем первую букву `ch > target`.", en: "Return the first letter strictly above `target`." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Eng yomon holatda barcha harflar ko'riladi.", ru: "В худшем случае просматривает весь список.", en: "Scans up to all `n` letters." },
      code: `def next_letter_wrap(letters, target):
    for ch in letters:
        if ch > target:
            return ch
    return letters[0]`,
    },
    optimal: {
      title: { uz: "Yuqori chegara (Upper Bound)", ru: "Верхняя граница (Upper Bound)", en: "Upper-Bound Binary Search" },
      summary: { uz: "`letters[mid] <= target` bo'lsa chap chegarani `mid + 1` ga siljitamiz.", ru: "При `letters[mid] <= target` двигаем `lo = mid + 1`.", en: "Advance `lo = mid + 1` whenever `letters[mid] <= target`." },
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Takroriy `target` bloklarini ham logarifmik sakrab o'tadi.", ru: "Пропускает дубликаты за `O(log n)`.", en: "Skips blocks of duplicate letters in logarithmic time." },
      code: `def next_letter_wrap(letters, target):
    lo, hi = 0, len(letters)
    while lo < hi:
        mid = (lo + hi) // 2
        if letters[mid] <= target:
            lo = mid + 1
        else:
            hi = mid
    return letters[lo % len(letters)]`,
    },
    edgeCases: [
      { uz: "`target` eng oxirgi harfdan katta yoki teng -> `letters[0]`.", ru: "`target >= letters[-1]` -> `letters[0]`.", en: "Wraps to `letters[0]` when `target >= letters[-1]`." },
      { uz: "Takroriy `target` qiymatlari qat'iy tashlab o'tiladi.", ru: "Дубликаты `target` пропускаются.", en: "Blocks of duplicate letters equal to `target` are skipped." },
    ],
    commonMistakes: [
      { uz: "`<=` o'rniga `<` yozib, `target` ning o'zini qaytarib yuborish.", ru: "Использовать `<` вместо `<=` и вернуть саму букву `target`.", en: "Writing `<` instead of `<=`, returning `target` itself." },
      { uz: "Aylanish (`% len(letters)`) ni unutib `IndexError` olish.", ru: "Забыть `% len(letters)` и получить `IndexError`.", en: "Forgetting modulo wraparound when `lo == len(letters)`." },
    ],
    relatedSlugs: ["first-last-target-span", "lower-bound-insert"],
  },
  "rotated-array-search": {
    slug: "rotated-array-search",
    intuition: {
      uz: "Aylantirilgan massivni `mid` da ikkiga bo'lganda kamida bitta yarim (`[lo..mid]` yoki `[mid..hi]`) albatta saralangan bo'ladi. `target` o'sha saralangan oraliqqa tushadimi — shuni tekshirib yarmini tashlaymiz.",
      ru: "При разрезе по `mid` минимум одна половина всегда отсортирована. Проверяем, лежит ли `target` внутри неё, и отбрасываем лишнюю половину.",
      en: "Splitting a rotated sorted array at `mid` always leaves at least one sorted half. Check whether `target` falls within that sorted range to discard half the array.",
    },
    bruteForce: {
      title: { uz: "Chiziqli skanerlash", ru: "Линейный поиск", en: "Linear Scan" },
      summary: { uz: "Barcha elementlardan `target` ni qidiramiz.", ru: "Проверяем каждый элемент по очереди.", en: "Scan every element sequentially." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "`O(log n)` talabini qanoatlantirmaydi.", ru: "Не удовлетворяет требованию `O(log n)`.", en: "Exceeds the `O(log n)` target." },
      code: `def search_rotated(nums, target):
    for i, x in enumerate(nums):
        if x == target:
            return i
    return -1`,
    },
    optimal: {
      title: { uz: "Saralangan yarimni aniqlovchi ikkilik qidiruv", ru: "Бинарный поиск по отсортированной половине", en: "Half-Sorted Binary Search" },
      summary: { uz: "Avval `nums[lo] <= nums[mid]` ni tekshirib, so'ng `target` chegaralariga ko'ra harakat qilamiz.", ru: "Определяем отсортированную половину и сужаем границы.", en: "Identify the sorted half and narrow `[lo, hi]` safely." },
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Bitta siklda ham burilish nuqtasini topish shart emas.", ru: "Не требует отдельного поиска сдвига.", en: "No separate pivot-finding pass needed." },
      code: `def search_rotated(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1`,
    },
    edgeCases: [
      { uz: "Aylantirilmagan oddiy massiv va 2 elementli `[3, 1]` holati.", ru: "Несдвинутый массив и `[3, 1]`.", en: "Unrotated arrays and 2-element rotated `[3, 1]`." },
      { uz: "Bo'sh ro'yxat `[]` va bitta element `[9]`.", ru: "Пустой список и один элемент.", en: "Empty and single-element inputs." },
    ],
    commonMistakes: [
      { uz: "`nums[lo] < nums[mid]` deb yozish — `lo == mid` (2 element) da xato beradi.", ru: "Строгое `<` вместо `<=` ломает случай из 2 элементов.", en: "Using `<` instead of `<=` breaks the 2-element case (`lo == mid`)." },
      { uz: "Chegara tekshiruvida `target <= nums[hi]` tenglik belgisini unutish.", ru: "Забыть включительную границу `nums[lo] <= target` или `target <= nums[hi]`.", en: "Omitting `=` on the outer endpoint comparisons." },
    ],
    relatedSlugs: ["binary-search-index", "mountain-ridge-peak"],
  },
  "mountain-ridge-peak": {
    slug: "mountain-ridge-peak",
    intuition: {
      uz: "`heights[mid]` va `heights[mid + 1]` ni solishtiramiz: ko'tarilayotgan bo'lsa (`<`) cho'qqi o'ngda, tushayotgan bo'lsa cho'qqi `mid` da yoki chapda.",
      ru: "Сравниваем `heights[mid]` с `heights[mid + 1]`: если склон растёт, вершина справа; если падает — в `mid` или левее.",
      en: "Compare `heights[mid]` with `heights[mid + 1]`: an upward slope means the peak lies to the right; a downward slope means it is at `mid` or left.",
    },
    bruteForce: {
      title: { uz: "Maksimum indeksini topish", ru: "Поиск максимума", en: "Linear Maximum Scan" },
      summary: { uz: "Barcha elementlar orasidan eng kattasining indeksini qaytaramiz.", ru: "Находим индекс наибольшего элемента перебором.", en: "Return the index of the global maximum." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Bitta qiymatli cho'qqini `O(log n)` da topish mumkin.", ru: "Не использует монотонность склонов.", en: "Scans the entire ridge linearly." },
      code: `def find_mountain_peak(heights):
    if len(heights) < 3:
        return -1
    best = 0
    for i in range(1, len(heights)):
        if heights[i] > heights[best]:
            best = i
    return best`,
    },
    optimal: {
      title: { uz: "Nishab bo'yicha ikkilik qidiruv", ru: "Бинарный поиск по наклону", en: "Slope Binary Search" },
      summary: { uz: "`while lo < hi` invariantida `mid + 1` har doim `hi` dan oshmaydi.", ru: "При `lo < hi` индекс `mid + 1` всегда корректен.", en: "Under `while lo < hi`, `mid + 1` is always in bounds." },
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Qidiruv oralig'i har qadamda ikki barobar qisqaradi.", ru: "Логарифмическое число сравнений.", en: "Halves candidate indices every iteration." },
      code: `def find_mountain_peak(heights):
    if len(heights) < 3:
        return -1
    lo, hi = 0, len(heights) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if heights[mid] < heights[mid + 1]:
            lo = mid + 1
        else:
            hi = mid
    return lo`,
    },
    edgeCases: [
      { uz: "Uzunligi `3` dan kichik massiv `-1` qaytaradi.", ru: "Длина `< 3` возвращает `-1`.", en: "Arrays shorter than 3 return `-1`." },
      { uz: "Manfiy balandliklar (`[-10, -3, 0, -4, -9] -> 2`).", ru: "Отрицательные высоты работают так же.", en: "Negative elevations work identically." },
    ],
    commonMistakes: [
      { uz: "`hi = mid - 1` yozib haqiqiy cho'qqini tashlab yuborish.", ru: "Ставить `hi = mid - 1`, теряя сам пик.", en: "Setting `hi = mid - 1`, accidentally discarding the peak itself." },
      { uz: "`while lo <= hi` ishlatib `mid + 1` da `IndexError` olish.", ru: "Использовать `lo <= hi` и выйти за границы на `mid + 1`.", en: "Using `lo <= hi` and indexing `heights[mid + 1]` out of range." },
    ],
    relatedSlugs: ["rotated-array-search", "binary-search-index"],
  },
  "min-shipping-capacity": {
    slug: "min-shipping-capacity",
    intuition: {
      uz: "Agar `cap` sig'imi bilan yuklar `days` kunga sig'sa, undan katta har qanday sig'im ham sig'adi. Demak javob `[max(weights), sum(weights)]` oralig'ida ikkilik qidiruv bilan topiladi.",
      ru: "Если вместимости `cap` хватает на `days` дней, то хватит и любой большей. Ищем минимальное подходящее `cap` бинарным поиском по ответу.",
      en: "Feasibility is monotonic in capacity: if `cap` finishes within `days`, every larger capacity does too. Binary search `[max(weights), sum(weights)]`.",
    },
    bruteForce: {
      title: { uz: "Sig'imni birma-bir sinash", ru: "Перебор вместимости", en: "Linear Capacity Search" },
      summary: { uz: "`max(weights)` dan boshlab har bir sig'imni sinab ko'ramiz.", ru: "Проверяем каждое `cap` начиная с `max(weights)`.", en: "Try every capacity upward from `max(weights)`." },
      timeComplexity: "O(n * sum(weights))",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Katta vaznlarda juda sekin ishlaydi.", ru: "Слишком медленно при больших весах.", en: "Too slow when total weight is large." },
      code: `def min_daily_capacity(weights, days):
    if not weights:
        return 0
    cap = max(weights)
    while True:
        used, cur = 1, 0
        for w in weights:
            if cur + w > cap:
                used += 1
                cur = 0
            cur += w
        if used <= days:
            return cap
        cap += 1`,
    },
    optimal: {
      title: { uz: "Javob bo'yicha ikkilik qidiruv", ru: "Бинарный поиск по ответу", en: "Binary Search on Answer" },
      summary: { uz: "Ochko'z `can_ship(cap)` tekshiruvi `O(n)`, sig'im tanlash esa `O(log(sum))`.", ru: "Жадная проверка за `O(n)` внутри бинарного поиска.", en: "Greedy `O(n)` day-count check inside a logarithmic capacity search." },
      timeComplexity: "O(n log(sum(weights)))",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Oraliq `[max(weights), sum(weights)]` qat'iy kafolatlangan.", ru: "Ответ гарантированно лежит в `[max(weights), sum(weights)]`.", en: "Converges tightly inside `[max(weights), sum(weights)]`." },
      code: `def min_daily_capacity(weights, days):
    if not weights:
        return 0
    lo, hi = max(weights), sum(weights)
    while lo < hi:
        mid = (lo + hi) // 2
        used, cur = 1, 0
        for w in weights:
            if cur + w > mid:
                used += 1
                cur = 0
            cur += w
        if used <= days:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
    },
    edgeCases: [
      { uz: "Bo'sh `weights` -> `0`; `days == 1` -> `sum(weights)`.", ru: "Пустой список -> `0`; `days == 1` -> `sum(weights)`.", en: "Empty returns `0`; `days == 1` requires `sum(weights)`." },
      { uz: "`days >= len(weights)` bo'lsa eng og'ir quti `max(weights)` qaytadi.", ru: "`days >= n` возвращает `max(weights)`.", en: "When `days >= len(weights)`, capacity equals `max(weights)`." },
    ],
    commonMistakes: [
      { uz: "`lo = 0` yoki `lo = 1` dan boshlab bitta og'ir quti sig'masligini unutish.", ru: "Начинать `lo` меньше `max(weights)`.", en: "Starting `lo < max(weights)`, allowing an unshippable box." },
      { uz: "`used` ni `0` dan boshlab birinchi kunni sanamay qolish.", ru: "Инициализировать счётчик дней с `0` вместо `1`.", en: "Initializing `used = 0` instead of `1`, undercounting days." },
    ],
    relatedSlugs: ["integer-floor-sqrt", "kth-smallest-matrix-val"],
  },
  "kth-smallest-matrix-val": {
    slug: "kth-smallest-matrix-val",
    intuition: {
      uz: "Matritsa qiymatlari `[matrix[0][0], matrix[-1][-1]]` oralig'ida joylashgan. Har bir `mid` uchun pastki chap burchakdan `O(n)` yurib `<= mid` elementlar sonini sanaymiz; `count >= k` bo'lgan eng kichik qiymat aniq matritsada bor.",
      ru: "Ищем минимальное значение `mid` в `[min, max]`, для которого число элементов `<= mid` не меньше `k`. Подсчёт идёт из левого нижнего угла за `O(n)`.",
      en: "Binary search the smallest value `mid` in `[min, max]` such that at least `k` matrix cells are `<= mid`. Staircase counting from bottom-left takes `O(n)`.",
    },
    bruteForce: {
      title: { uz: "Hammasini tekislab saralash", ru: "Сгладить и отсортировать", en: "Flatten & Sort" },
      summary: { uz: "Barcha `n^2` elementni bitta ro'yxatga yig'ib saralaymiz.", ru: "Собираем все `n^2` элементов и сортируем.", en: "Collect all `n^2` values and sort." },
      timeComplexity: "O(n² log n)",
      spaceComplexity: "O(n²)",
      complexityNote: { uz: "Matritsa tartibidan foydalanmaydi va `O(n²)` xotira oladi.", ru: "Требует `O(n²)` памяти.", en: "Uses `O(n²)` extra memory." },
      code: `def kth_in_sorted_matrix(matrix, k):
    vals = [x for row in matrix for x in row]
    vals.sort()
    return vals[k - 1]`,
    },
    optimal: {
      title: { uz: "Qiymat oralig'ida ikkilik qidiruv + zinapoya sanash", ru: "Бинарный поиск по значению + лесенка", en: "Value-Range BS + Staircase Count" },
      summary: { uz: "Pastki chap `(n - 1, 0)` dan chiqib har bir ustunni bir marta ko'rib chiqamiz.", ru: "За один проход по границе считаем элементы `<= mid`.", en: "Count `<= mid` in `O(n)` time and `O(1)` extra space." },
      timeComplexity: "O(n log(max - min))",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Qo'shimcha xotira ishlatmasdan ishlaydi.", ru: "Константная дополнительная память.", en: "Strictly constant auxiliary space." },
      code: `def kth_in_sorted_matrix(matrix, k):
    n = len(matrix)
    lo, hi = matrix[0][0], matrix[-1][-1]

    def count_le(val):
        r, c, total = n - 1, 0, 0
        while r >= 0 and c < n:
            if matrix[r][c] <= val:
                total += r + 1
                c += 1
            else:
                r -= 1
        return total

    while lo < hi:
        mid = (lo + hi) // 2
        if count_le(mid) >= k:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
    },
    edgeCases: [
      { uz: "`1 x 1` manfiy matritsa `[[-5]], k = 1 -> -5`.", ru: "Матрица `1 x 1` с отрицательным числом.", en: "Single negative cell `[[-5]], k = 1`." },
      { uz: "Takroriy qiymatlar bilan `count_le(mid) >= k` aniq matritsa elementida to'xtaydi.", ru: "Дубликаты корректно обрабатываются условием `>= k`.", en: "Duplicate matrix values converge to the real `k`-th entry." },
    ],
    commonMistakes: [
      { uz: "Massiv indeksida emas, qiymat oralig'ida qidirishda `hi = n * n - 1` qo'yish.", ru: "Искать по индексу вместо диапазона значений.", en: "Confusing index range with value range `[matrix[0][0], matrix[-1][-1]]`." },
      { uz: "`count_le` da `matrix[r][c] < val` (qat'iy) yozib teng elementlarni yo'qotish.", ru: "Строгое `<` вместо `<=` ломает дубликаты.", en: "Using `<` instead of `<=` inside `count_le`." },
    ],
    relatedSlugs: ["min-shipping-capacity", "median-two-sorted-arrays"],
  },
  "median-two-sorted-arrays": {
    slug: "median-two-sorted-arrays",
    intuition: {
      uz: "Qisqaroq massiv `a` da kesish nuqtasi `i` ni tanlasak, `b` dagi nuqta `j = (m + n + 1) // 2 - i` avtomatik aniqlanadi. `a_left <= b_right` va `b_left <= a_right` bajarilishi bilan mediana chegara elementlaridan darhol topiladi.",
      ru: "Подбираем разрез `i` в меньшем массиве `a`, тогда `j = (m + n + 1) // 2 - i`. Условие `a_left <= b_right` и `b_left <= a_right` гарантирует правильное деление пополам.",
      en: "Binary search the cut `i` in the shorter array `a`, fixing `j = (m + n + 1) // 2 - i` in `b`. When `a_left <= b_right` and `b_left <= a_right`, the median sits right on the boundary.",
    },
    bruteForce: {
      title: { uz: "Birlashtirib medianani olish", ru: "Слить и взять медиану", en: "Merge & Take Median" },
      summary: { uz: "Ikkala ro'yxatni qo'shib saralaymiz.", ru: "Объединяем и сортируем оба списка.", en: "Concatenate and sort both lists." },
      timeComplexity: "O((m + n) log(m + n))",
      spaceComplexity: "O(m + n)",
      complexityNote: { uz: "Saralanganlik va `O(log(min))` talabini e'tiborga olmaydi.", ru: "Не укладывается в `O(log(min(m, n)))`.", en: "Fails the logarithmic time bound." },
      code: `def find_sorted_median(a, b):
    merged = sorted(a + b)
    n = len(merged)
    if n % 2 == 1:
        return float(merged[n // 2])
    return (merged[n // 2 - 1] + merged[n // 2]) / 2.0`,
    },
    optimal: {
      title: { uz: "Qisqaroq massivda bo'lish (Partition Binary Search)", ru: "Бинарный поиск разреза", en: "Partition Binary Search" },
      summary: { uz: "`-inf` va `+inf` qo'riqchilari bo'sh chap/o'ng qismlarni xavfsiz qamrab oladi.", ru: "Границы `-inf` и `+inf` упрощают крайние случаи.", en: "Sentinels `-inf`/`+inf` eliminate boundary branching." },
      timeComplexity: "O(log(min(m, n)))",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Hech qanday massiv birlashtirilmaydi.", ru: "Без слияния массивов.", en: "Zero array allocation." },
      code: `def find_sorted_median(a, b):
    if len(a) > len(b):
        a, b = b, a
    m, n = len(a), len(b)
    half = (m + n + 1) // 2
    lo, hi = 0, m
    inf = float("inf")
    while lo <= hi:
        i = (lo + hi) // 2
        j = half - i
        a_left = a[i - 1] if i > 0 else -inf
        a_right = a[i] if i < m else inf
        b_left = b[j - 1] if j > 0 else -inf
        b_right = b[j] if j < n else inf
        if a_left <= b_right and b_left <= a_right:
            if (m + n) % 2 == 1:
                return float(max(a_left, b_left))
            return (max(a_left, b_left) + min(a_right, b_right)) / 2.0
        if a_left > b_right:
            hi = i - 1
        else:
            lo = i + 1
    return 0.0`,
    },
    edgeCases: [
      { uz: "Massivlardan biri bo'sh (`[], [5] -> 5.0`).", ru: "Один из массивов пуст.", en: "One empty array works without special casing." },
      { uz: "Barcha sonlar manfiy yoki takroriy bo'lganda ham to'g'ri ishlaydi.", ru: "Отрицательные значения и дубликаты.", en: "Handles all-negative and duplicate-heavy arrays." },
    ],
    commonMistakes: [
      { uz: "Qisqaroq massivni `a` qilib almashtirmaslik — `j` manfiy chiqib ketishi mumkin.", ru: "Не поменять массивы местами, из-за чего `j` выходит за границы.", en: "Forgetting to swap so `len(a) <= len(b)`, causing out-of-range `j`." },
      { uz: "Toq uzunlikda `float(...)` o'rniga noto'g'ri yarimdan `min` olish.", ru: "Взять `min(right)` вместо `max(left)` при `half = (m + n + 1) // 2`.", en: "Taking `min(a_right, b_right)` when `half = (m + n + 1) // 2` puts the median on the left." },
    ],
    relatedSlugs: ["kth-smallest-matrix-val", "rotated-array-search"],
  },
};
