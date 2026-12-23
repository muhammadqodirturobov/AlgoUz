import type { ProblemStudyGuide } from "./types";

export const SLIDING_WINDOW_STUDY_GUIDES: Record<string, ProblemStudyGuide> = {
  "max-window-sum-k": {
    slug: "max-window-sum-k",
    intuition: {
      uz: "Qo'shni ikki oynada `k - 1` element bir xil! Har qadamda butun oynani qayta qo'shmasdan, kiruvchi elementni qo'shib chiquvchini ayiramiz.",
      ru: "Два соседних окна делят `k - 1` общих элементов. При сдвиге просто прибавляем новый элемент и вычитаем уходящий.",
      en: "Adjacent windows share `k - 1` elements. Slide in `O(1)` by adding the entering element and subtracting the leaving one.",
    },
    bruteForce: {
      title: { uz: "Har bir oynani qayta yig'ish", ru: "Суммирование каждого окна", en: "Re-Sum Every Window" },
      summary: { uz: "`sum(nums[i:i+k])` ni har bir `i` uchun hisoblaymiz.", ru: "Вычисляем `sum(nums[i:i+k])` для каждой позиции.", en: "Call `sum(nums[i:i+k])` at each offset." },
      timeComplexity: "O(n · k)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Katta `k` da sekinlashadi.", ru: "Медленно при больших `k`.", en: "Degrades when `k` is proportional to `n`." },
      code: `def max_sum_window(nums, k):
    if k <= 0 or k > len(nums):
        return 0
    return max(sum(nums[i:i + k]) for i in range(len(nums) - k + 1))`,
    },
    optimal: {
      title: { uz: "O'zgarmas sirpanuvchi oyna (`O(n)`)", ru: "Фиксированное скользящее окно (`O(n)`)", en: "Fixed Sliding Window" },
      summary: { uz: "Birinchi oynani `sum(nums[:k])` dan boshlab bitta sikl bilan siljitamiz.", ru: "Инициализируем `cur = sum(nums[:k])` и сдвигаем окно за один проход.", en: "Seed `cur = sum(nums[:k])` and update `cur += nums[i] - nums[i - k]`." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "`k` qanchalik katta bo'lmasin chiziqli ishlaydi.", ru: "Линейно независимо от размера окна `k`.", en: "Linear regardless of `k`." },
      code: `def max_sum_window(nums, k):
    if k <= 0 or k > len(nums):
        return 0
    cur = sum(nums[:k])
    best = cur
    for i in range(k, len(nums)):
        cur += nums[i] - nums[i - k]
        if cur > best:
            best = cur
    return best`,
    },
    edgeCases: [
      { uz: "`k <= 0`, `k > len(nums)` yoki bo'sh ro'yxat `0` qaytaradi.", ru: "При `k <= 0`, `k > len(nums)` или пустом списке — `0`.", en: "Invalid `k` or empty input returns `0`." },
      { uz: "Hamma sonlar manfiy (`[-5, -2, -8, -1], k = 2 -> -7`).", ru: "Все числа отрицательные (`-> -7`).", en: "All-negative arrays must not initialize `best = 0`." },
    ],
    commonMistakes: [
      { uz: "`best = 0` deb boshlash barcha manfiy oynalarda xato `0` qaytaradi.", ru: "Инициализировать `best = 0` вместо суммы первого окна.", en: "Initializing `best = 0` fails when every window sum is negative." },
      { uz: "Chiquvchi indeks sifatida `nums[i - k + 1]` ni olish.", ru: "Вычитать `nums[i - k + 1]` вместо `nums[i - k]`.", en: "Subtracting `nums[i - k + 1]` instead of `nums[i - k]`." },
    ],
    relatedSlugs: ["count-threshold-windows", "max-vowels-in-window"],
  },
  "count-threshold-windows": {
    slug: "count-threshold-windows",
    intuition: {
      uz: "`sum / k >= threshold` shartini butun sonlarda `sum >= threshold * k` deb yozsak, kasr sonlardagi yaxlitlash xatolaridan qutulamiz.",
      ru: "Замена `sum / k >= threshold` на целочисленное `sum >= threshold * k` избавляет от погрешностей чисел с плавающей точкой.",
      en: "Rewriting `sum / k >= threshold` as `sum >= threshold * k` keeps all arithmetic exact in integers.",
    },
    bruteForce: {
      title: { uz: "Har bir oynani qayta yig'ish", ru: "Повторное суммирование окон", en: "Re-Sum Each Window" },
      summary: { uz: "Har bir oyna uchun `sum(nums[i:i+k]) >= target` ni tekshiramiz.", ru: "Проверяем `sum(nums[i:i+k]) >= target` для каждого окна.", en: "Check `sum(nums[i:i+k]) >= target` directly." },
      timeComplexity: "O(n · k)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Katta `k` da sekin.", ru: "Медленно для больших `k`.", en: "Slow when `k` is large." },
      code: `def count_avg_at_least(nums, k, threshold):
    if k <= 0 or k > len(nums):
        return 0
    target = threshold * k
    return sum(1 for i in range(len(nums) - k + 1) if sum(nums[i:i + k]) >= target)`,
    },
    optimal: {
      title: { uz: "Butun sonli sirpanuvchi oyna", ru: "Целочисленное скользящее окно", en: "Integer Sliding Window" },
      summary: { uz: "`target = threshold * k` bilan bitta o'tishda sanaymiz.", ru: "За один проход сравниваем сумму окна с `threshold * k`.", en: "Maintain the running window sum and compare against `threshold * k`." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Bo'lish amalini butunlay yo'qotadi.", ru: "Без операций деления.", en: "Zero floating-point division." },
      code: `def count_avg_at_least(nums, k, threshold):
    if k <= 0 or k > len(nums):
        return 0
    target = threshold * k
    cur = sum(nums[:k])
    count = 1 if cur >= target else 0
    for i in range(k, len(nums)):
        cur += nums[i] - nums[i - k]
        if cur >= target:
            count += 1
    return count`,
    },
    edgeCases: [
      { uz: "Chegara tenglik (`cur == threshold * k`) sanalishi shart (`>=`).", ru: "Равенство порогу учитывается (`>=`).", en: "Exact threshold match counts (`>=`)." },
      { uz: "Manfiy `threshold` va `k <= 0` / `k > len(nums)` holatlari.", ru: "Отрицательный порог и некорректное `k`.", en: "Negative thresholds and out-of-range `k`." },
    ],
    commonMistakes: [
      { uz: "Birinchi oynani tekshirishni unutish.", ru: "Забыть проверить самое первое окно `[0..k-1]`.", en: "Starting `count = 0` and forgetting to test the initial window." },
      { uz: "Butun bo'lish `//` ishlatib manfiy sonlarda yaxlitlash xatosi qilish.", ru: "Использовать `sum // k >= threshold` вместо умножения.", en: "Dividing with `sum / k` unnecessarily introduces floating point." },
    ],
    relatedSlugs: ["max-window-sum-k", "min-subarray-sum-ge"],
  },
  "max-vowels-in-window": {
    slug: "max-vowels-in-window",
    intuition: {
      uz: "Oynaning unlilar sonini `cur` da saqlab, yangi belgi unli bo'lsa `+1`, oynadan chiqqan belgi unli bo'lsa `-1` qilamiz.",
      ru: "Поддерживаем число гласных `cur` в окне: `+1` за входящую гласную, `-1` за выходящую.",
      en: "Track active vowel count `cur`: add `1` when the entering character is a vowel and subtract `1` when the leaving character is a vowel.",
    },
    bruteForce: {
      title: { uz: "Har bir kesmada unlilarni sanash", ru: "Подсчёт гласных в каждом срезе", en: "Count Per Substring" },
      summary: { uz: "Har bir `s[i:i+k]` da unlilarni qaytadan sanaymiz.", ru: "Пересчитываем гласные в каждой подстроке `s[i:i+k]`.", en: "Recount vowels inside every slice `s[i:i+k]`." },
      timeComplexity: "O(n · k)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Katta oynalarda takroriy ish.", ru: "Лишние повторные проверки.", en: "Redundant recounting for large `k`." },
      code: `def max_vowels_window(s, k):
    if k <= 0 or k > len(s):
        return 0
    vowels = set("aeiouAEIOU")
    return max(sum(1 for ch in s[i:i + k] if ch in vowels) for i in range(len(s) - k + 1))`,
    },
    optimal: {
      title: { uz: "O'zgarmas oyna hisoblagichi", ru: "Счётчик фиксированного окна", en: "Sliding Vowel Counter" },
      summary: { uz: "`best == k` ga yetganda erta chiqamiz — bundan kattasi bo'lishi mumkin emas.", ru: "Если `best == k`, сразу выходим досрочно.", en: "Early-exit immediately if `best == k`." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Bitta chiziqli o'tish.", ru: "Один проход, константная память.", en: "Linear pass, constant space." },
      code: `def max_vowels_window(s, k):
    if k <= 0 or k > len(s):
        return 0
    vowels = set("aeiouAEIOU")
    cur = sum(1 for ch in s[:k] if ch in vowels)
    best = cur
    for i in range(k, len(s)):
        if s[i] in vowels:
            cur += 1
        if s[i - k] in vowels:
            cur -= 1
        if cur > best:
            best = cur
            if best == k:
                return best
    return best`,
    },
    edgeCases: [
      { uz: "Katta va kichik unlilar (`\"AEIOU\"`, `k = 5 -> 5`).", ru: "Заглавные и строчные гласные.", en: "Case-insensitive vowels including uppercase." },
      { uz: "Bo'sh satr, `k > len(s)` va unlisiz satrlar `0` qaytaradi.", ru: "Пустая строка, `k > len(s)` и отсутствие гласных -> `0`.", en: "Empty string, oversized `k`, and consonant-only strings return `0`." },
    ],
    commonMistakes: [
      { uz: "Katta unli harflarni (`A, E, I, O, U`) unutish.", ru: "Не учесть заглавные гласные.", en: "Checking only lowercase `aeiou`." },
      { uz: "Unli bo'lmagan belgida ham `cur -= 1` bajarish.", ru: "Уменьшать `cur` даже для согласных.", en: "Decrementing `cur` unconditionally when leaving." },
    ],
    relatedSlugs: ["count-vowels", "max-window-sum-k"],
  },
  "min-subarray-sum-ge": {
    slug: "min-subarray-sum-ge",
    intuition: {
      uz: "Barcha sonlar musbat bo'lgani uchun oynani o'ngga kengaytirish yig'indini oshiradi, chapdan qisqartirish esa kamaytiradi. Shuning uchun o'zgaruvchan oyna `O(n)` da ishlaydi.",
      ru: "Все числа положительны, поэтому расширение окна вправо всегда увеличивает сумму, а сужение слева — уменьшает. Это гарантирует `O(n)`.",
      en: "Because all numbers are positive, expanding `right` monotonically increases the sum and shrinking `left` monotonically decreases it.",
    },
    bruteForce: {
      title: { uz: "Har bir boshlanishdan kengaytirish", ru: "Перебор от каждой стартовой позиции", en: "Expand From Every Start" },
      summary: { uz: "Har bir `i` dan boshlab yig'indi `>= target` bo'lguncha yuramiz.", ru: "От каждого `i` расширяем отрезок до достижения `target`.", en: "Walk forward from every start index until the sum reaches `target`." },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Katta ro'yxatlarda kvadratik.", ru: "Квадратичная сложность.", en: "Quadratic on large arrays." },
      code: `def min_length_subarray_sum(nums, target):
    n = len(nums)
    best = n + 1
    for i in range(n):
        s = 0
        for j in range(i, n):
            s += nums[j]
            if s >= target:
                if j - i + 1 < best:
                    best = j - i + 1
                break
    return 0 if best > n else best`,
    },
    optimal: {
      title: { uz: "O'zgaruvchan sirpanuvchi oyna", ru: "Динамическое скользящее окно", en: "Variable Sliding Window" },
      summary: { uz: "`cur >= target` bo'lguncha `left` dan qisqartirib, eng qisqa uzunlikni saqlaymiz.", ru: "Пока `cur >= target`, обновляем минимум и двигаем `left` вправо.", en: "Shrink `left` in a `while cur >= target` loop updating `best` each time." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "`left` va `right` har biri ko'pi bilan `n` marta yuradi.", ru: "Оба указателя проходят массив не более одного раза.", en: "Each pointer advances at most `n` times." },
      code: `def min_length_subarray_sum(nums, target):
    left = 0
    cur = 0
    n = len(nums)
    best = n + 1
    for right, x in enumerate(nums):
        cur += x
        while cur >= target:
            if right - left + 1 < best:
                best = right - left + 1
            cur -= nums[left]
            left += 1
    return 0 if best > n else best`,
    },
    edgeCases: [
      { uz: "Yechim yo'q bo'lsa (`[1, 1, 1], 10`) -> `0`.", ru: "Если сумма недостижима -> `0`.", en: "Unreachable target returns `0`." },
      { uz: "Bitta element yetarli bo'lsa (`[4], 4` -> `1`).", ru: "Один элемент достаточен (`[4], 4` -> `1`).", en: "Single element meeting `target` returns `1`." },
    ],
    commonMistakes: [
      { uz: "`while` o'rniga `if` ishlatish oynani maksimal qisqartira olmaydi.", ru: "Использовать `if` вместо `while` при сужении окна.", en: "Using `if` instead of `while` fails to shrink away excess leading values." },
      { uz: "Yechim topilmaganda `n + 1` sentinel qiymatini qaytarib yuborish.", ru: "Вернуть `n + 1` вместо `0`, если ответ не найден.", en: "Forgetting to convert sentinel `n + 1` back to `0`." },
    ],
    relatedSlugs: ["max-window-sum-k", "smallest-window-covering"],
  },
  "max-consecutive-ones-flips": {
    slug: "max-consecutive-ones-flips",
    intuition: {
      uz: "Savolni boshqacha o'qisak: ichida ko'pi bilan `k` ta `0` bor eng uzun uzluksiz oynani topish! `zeros > k` bo'lganda `left` ni o'ngga siljitamiz.",
      ru: "Переформулируем: найдите самое длинное окно, содержащее не более `k` нулей. При `zeros > k` сдвигаем `left` вправо.",
      en: "Reframe the task as finding the longest contiguous window containing at most `k` zeros. Shrink `left` whenever `zeros > k`.",
    },
    bruteForce: {
      title: { uz: "Har bir indeksdan `k` ta nol sanash", ru: "Перебор всех окон с лимитом нулей", en: "Nested Zero-Budget Scan" },
      summary: { uz: "Har bir `i` dan boshlab `k + 1`-nolga duch kelguncha yuramiz.", ru: "От каждого `i` двигаемся, пока нулей `<= k`.", en: "Scan forward from every start until more than `k` zeros appear." },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Katta massivda sekin.", ru: "Квадратично при больших входах.", en: "Quadratic time." },
      code: `def longest_ones_with_flips(bits, k):
    best = 0
    n = len(bits)
    for i in range(n):
        zeros = 0
        for j in range(i, n):
            if bits[j] == 0:
                zeros += 1
            if zeros > k:
                break
            if j - i + 1 > best:
                best = j - i + 1
    return best`,
    },
    optimal: {
      title: { uz: "Nol byudjetli sirpanuvchi oyna", ru: "Скользящее окно с бюджетом нулей", en: "Zero-Budget Sliding Window" },
      summary: { uz: "Oynada `zeros <= k` invariantini saqlab `O(n)` da eng uzun uzunlikni topamiz.", ru: "Поддерживаем инвариант `zeros <= k` за `O(n)`.", en: "Maintain the `zeros <= k` invariant in one linear pass." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Doimiy xotira bilan optimal.", ru: "Оптимальное время и константная память.", en: "Optimal `O(n)` time and `O(1)` space." },
      code: `def longest_ones_with_flips(bits, k):
    left = 0
    zeros = 0
    best = 0
    for right, b in enumerate(bits):
        if b == 0:
            zeros += 1
        while zeros > k:
            if bits[left] == 0:
                zeros -= 1
            left += 1
        if right - left + 1 > best:
            best = right - left + 1
    return best`,
    },
    edgeCases: [
      { uz: "`k = 0` bo'lsa asl ketma-ket `1` lar uzunligi; barcha nollar va `k >= len` -> `len`.", ru: "`k = 0` даёт обычную серию единиц; `k >= len` -> `len`.", en: "`k = 0` counts existing `1` runs; `k >= len` flips everything." },
      { uz: "Bo'sh ro'yxat `[]` -> `0`.", ru: "Пустой список -> `0`.", en: "Empty input returns `0`." },
    ],
    commonMistakes: [
      { uz: "`left` siljiganda `bits[left] == 0` tekshiruvini unutish.", ru: "Уменьшать `zeros` без проверки `bits[left] == 0`.", en: "Decrementing `zeros` unconditionally when advancing `left`." },
      { uz: "`zeros >= k` deb noto'g'ri qisqartirish (teng `k` hali ruxsat etilgan!).", ru: "Сужать окно при `zeros >= k` вместо `zeros > k`.", en: "Shrinking on `>= k` instead of `> k` wastes one allowed flip." },
    ],
    relatedSlugs: ["longest-k-distinct-chars", "longest-unique-substring"],
  },
  "longest-k-distinct-chars": {
    slug: "longest-k-distinct-chars",
    intuition: {
      uz: "Oynadagi harflar chastotasini `freq` lug'atida saqlaymiz. Noyob belgilar soni `len(freq) > k` bo'lganda `left` belgisini kamaytirib (soni `0` bo'lsa o'chirib!) oynani qisqartiramiz.",
      ru: "Храним частоты символов окна в `freq`. Пока `len(freq) > k`, уменьшаем частоту `s[left]`, удаляя ключ при нуле, и двигаем `left`.",
      en: "Track character counts in `freq`. While `len(freq) > k`, decrement `s[left]`, delete keys that hit `0`, and advance `left`.",
    },
    bruteForce: {
      title: { uz: "Har bir boshlanishdan to'plam kengaytirish", ru: "Перебор с множеством символов", en: "Nested Distinct Set" },
      summary: { uz: "Har bir `i` dan noyob belgilar soni `k` dan oshguncha yurib chiqamiz.", ru: "От каждого `i` расширяемся, пока `len(seen) <= k`.", en: "Grow a `set` from every start until its size exceeds `k`." },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(k)",
      complexityNote: { uz: "Katta satrlarda sekin.", ru: "Медленно на длинных строках.", en: "Quadratic time on long strings." },
      code: `def longest_k_distinct(s, k):
    if k <= 0:
        return 0
    best = 0
    n = len(s)
    for i in range(n):
        seen = set()
        for j in range(i, n):
            seen.add(s[j])
            if len(seen) > k:
                break
            if j - i + 1 > best:
                best = j - i + 1
    return best`,
    },
    optimal: {
      title: { uz: "Sirpanuvchi oyna + chastota lug'ati", ru: "Скользящее окно + словарь частот", en: "Sliding Window + Frequency Map" },
      summary: { uz: "Har bir belgi lug'atga bir marta kiradi va ko'pi bilan bir marta chiqadi.", ru: "Каждый символ добавляется и удаляется не более одного раза.", en: "Each character enters and exits the map at most once." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(k)",
      complexityNote: { uz: "Kalit `0` ga tushganda `del freq[lch]` qilish `len(freq)` ni aniq saqlaydi.", ru: "Удаление нулевых ключей поддерживает точный `len(freq)`.", en: "Deleting zero-count keys keeps `len(freq)` exact in `O(1)`." },
      code: `def longest_k_distinct(s, k):
    if k <= 0 or not s:
        return 0
    freq = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        freq[ch] = freq.get(ch, 0) + 1
        while len(freq) > k:
            lch = s[left]
            freq[lch] -= 1
            if freq[lch] == 0:
                del freq[lch]
            left += 1
        if right - left + 1 > best:
            best = right - left + 1
    return best`,
    },
    edgeCases: [
      { uz: "`k <= 0` yoki bo'sh satr `\"\"` -> `0`.", ru: "При `k <= 0` или пустой строке — `0`.", en: "`k <= 0` or empty string returns `0`." },
      { uz: "`k` noyob belgilar sonidan katta bo'lsa butun `len(s)` qaytadi.", ru: "Если `k` больше числа уникальных символов — `len(s)`.", en: "When `k` exceeds distinct chars, return `len(s)`." },
    ],
    commonMistakes: [
      { uz: "`freq[lch]` qiymati `0` bo'lganda kalitni `del` bilan o'chirmaslik.", ru: "Оставлять ключи со значением `0` в словаре.", en: "Leaving zero-count keys in `freq` inflates `len(freq)`." },
      { uz: "`set` ishlatib bir belgining oynadagi qolgan nusxasini yo'qotib qo'yish.", ru: "Использовать `set` вместо частот и терять повторы.", en: "Using a `set` instead of frequencies prematurely removes repeated chars." },
    ],
    relatedSlugs: ["longest-unique-substring", "subarrays-exactly-k-distinct"],
  },
  "has-anagram-window": {
    slug: "has-anagram-window",
    intuition: {
      uz: "`pattern` uzunligi `m` ga teng o'zgarmas oyna bo'ylab `26` talik harf chastota massivini yuritamiz. Oyna massivi `pattern` massiviga teng bo'lsa anagramma topildi!",
      ru: "Двигаем окно длины `len(pattern)` по `text`, обновляя массив из 26 частот. Совпадение массивов означает найденную перестановку.",
      en: "Slide a fixed window of size `len(pattern)` across `text`, maintaining a 26-bucket frequency array and checking equality with `pattern`'s counts.",
    },
    bruteForce: {
      title: { uz: "Har bir oynani `Counter` bilan solishtirish", ru: "Сравнение `Counter` для каждого окна", en: "Rebuild Counter Per Window" },
      summary: { uz: "Har bir `text[i:i+m]` uchun `Counter` tuzib solishtiramiz.", ru: "Создаём `Counter` для каждой подстроки длины `m`.", en: "Build and compare a `Counter` for every slice of length `m`." },
      timeComplexity: "O(n · m)",
      spaceComplexity: "O(k)",
      complexityNote: { uz: "Katta `m` da har safar qayta sanash sekin.", ru: "Повторный подсчёт при больших `m`.", en: "Redundant recounting when `m` is large." },
      code: `from collections import Counter

def contains_permutation(pattern, text):
    m, n = len(pattern), len(text)
    if m == 0:
        return True
    if m > n:
        return False
    need = Counter(pattern)
    for i in range(n - m + 1):
        if Counter(text[i:i + m]) == need:
            return True
    return False`,
    },
    optimal: {
      title: { uz: "26 talik chastota oynasi (`O(n)`)", ru: "Скользящее окно на 26 частот (`O(n)`)", en: "26-Bucket Sliding Frequency" },
      summary: { uz: "Bitta `matches` soni yordamida `26` katakni qayta solishtirmasdan `O(1)` da tekshiramiz.", ru: "Отслеживаем число совпадающих корзин `matches` за `O(1)` на шаг.", en: "Update a 26-letter frequency window and track `matches` for `O(1)` step verification." },
      timeComplexity: "O(n + m)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Alifbo o'lchami `26` — doimiy xotira.", ru: "Размер алфавита фиксирован (`26`).", en: "Constant 26-element arrays and strict linear time." },
      code: `def contains_permutation(pattern, text):
    m, n = len(pattern), len(text)
    if m == 0:
        return True
    if m > n:
        return False
    need = [0] * 26
    win = [0] * 26
    base = ord("a")
    for i in range(m):
        need[ord(pattern[i]) - base] += 1
        win[ord(text[i]) - base] += 1
    if need == win:
        return True
    for i in range(m, n):
        win[ord(text[i]) - base] += 1
        win[ord(text[i - m]) - base] -= 1
        if need == win:
            return True
    return False`,
    },
    edgeCases: [
      { uz: "Bo'sh `pattern` -> `True`; `len(pattern) > len(text)` -> `False`.", ru: "Пустой `pattern` -> `True`; шаблон длиннее текста -> `False`.", en: "Empty pattern returns `True`; oversized pattern returns `False`." },
      { uz: "Satr oxirida joylashgan anagramma (`\"abc\"`, `\"bbbca\"` -> `True`).", ru: "Совпадение в самом конце текста.", en: "Match positioned at the final window." },
    ],
    commonMistakes: [
      { uz: "`m == 0` va `m > n` chegara shartlarini tekshirmaslik.", ru: "Не обработать `m == 0` и `m > n`.", en: "Skipping empty/oversized pattern guards." },
      { uz: "To'plam (`set`) ishlatib harflar takrorlanishini yo'qotish.", ru: "Сравнивать множества символов вместо частот.", en: "Comparing character sets ignores duplicate counts." },
    ],
    relatedSlugs: ["check-anagram-pair", "smallest-window-covering"],
  },
  "sliding-window-maximums": {
    slug: "sliding-window-maximums",
    intuition: {
      uz: "Monoton kamayuvchi `deque` da faqat joriy oynaga tegishli indekslarni saqlaymiz. Yangi kattaroq element kelsa, undan kichik barcha orqa elementlar hech qachon maksimum bo'la olmaydi — ularni olib tashlaymiz.",
      ru: "Храним в убывающем `deque` индексы элементов текущего окна. Новый больший элемент делает все меньшие элементы сзади бесполезными — удаляем их.",
      en: "Keep candidate indices in a decreasing monotonic deque. Pop expired indices from the front and smaller values from the back so `dq[0]` is always the window maximum.",
    },
    bruteForce: {
      title: { uz: "Har bir oynaning `max` qiymatini olish", ru: "Вызов `max` для каждого окна", en: "Max Per Window Slice" },
      summary: { uz: "`max(nums[i:i+k])` ni har bir oyna uchun hisoblaymiz.", ru: "Считаем `max(nums[i:i+k])` напрямую.", en: "Call `max(nums[i:i+k])` at every offset." },
      timeComplexity: "O(n · k)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "`k = 500`, `n = 10^4` da juda sekin.", ru: "Медленно при больших `n` и `k`.", en: "Too slow when both `n` and `k` are large." },
      code: `def window_maximums(nums, k):
    if k <= 0 or k > len(nums):
        return []
    return [max(nums[i:i + k]) for i in range(len(nums) - k + 1)]`,
    },
    optimal: {
      title: { uz: "Monoton `deque` (`O(n)`)", ru: "Монотонный `deque` (`O(n)`)", en: "Monotonic Deque (`O(n)`)" },
      summary: { uz: "Har bir indeks `deque` ga ko'pi bilan bir marta kiradi va bir marta chiqadi.", ru: "Каждый индекс попадает в `deque` и удаляется не более одного раза.", en: "Each index is pushed once and popped at most once, giving strict `O(n)` time." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(k)",
      complexityNote: { uz: "Oyna maksimumi har doim `nums[dq[0]]` da.", ru: "Максимум текущего окна всегда в `nums[dq[0]]`.", en: "Front of deque always holds the current window's maximum index." },
      code: `from collections import deque

def window_maximums(nums, k):
    if k <= 0 or k > len(nums):
        return []
    dq = deque()
    out = []
    for i, x in enumerate(nums):
        while dq and dq[0] <= i - k:
            dq.popleft()
        while dq and nums[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            out.append(nums[dq[0]])
    return out`,
    },
    edgeCases: [
      { uz: "Bo'sh ro'yxat, `k <= 0` yoki `k > len(nums)` -> `[]`.", ru: "Пустой список или некорректное `k` -> `[]`.", en: "Empty input or invalid `k` returns `[]`." },
      { uz: "Manfiy sonlar va qat'iy kamayuvchi ketma-ketliklarda eskirgan indekslar o'z vaqtida chiqishi shart.", ru: "На убывающих списках критично удаление устаревших индексов спереди.", en: "Decreasing sequences rely on front eviction (`dq[0] <= i - k`)." },
    ],
    commonMistakes: [
      { uz: "`deque` ga indeks o'rniga qiymatning o'zini solib qo'yish eskirgan elementni aniqlashga yo'l qo'ymaydi.", ru: "Хранить значения вместо индексов в `deque`.", en: "Storing raw values instead of indices makes window expiration impossible." },
      { uz: "`if` o'rniga `while` ishlatmaslik orqadagi barcha kichik elementlarni tozalab bo'lmaydi.", ru: "Использовать `if` вместо `while` при очистке хвоста.", en: "Using `if` instead of `while` fails to preserve monotonic order." },
    ],
    relatedSlugs: ["max-window-sum-k", "valid-brackets"],
  },
  "subarrays-exactly-k-distinct": {
    slug: "subarrays-exactly-k-distinct",
    intuition: {
      uz: "Aynan `k` ta noyob elementli oynalarni bevosita sanash qiyin, chunki kengaytirish ham, qisqartirish ham yaroqlilikni saqlashi mumkin. Ammo `at_most(k) - at_most(k - 1)` ayirmasi masalani ikkita oddiy `O(n)` oynaga ajratadi!",
      ru: "Считать ровно `k` напрямую сложно, но формула `at_most(k) - at_most(k - 1)` сводит задачу к двум обычным скользящим окнам за `O(n)`.",
      en: "Counting exactly `k` distinct directly is tricky, so decompose it into `at_most(k) - at_most(k - 1)` — two straightforward `O(n)` sliding windows.",
    },
    bruteForce: {
      title: { uz: "Barcha qism massivlarda `set` yuritish", ru: "Перебор всех подмассивов с множеством", en: "Nested Distinct Set Scan" },
      summary: { uz: "Har bir `i` dan noyob elementlar soni `k` ga teng bo'lganda sanaymiz.", ru: "От каждого старта `i` расширяем множество, считая `len(seen) == k`.", en: "Grow a `set` from every start index and count when `len(seen) == k`." },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(k)",
      complexityNote: { uz: "Katta `n = 10^4` da sekin.", ru: "Квадратично при больших входах.", en: "Quadratic time on large arrays." },
      code: `def count_exact_k_distinct(nums, k):
    if k <= 0:
        return 0
    total = 0
    n = len(nums)
    for i in range(n):
        seen = set()
        for j in range(i, n):
            seen.add(nums[j])
            if len(seen) == k:
                total += 1
            elif len(seen) > k:
                break
    return total`,
    },
    optimal: {
      title: { uz: "`at_most(k) - at_most(k - 1)` formulasi", ru: "Трюк `at_most(k) - at_most(k - 1)`", en: "At-Most-K Decomposition" },
      summary: { uz: "Oynada ko'pi bilan `limit` noyob son bo'lganda `right` da tugaydigan yaroqli qism massivlar soni `right - left + 1` ga teng.", ru: "Для каждого `right` число валидных окончаний равно `right - left + 1`.", en: "For each `right`, there are exactly `right - left + 1` valid subarrays ending at `right`." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(k)",
      complexityNote: { uz: "Atigi ikkita chiziqli o'tish.", ru: "Ровно два линейных прохода.", en: "Two clean linear passes." },
      code: `def count_exact_k_distinct(nums, k):
    if k <= 0 or not nums:
        return 0

    def at_most(limit):
        freq = {}
        left = 0
        total = 0
        for right, x in enumerate(nums):
            freq[x] = freq.get(x, 0) + 1
            while len(freq) > limit:
                lx = nums[left]
                freq[lx] -= 1
                if freq[lx] == 0:
                    del freq[lx]
                left += 1
            total += right - left + 1
        return total

    return at_most(k) - at_most(k - 1)`,
    },
    edgeCases: [
      { uz: "`k <= 0` yoki bo'sh ro'yxat -> `0`; noyob elementlar `k` dan kam bo'lsa -> `0`.", ru: "`k <= 0`, пустой список или нехватка уникальных значений -> `0`.", en: "`k <= 0`, empty input, or fewer than `k` distinct items return `0`." },
      { uz: "Hammasi bir xil (`[1, 1, 1], k = 1 -> 6`, `k = 2 -> 0`).", ru: "Все одинаковые (`k = 1 -> 6`, `k = 2 -> 0`).", en: "All-equal arrays verify `n * (n + 1) // 2` for `k = 1`." },
    ],
    commonMistakes: [
      { uz: "Yaroqli oynada `total += 1` deb sanash (to'g'risi `right - left + 1`).", ru: "Прибавлять `1` вместо `right - left + 1`.", en: "Adding `1` instead of `right - left + 1` misses all shorter valid suffixes." },
      { uz: "`freq[lx] == 0` bo'lganda kalitni o'chirishni unutish.", ru: "Не удалять нулевые ключи из `freq`.", en: "Forgetting to delete keys reaching `0` breaks `len(freq)`." },
    ],
    relatedSlugs: ["longest-k-distinct-chars", "subarray-sum-equals-k"],
  },
};
