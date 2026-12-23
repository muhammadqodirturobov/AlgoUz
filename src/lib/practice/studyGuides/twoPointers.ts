import type { ProblemStudyGuide } from "./types";

export const TWO_POINTERS_STUDY_GUIDES: Record<string, ProblemStudyGuide> = {
  "sorted-pair-target": {
    slug: "sorted-pair-target",
    intuition: {
      uz: "Ro'yxat o'sish tartibida saralangan: `left = 0` va `right = n - 1` dan boshlaymiz. Yig'indi kichik bo'lsa `left += 1` (kattalashtiramiz), katta bo'lsa `right -= 1` (kichiklashtiramiz).",
      ru: "Список отсортирован: начинаем с `left = 0` и `right = n - 1`. Если сумма меньше `target`, сдвигаем `left += 1`, если больше — `right -= 1`.",
      en: "Because `nums` is sorted, start at both ends (`left = 0`, `right = n - 1`). Move `left` right when the sum is too small, and `right` left when it is too large.",
    },
    bruteForce: {
      title: { uz: "Barcha juftliklarni tekshirish", ru: "Перебор всех пар", en: "Nested Pair Loop" },
      summary: { uz: "Har bir `i < j` uchun `nums[i] + nums[j] == target` ni solishtiramiz.", ru: "Проверяем каждую пару `i < j`.", en: "Check every pair `i < j`." },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Saralash tartibidan foydalanmaydi.", ru: "Не использует отсортированность списка.", en: "Ignores the sorted order." },
      code: `def sorted_two_sum(nums, target):
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            if nums[i] + nums[j] == target:
                return [i, j]
    return []`,
    },
    optimal: {
      title: { uz: "Qarama-qarshi ikki ko'rsatkich", ru: "Встречные два указателя", en: "Opposite-End Two Pointers" },
      summary: { uz: "Har qadamda kamida bitta nomzod qat'iy chiqarib tashlanadi.", ru: "Каждый шаг отбрасывает минимум один индекс.", en: "Each comparison safely eliminates one index in constant time." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Xesh-jadval ham shart emas.", ru: "Без дополнительной хеш-таблицы.", en: "No extra hash map needed." },
      code: `def sorted_two_sum(nums, target):
    left, right = 0, len(nums) - 1
    while left < right:
        s = nums[left] + nums[right]
        if s == target:
            return [left, right]
        if s < target:
            left += 1
        else:
            right -= 1
    return []`,
    },
    edgeCases: [
      { uz: "Bo'sh yoki bitta elementli ro'yxat `[]` qaytaradi.", ru: "Пустой список и один элемент возвращают `[]`.", en: "Empty or single-element lists return `[]`." },
      { uz: "Manfiy sonlar va bir xil qiymatli juftlik (`[3, 3], 6 -> [0, 1]`).", ru: "Отрицательные числа и дубликаты (`[3, 3], 6 -> [0, 1]`).", en: "Negative values and duplicate pairs (`[3, 3], 6 -> [0, 1]`)." },
    ],
    commonMistakes: [
      { uz: "`left <= right` yozish bitta elementni o'ziga qo'shib qo'yadi.", ru: "Условие `left <= right` позволяет использовать один элемент дважды.", en: "Using `left <= right` pairs an element with itself." },
      { uz: "Qaytishda indeks o'rniga qiymatni qaytarish.", ru: "Возвращать значения вместо индексов.", en: "Returning values instead of `[left, right]` indices." },
    ],
    relatedSlugs: ["two-sum-indices", "count-unique-triplets-zero"],
  },
  "deduplicate-sorted-length": {
    slug: "deduplicate-sorted-length",
    intuition: {
      uz: "Ro'yxat saralangan bo'lgani uchun barcha bir xil qiymatlar yonma-yon joylashgan. `write` oxirgi noyob qiymatni ko'rsatadi; `read` yangi qiymat ko'rganda `write` ni oshiramiz.",
      ru: "В отсортированном списке дубликаты стоят рядом. Указатель `write` отмечает последний уникальный элемент, увеличиваясь при встрече нового значения.",
      en: "Sorted duplicates are adjacent. Keep a `write` index at the last unique element and increment it whenever `read` encounters a new value.",
    },
    bruteForce: {
      title: { uz: "To'plam (`set`) uzunligi", ru: "Размер множества (`set`)", en: "Hash Set Length" },
      summary: { uz: "`len(set(nums))` natijasini qaytaramiz.", ru: "Возвращаем `len(set(nums))`.", en: "Return `len(set(nums))`." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Qisqa, ammo `O(n)` qo'shimcha xotira ishlatadi.", ru: "Требует `O(n)` дополнительной памяти.", en: "Uses `O(n)` extra memory." },
      code: `def unique_sorted_count(nums):
    return len(set(nums))`,
    },
    optimal: {
      title: { uz: "Sekin-tez ko'rsatkichlar (O(1) xotira)", ru: "Медленный и быстрый указатели (O(1))", en: "Slow/Fast Pointer Scan" },
      summary: { uz: "Qo'shimcha xotirasiz bir marta o'tib noyob sonlar sonini topamiz.", ru: "Подсчёт уникальных элементов за один проход без `set`.", en: "Count unique adjacent transitions in a single `O(1)` space pass." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Har bir elementga bir marta qaraladi.", ru: "Каждый элемент просматривается один раз.", en: "Visits every element once with constant space." },
      code: `def unique_sorted_count(nums):
    if not nums:
        return 0
    write = 0
    for read in range(1, len(nums)):
        if nums[read] != nums[read - 1]:
            write += 1
    return write + 1`,
    },
    edgeCases: [
      { uz: "Bo'sh ro'yxat `[]` -> `0`, bitta element `[7]` -> `1`.", ru: "Пустой список -> `0`, один элемент -> `1`.", en: "Empty returns `0`; single element returns `1`." },
      { uz: "Hammasi bir xil `[5, 5, 5, 5]` -> `1`.", ru: "Все одинаковые -> `1`.", en: "All equal elements return `1`." },
    ],
    commonMistakes: [
      { uz: "Bo'sh ro'yxatda `write + 1` qilib `1` qaytarib yuborish.", ru: "Забыть проверку пустого списка.", en: "Returning `write + 1` on an empty list." },
      { uz: "`read` bilan solishtirishda oxirgi noyob indeks `write` ni noto'g'ri saqlash.", ru: "Считать `nums[read] != nums[read - 1]` без +1 к начальному элементу.", en: "Forgetting to count index `0` as the first unique element." },
    ],
    relatedSlugs: ["move-zeros-end", "longest-upward-streak"],
  },
  "sorted-squares-array": {
    slug: "sorted-squares-array",
    intuition: {
      uz: "Manfiy sonlar kvadrati musbat bo'ladi, shuning uchun eng katta kvadrat har doim chap (`left`) yoki o'ng (`right`) uchida joylashadi. Natija ro'yxatini oxiridan boshiga qarab to'ldiramiz.",
      ru: "Квадраты отрицательных чисел положительны, поэтому наибольший квадрат всегда на одном из концов. Заполняем результат с конца к началу.",
      en: "The largest square always sits at either `left` or `right`. Compare both ends and fill the output array from back to front.",
    },
    bruteForce: {
      title: { uz: "Kvadratga oshirib saralash", ru: "Возведение в квадрат и сортировка", en: "Square Then Sort" },
      summary: { uz: "`sorted(x * x for x in nums)` qilamiz.", ru: "Вызываем `sorted(x * x for x in nums)`.", en: "Compute `sorted(x * x for x in nums)`." },
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Mavjud saralash tartibidan foydalanmaydi.", ru: "Не использует исходную сортировку.", en: "Ignores the pre-sorted input." },
      code: `def sorted_squares(nums):
    return sorted(x * x for x in nums)`,
    },
    optimal: {
      title: { uz: "Ikki uchdan birlashtirish (`O(n)`)", ru: "Слияние с двух концов (`O(n)`)", en: "Two-End Fill (`O(n)`)" },
      summary: { uz: "Kattaroq kvadratni `pos = n - 1` dan `0` gacha yozib boramiz.", ru: "Записываем больший квадрат с конца `pos = n - 1` до `0`.", en: "Write the larger square at `pos` moving from `n - 1` down to `0`." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Saralashsiz bitta chiziqli o'tish.", ru: "Линейное время без сортировки.", en: "Linear pass with no sorting." },
      code: `def sorted_squares(nums):
    n = len(nums)
    out = [0] * n
    left, right = 0, n - 1
    pos = n - 1
    while left <= right:
        ls = nums[left] * nums[left]
        rs = nums[right] * nums[right]
        if ls >= rs:
            out[pos] = ls
            left += 1
        else:
            out[pos] = rs
            right -= 1
        pos -= 1
    return out`,
    },
    edgeCases: [
      { uz: "Bo'sh ro'yxat `[]` -> `[]`; hammasi manfiy `[-5, -3, -1]` -> `[1, 9, 25]`.", ru: "Пустой список -> `[]`; только отрицательные -> `[1, 9, 25]`.", en: "Empty returns `[]`; all-negative input reverses order after squaring." },
      { uz: "Teng absolut qiymatlar (`[-2, -2, 2, 2]`).", ru: "Равные модули (`[-2, -2, 2, 2]`).", en: "Tied magnitudes (`[-2, -2, 2, 2]`)." },
    ],
    commonMistakes: [
      { uz: "`left < right` yozib o'rtadagi oxirgi elementni tashlab ketish.", ru: "Условие `left < right` пропускает последний элемент.", en: "Using `left < right` skips the middle element at `out[0]`." },
      { uz: "Natijani `out.insert(0, ...)` bilan boshiga qo'shish (`O(n²)`).", ru: "Вставка в начало через `insert(0, ...)` даёт `O(n²)`.", en: "Prepending via `insert(0, ...)` degrades to `O(n²)`." },
    ],
    relatedSlugs: ["merge-sorted-ledgers", "sorted-pair-target"],
  },
  "max-water-basin": {
    slug: "max-water-basin",
    intuition: {
      uz: "Maydonni cheklovchi omil — ikki ustundan pastrog'i. Kenglik kamayganda kattaroq maydon olish uchun faqat pastroq devorni ichkariga surish mantiqli.",
      ru: "Площадь ограничивается более низкой стенкой. При уменьшении ширины улучшить ответ можно, сдвинув только более низкий указатель.",
      en: "Area is bottlenecked by the shorter wall. As width shrinks, only moving the shorter wall inward can possibly increase the area.",
    },
    bruteForce: {
      title: { uz: "Barcha devor juftliklarini sinash", ru: "Перебор всех пар стенок", en: "Check Every Pair" },
      summary: { uz: "Barcha `i < j` uchun maydonni hisoblab maksimumini topamiz.", ru: "Вычисляем площадь для каждой пары `i < j`.", en: "Compute area for every pair `i < j`." },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Katta `heights` ro'yxatlarida sekin.", ru: "Медленно при больших `n`.", en: "Quadratic time on large elevation arrays." },
      code: `def max_water_area(heights):
    best = 0
    n = len(heights)
    for i in range(n):
        for j in range(i + 1, n):
            area = min(heights[i], heights[j]) * (j - i)
            if area > best:
                best = area
    return best`,
    },
    optimal: {
      title: { uz: "Ochko'z ikki ko'rsatkich (`O(n)`)", ru: "Жадные два указателя (`O(n)`)", en: "Greedy Two-Pointer Shrink" },
      summary: { uz: "Har qadamda pastroq ustunni ichkariga suramiz.", ru: "Каждый шаг сдвигаем более низкую границу внутрь.", en: "Advance whichever side is shorter after updating `best`." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Har bir indeks ko'pi bilan bir marta chiqariladi.", ru: "Один линейный проход и константная память.", en: "Single linear pass, constant space." },
      code: `def max_water_area(heights):
    left, right = 0, len(heights) - 1
    best = 0
    while left < right:
        h = heights[left] if heights[left] < heights[right] else heights[right]
        area = h * (right - left)
        if area > best:
            best = area
        if heights[left] < heights[right]:
            left += 1
        else:
            right -= 1
    return best`,
    },
    edgeCases: [
      { uz: "Uzunligi `0` yoki `1` bo'lsa `0`; barcha nollar -> `0`.", ru: "Меньше двух стенок или все нули -> `0`.", en: "Fewer than 2 walls or all zeros yield `0`." },
      { uz: "Teng balandliklar (`heights[left] == heights[right]`) — istalgan tomonni surish optimal yechimni yo'qotmaydi.", ru: "При равенстве высот можно безопасно сдвинуть любой указатель.", en: "On equal heights, advancing either side preserves optimality." },
    ],
    commonMistakes: [
      { uz: "Balandroq ustunni surib yuborish — eng kichik balandlik o'zgarmay kenglik kamayadi.", ru: "Сдвигать более высокую стенку вместо более низкой.", en: "Advancing the taller wall shrinks width while staying capped by the shorter wall." },
      { uz: "Kenglikni `right - left + 1` deb hisoblash (bu oraliqdagi nuqtalar soni, masofa emas).", ru: "Считать ширину как `right - left + 1` вместо `right - left`.", en: "Using `right - left + 1` instead of `right - left`." },
    ],
    relatedSlugs: ["rainwater-trapped-units", "sorted-pair-target"],
  },
  "partition-three-colors": {
    slug: "partition-three-colors",
    intuition: {
      uz: "Uch ko'rsatkich bilan ro'yxatni to'rt qismga ajratamiz: `[0..low-1]` hammasi `0`, `[low..mid-1]` hammasi `1`, `[mid..high]` noma'lum, `[high+1..n-1]` hammasi `2`.",
      ru: "Поддерживаем три указателя: слева от `low` — нули, `[low..mid-1]` — единицы, справа от `high` — двойки.",
      en: "Maintain the invariant: `< low` are `0`s, `[low, mid)` are `1`s, `[mid, high]` are unknown, and `> high` are `2`s.",
    },
    bruteForce: {
      title: { uz: "Sanoq orqali qayta yig'ish (2 o'tish)", ru: "Подсчёт количеств (2 прохода)", en: "Counting Pass Rebuild" },
      summary: { uz: "`0`, `1`, `2` lar sonini sanab yangi ro'yxat tuzamiz.", ru: "Считаем частоты 0, 1 и 2 и пересобираем список.", en: "Count occurrences of `0`, `1`, and `2`, then rebuild." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Ikkita o'tish oladi.", ru: "Требует двух проходов.", en: "Simple two-pass solution." },
      code: `def sort_three_zones(codes):
    c0 = codes.count(0)
    c1 = codes.count(1)
    c2 = len(codes) - c0 - c1
    return [0] * c0 + [1] * c1 + [2] * c2`,
    },
    optimal: {
      title: { uz: "Gollandiya bayrog'i (1 o'tish, O(1))", ru: "Голландский флаг (1 проход, O(1))", en: "Dutch National Flag (1 Pass)" },
      summary: { uz: "`0` ni `low` ga, `2` ni `high` ga almashtiramiz; `2` kelganda `mid` ni oshirmaymiz!", ru: "Меняем `0` с `low` и `2` с `high`; после обмена с `high` не сдвигаем `mid`.", en: "Swap `0` with `low` (advance both), `1` advances `mid`, and `2` swaps with `high` (re-check `mid`)." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Yagona o'tishda saralaydi.", ru: "Один проход без встроенной сортировки.", en: "True single-pass in-place partitioning." },
      code: `def sort_three_zones(codes):
    arr = list(codes)
    low = mid = 0
    high = len(arr) - 1
    while mid <= high:
        if arr[mid] == 0:
            arr[low], arr[mid] = arr[mid], arr[low]
            low += 1
            mid += 1
        elif arr[mid] == 1:
            mid += 1
        else:
            arr[mid], arr[high] = arr[high], arr[mid]
            high -= 1
    return arr`,
    },
    edgeCases: [
      { uz: "Bo'sh ro'yxat `[]`, bitta element `[1]` va faqat bitta qiymat (`[2, 2, 2]`).", ru: "Пустой список, один элемент и массив из одинаковых чисел.", en: "Empty, single-element, and homogeneous arrays." },
      { uz: "`mid <= high` sharti shart — `<` yozilsa `high` dagi element tekshirilmay qoladi.", ru: "Условие должно быть `mid <= high`, а не `<`.", en: "Must use `mid <= high` so the final unexamined item is checked." },
    ],
    commonMistakes: [
      { uz: "`arr[mid] == 2` da `mid += 1` qilib yuborish `high` dan kelgan `0` ni tekshirmay o'tib ketadi.", ru: "Увеличивать `mid` после обмена с `high`.", en: "Advancing `mid` after swapping with `high` skips inspecting the incoming element." },
      { uz: "`mid <= high` o'rniga `mid < high` ishlatish.", ru: "Использовать `mid < high` вместо `mid <= high`.", en: "Using `mid < high` leaves the last element unsorted." },
    ],
    relatedSlugs: ["move-zeros-end", "deduplicate-sorted-length"],
  },
  "count-unique-triplets-zero": {
    slug: "count-unique-triplets-zero",
    intuition: {
      uz: "Ro'yxatni saralab, birinchi element `nums[i]` ni qotiramiz; qolgan `[i + 1..n - 1]` da `-nums[i]` ga teng juftlikni ikki ko'rsatkich bilan topamiz va dublikatlarni o'tkazib yuboramiz.",
      ru: "Сортируем массив, фиксируем `nums[i]` и ищем пару с суммой `-nums[i]` двумя указателями, пропуская дубликаты.",
      en: "Sort `nums`, fix `nums[i]`, and run two pointers on `[i + 1, n - 1]` targeting `-nums[i]` while skipping duplicate values.",
    },
    bruteForce: {
      title: { uz: "Uchta sikl va to'plam (`O(n³)`)", ru: "Три цикла и множество (`O(n³)`)", en: "Triple Loop + Set" },
      summary: { uz: "Barcha `i < j < k` uchliklarni tekshirib `set` da saqlaymiz.", ru: "Перебираем все тройки и дедуплицируем через `set`.", en: "Enumerate every triplet and deduplicate via a `set`." },
      timeComplexity: "O(n³)",
      spaceComplexity: "O(k)",
      complexityNote: { uz: "Katta ro'yxatlarda (`n = 500`) juda sekin.", ru: "Слишком медленно при `n = 500`.", en: "Cubic time explodes around `n = 500`." },
      code: `def three_sum_zero_triplets(nums):
    arr = sorted(nums)
    n = len(arr)
    seen = set()
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                if arr[i] + arr[j] + arr[k] == 0:
                    seen.add((arr[i], arr[j], arr[k]))
    return [list(t) for t in sorted(seen)]`,
    },
    optimal: {
      title: { uz: "Saralash + ikki ko'rsatkich (`O(n²)`)", ru: "Сортировка + два указателя (`O(n²)`)", en: "Sort + Two Pointers (3Sum)" },
      summary: { uz: "`nums[i] > 0` da erta to'xtaymiz va barcha `i`, `left`, `right` dublikatlarini sakrab o'tamiz.", ru: "При `arr[i] > 0` завершаем цикл досрочно и пропускаем дубликаты для `i`, `left` и `right`.", en: "Break once `arr[i] > 0` and skip duplicate values at `i`, `left`, and `right`." },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Javob tabiiy ravishda leksikografik saralangan holda chiqadi.", ru: "Тройки формируются сразу в отсортированном порядке.", en: "Produces deduplicated, lexicographically sorted triplets directly." },
      code: `def three_sum_zero_triplets(nums):
    arr = sorted(nums)
    n = len(arr)
    out = []
    for i in range(n - 2):
        if arr[i] > 0:
            break
        if i > 0 and arr[i] == arr[i - 1]:
            continue
        left, right = i + 1, n - 1
        while left < right:
            s = arr[i] + arr[left] + arr[right]
            if s < 0:
                left += 1
            elif s > 0:
                right -= 1
            else:
                out.append([arr[i], arr[left], arr[right]])
                left += 1
                right -= 1
                while left < right and arr[left] == arr[left - 1]:
                    left += 1
                while left < right and arr[right] == arr[right + 1]:
                    right -= 1
    return out`,
    },
    edgeCases: [
      { uz: "Bo'sh ro'yxat, `n < 3` va `[0, 0, 0, 0]` -> `[[0, 0, 0]]`.", ru: "Пустой список, `n < 3` и `[0, 0, 0, 0]` -> `[[0, 0, 0]]`.", en: "Empty, `< 3` items, and all-zero duplicate lists (`[[0, 0, 0]]`)." },
      { uz: "Dublikatlarga boy massivlarda hech bir uchlik takrorlanmasligi kerak.", ru: "На массивах с множеством дубликатов не должно быть повторов троек.", en: "Heavy duplicates must never emit repeated triplets." },
    ],
    commonMistakes: [
      { uz: "`i`, `left` yoki `right` dagi dublikatlarni o'tkazib yuborishni unutish.", ru: "Пропустить удаление дубликатов для `i`, `left` или `right`.", en: "Forgetting to skip duplicate values at any of the three pointers." },
      { uz: "Topilgan uchlikdan keyin `left += 1; right -= 1` qilmay cheksiz siklga tushish.", ru: "Не сдвинуть оба указателя после найденной тройки.", en: "Forgetting to advance both `left` and `right` after recording a match." },
    ],
    relatedSlugs: ["sorted-pair-target", "closest-triplet-sum"],
  },
  "rainwater-trapped-units": {
    slug: "rainwater-trapped-units",
    intuition: {
      uz: "`i`-pozitsiyadagi suv balandligi `min(max_left, max_right) - heights[i]` ga teng. Qaysi uchdagi maksimum kichikroq bo'lsa, o'sha tarafning suv darajasi aniq ma'lum bo'ladi.",
      ru: "Уровень воды над `i` равен `min(max_left, max_right) - heights[i]`. Сторона с меньшим текущим максимумом определяет точную высоту воды.",
      en: "Water above `i` is `min(left_max, right_max) - heights[i]`. Whichever side has the smaller running max safely fixes the trapped water level at that pointer.",
    },
    bruteForce: {
      title: { uz: "Prefiks va suffiks maksimum massivlari", ru: "Массивы префиксных и суффиксных максимумов", en: "Prefix & Suffix Max Arrays" },
      summary: { uz: "Har bir indeks uchun chap va o'ng maksimumlarni oldindan hisoblaymiz.", ru: "Предвычисляем `left_max` и `right_max` для каждой позиции.", en: "Precompute `left_max` and `right_max` arrays in two passes." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Juda tushunarli, ammo `O(n)` xotira egallaydi.", ru: "Наглядно, но использует `O(n)` памяти.", en: "Very clear, using `O(n)` extra memory." },
      code: `def trap_rainwater(heights):
    n = len(heights)
    if n < 3:
        return 0
    lmax = [0] * n
    rmax = [0] * n
    lmax[0] = heights[0]
    for i in range(1, n):
        lmax[i] = max(lmax[i - 1], heights[i])
    rmax[n - 1] = heights[n - 1]
    for i in range(n - 2, -1, -1):
        rmax[i] = max(rmax[i + 1], heights[i])
    return sum(min(lmax[i], rmax[i]) - heights[i] for i in range(n))`,
    },
    optimal: {
      title: { uz: "Ikki ko'rsatkich (`O(n)`, `O(1)`)", ru: "Два указателя (`O(n)`, `O(1)`)", en: "Two-Pointer Constant Space" },
      summary: { uz: "`left_max <= right_max` bo'lganda chap ustundagi suv aniq `left_max - heights[left]` ga teng.", ru: "При `left_max <= right_max` вода слева точно равна `left_max - heights[left]`.", en: "When `left_max <= right_max`, trapped water at `left` is guaranteed to be `left_max - heights[left]`." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Qo'shimcha massivlarsiz bir marta o'tish.", ru: "Один проход без вспомогательных массивов.", en: "Single linear pass with constant space." },
      code: `def trap_rainwater(heights):
    if len(heights) < 3:
        return 0
    left, right = 0, len(heights) - 1
    lmax = rmax = 0
    water = 0
    while left < right:
        if heights[left] <= heights[right]:
            if heights[left] >= lmax:
                lmax = heights[left]
            else:
                water += lmax - heights[left]
            left += 1
        else:
            if heights[right] >= rmax:
                rmax = heights[right]
            else:
                water += rmax - heights[right]
            right -= 1
    return water`,
    },
    edgeCases: [
      { uz: "Monoton o'suvchi yoki kamayuvchi ustunlarda suv to'planmaydi (`0`).", ru: "На монотонных рельефах вода не задерживается (`0`).", en: "Strictly rising or falling profiles trap `0` water." },
      { uz: "Uzunligi `0`, `1` yoki `2` bo'lsa javob `0`.", ru: "Меньше 3 столбцов -> `0`.", en: "Fewer than 3 bars return `0`." },
    ],
    commonMistakes: [
      { uz: "`min(lmax, rmax)` o'rniga `max` ishlatib suv hajmini oshirib yuborish.", ru: "Использовать `max` вместо `min` двух границ.", en: "Confusing global max with the limiting side maximum." },
      { uz: "Balandlik `lmax` dan oshganda manfiy suv qo'shib qo'yish.", ru: "Добавить отрицательную воду, когда столбец выше `lmax`.", en: "Adding negative water when the current bar exceeds `lmax`." },
    ],
    relatedSlugs: ["max-water-basin", "sorted-pair-target"],
  },
  "closest-triplet-sum": {
    slug: "closest-triplet-sum",
    intuition: {
      uz: "3Sum kabi ro'yxatni saralab `i` ni qotiramiz va ikki ko'rsatkich yordamida `target` ga eng yaqin yig'indini kuzatib boramiz (teng masofada kichikrog'ini saqlaymiz).",
      ru: "Как в 3Sum: сортируем массив, фиксируем `i` и двумя указателями минимизируем `abs(sum - target)` (при равенстве берём меньшую сумму).",
      en: "Sort `nums`, fix `i`, and sweep two pointers to minimize `abs(sum - target)`. On a tie, keep the smaller sum.",
    },
    bruteForce: {
      title: { uz: "Barcha uchliklarni sinash", ru: "Перебор всех троек", en: "All Triplets Scan" },
      summary: { uz: "Har bir `i < j < k` uchun `abs(s - target)` ni solishtiramiz.", ru: "Проверяем каждую тройку `i < j < k`.", en: "Test every triplet `i < j < k`." },
      timeComplexity: "O(n³)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "`n = 500` da juda sekin.", ru: "Слишком медленно на `n = 500`.", en: "Cubic time is slow near `n = 500`." },
      code: `def three_sum_closest_val(nums, target):
    best = nums[0] + nums[1] + nums[2]
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                s = nums[i] + nums[j] + nums[k]
                if (abs(s - target), s) < (abs(best - target), best):
                    best = s
    return best`,
    },
    optimal: {
      title: { uz: "Saralash + ikki ko'rsatkich (`O(n²)`)", ru: "Сортировка + два указателя (`O(n²)`)", en: "Sort + Two Pointers" },
      summary: { uz: "Yig'indi `target` ga teng chiqsa darhol qaytamiz; aks holda masofa/qiymat kortejini taqqoslaymiz.", ru: "При точном совпадении сразу возвращаем `target`; иначе сравниваем `(abs(s - target), s)`.", en: "Return immediately on exact match; otherwise compare `(abs(s - target), s)` tuples." },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Kortej taqqoslash teng masofada kichikroq yig'indini avtomatik tanlaydi.", ru: "Кортеж автоматически выбирает меньшую сумму при равном расстоянии.", en: "Tuple comparison cleanly enforces the smaller-sum tie-breaker." },
      code: `def three_sum_closest_val(nums, target):
    arr = sorted(nums)
    n = len(arr)
    best = arr[0] + arr[1] + arr[2]
    for i in range(n - 2):
        left, right = i + 1, n - 1
        while left < right:
            s = arr[i] + arr[left] + arr[right]
            if s == target:
                return target
            if (abs(s - target), s) < (abs(best - target), best):
                best = s
            if s < target:
                left += 1
            else:
                right -= 1
    return best`,
    },
    edgeCases: [
      { uz: "Teng masofali ikki javob (`target = 2`, yig'indilar `1` va `3` -> `1`).", ru: "Равная близость (`1` и `3` к `2` -> `1`).", en: "Tie-break chooses the smaller sum (`1` vs `3` for target `2` -> `1`)." },
      { uz: "Manfiy nishonlar va barcha elementlar bir xil bo'lgan ro'yxatlar.", ru: "Отрицательный `target` и одинаковые элементы.", en: "Negative targets and duplicate elements." },
    ],
    commonMistakes: [
      { uz: "`best = 0` deb boshlash manfiy yoki katta nishonlarda xato javob beradi.", ru: "Инициализировать `best = 0` вместо суммы первых трёх элементов.", en: "Initializing `best = 0` instead of `arr[0] + arr[1] + arr[2]`." },
      { uz: "Teng masofa qoidasini unutish.", ru: "Не учитывать правило выбора меньшей суммы при равенстве расстояния.", en: "Forgetting the smaller-sum tie-break condition." },
    ],
    relatedSlugs: ["count-unique-triplets-zero", "sorted-pair-target"],
  },
};
