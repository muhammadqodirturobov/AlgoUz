import type { ProblemStudyGuide } from "./types";

export const ARRAYS_STUDY_GUIDES: Record<string, ProblemStudyGuide> = {
  "equilibrium-district-index": {
    slug: "equilibrium-district-index",
    intuition: {
      uz: "Har safar chap va o'ng qism yig'indisini qayta hisoblash o'rniga umumiy yig'indi `total` ni bir marta topamiz. Indeks `i` da chap yig'indi `left` bo'lsa, o'ng yig'indi har doim `total - left - loads[i]` ga teng bo'ladi.",
      ru: "Вместо повторного суммирования левой и правой частей вычислим общую сумму `total` один раз. Если сумма слева от `i` равна `left`, то справа всегда `total - left - loads[i]`.",
      en: "Instead of recomputing left and right sums at every index, compute `total` once. For index `i` with running prefix `left`, the right sum is always `total - left - loads[i]`.",
    },
    bruteForce: {
      title: {
        uz: "Har bir indeks uchun ikkala tomonni yig'ish",
        ru: "Прямое суммирование обеих сторон",
        en: "Recompute Left & Right Sums",
      },
      summary: {
        uz: "Har bir `i` uchun `sum(loads[:i])` va `sum(loads[i+1:])` qiymatlarini alohida hisoblab solishtiramiz.",
        ru: "Для каждого индекса `i` отдельно считаем `sum(loads[:i])` и `sum(loads[i+1:])` и сравниваем их.",
        en: "At every index `i`, compute `sum(loads[:i])` and `sum(loads[i+1:])` directly and compare them.",
      },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "Katta ro'yxatda (`n = 10^4`) har qadamda kesma yaratish va yig'ish sekin ishlaydi.",
        ru: "На больших списках (`n = 10^4`) срезы и повторное суммирование выполняются медленно.",
        en: "Slicing and summing inside the loop takes quadratic time on larger inputs.",
      },
      code: `def find_equilibrium_index(loads):
    for i in range(len(loads)):
        if sum(loads[:i]) == sum(loads[i + 1:]):
            return i
    return -1`,
    },
    optimal: {
      title: {
        uz: "Umumiy yig'indi va yuguruvchi prefiks",
        ru: "Общая сумма и скользящий префикс",
        en: "Total Sum + Running Prefix",
      },
      summary: {
        uz: "`total = sum(loads)` ni bir marta hisoblab, chapdan o'ngga yurishda `left == total - left - x` shartini tekshiramiz.",
        ru: "Вычислив `total = sum(loads)`, идём слева направо и проверяем условие `left == total - left - x`.",
        en: "Compute `total = sum(loads)` once, then scan left-to-right checking `left == total - left - x`.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "Atigi ikkita chiziqli o'tish va doimiy xotira sarflanadi.",
        ru: "Всего два линейных прохода и константная память.",
        en: "Just two linear passes and constant extra memory.",
      },
      code: `def find_equilibrium_index(loads):
    total = sum(loads)
    left = 0
    for i, x in enumerate(loads):
        if left == total - left - x:
            return i
        left += x
    return -1`,
    },
    edgeCases: [
      {
        uz: "Bo'sh ro'yxat `[]` uchun `-1`, bitta element `[9]` uchun `0` qaytishi kerak.",
        ru: "Для пустого списка `[]` возвращается `-1`, для одного элемента `[9]` — `0`.",
        en: "Empty list `[]` returns `-1`; a single element `[9]` returns `0`.",
      },
      {
        uz: "Manfiy sonlar sababli bir nechta muvozanat nuqtasi bo'lishi mumkin — eng kichik indeksni qaytaring.",
        ru: "Из-за отрицательных чисел точек может быть несколько — возвращайте наименьший индекс.",
        en: "With negative numbers multiple equilibrium indices can exist; return the leftmost one.",
      },
    ],
    commonMistakes: [
      {
        uz: "`left += x` amalini tekshiruvdan oldin bajarib yuborish joriy elementni chap yig'indiga qo'shib qo'yadi.",
        ru: "Обновление `left += x` до проверки ошибочно включает текущий элемент в левую сумму.",
        en: "Updating `left += x` before the equality check mistakenly includes the pivot element itself.",
      },
      {
        uz: "Manfiy sonlar borligi sababli ikki ko'rsatkich usuli bu masalada ishlamaydi.",
        ru: "Метод двух указателей не работает здесь из-за наличия отрицательных значений.",
        en: "Assuming sums are monotonic and trying two pointers fails when negative values are present.",
      },
    ],
    relatedSlugs: ["sum-of-positives", "subarray-sum-equals-k"],
  },
  "daily-temp-peaks": {
    slug: "daily-temp-peaks",
    intuition: {
      uz: "Faqat `1` dan `n - 2` gacha bo'lgan ichki indekslar ikkita qo'shniga ega. Har birini `temps[i - 1]` va `temps[i + 1]` bilan qat'iy `>` sharti asosida solishtiramiz.",
      ru: "Только внутренние индексы от `1` до `n - 2` имеют двух соседей. Сравниваем каждый с `temps[i - 1]` и `temps[i + 1]` строгим неравенством `>`.",
      en: "Only interior indices `1..n-2` have two neighbors. Compare each with both adjacent values using strict inequality `>`.",
    },
    bruteForce: {
      title: {
        uz: "Qo'shnilar ro'yxati bilan tekshirish",
        ru: "Проверка через срез соседей",
        en: "Compare Adjacent Slice",
      },
      summary: {
        uz: "Har bir ichki nuqta uchun qo'shnilarining `max` qiymatidan qat'iy katta ekanini tekshiramiz.",
        ru: "Для каждой внутренней позиции проверяем, что элемент строго больше максимума двух соседей.",
        en: "Check if each interior reading strictly exceeds the maximum of its two adjacent readings.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "Ikki elementni solishtirish doimiy vaqt oladi.",
        ru: "Сравнение двух соседей выполняется за константное время.",
        en: "Comparing the two immediate neighbors takes constant time per index.",
      },
      code: `def count_strict_peaks(temps):
    count = 0
    for i in range(1, len(temps) - 1):
        if temps[i] > max(temps[i - 1], temps[i + 1]):
            count += 1
    return count`,
    },
    optimal: {
      title: {
        uz: "To'g'ridan-to'g'ri bir martalik tekshiruv",
        ru: "Прямой однопроходный подсчёт",
        en: "Direct Single-Pass Comparison",
      },
      summary: {
        uz: "`range(1, len(temps) - 1)` oralig'ida `temps[i] > temps[i - 1]` va `temps[i] > temps[i + 1]` shartini tekshiramiz.",
        ru: "На интервале `range(1, len(temps) - 1)` напрямую проверяем оба строгих неравенства.",
        en: "Loop over `range(1, len(temps) - 1)` and directly check both strict neighbor comparisons.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "`len(temps) < 3` bo'lganda `range(1, ...)` bo'sh bo'lib, avtomatik `0` qaytaradi.",
        ru: "При `len(temps) < 3` диапазон пуст, поэтому функция корректно возвращает `0`.",
        en: "When `len(temps) < 3`, the range is empty and returns `0` cleanly.",
      },
      code: `def count_strict_peaks(temps):
    peaks = 0
    for i in range(1, len(temps) - 1):
        if temps[i] > temps[i - 1] and temps[i] > temps[i + 1]:
            peaks += 1
    return peaks`,
    },
    edgeCases: [
      {
        uz: "Uzunligi `0`, `1` yoki `2` bo'lgan ro'yxatlarda cho'qqi bo'lmaydi (`0`).",
        ru: "В списках длины `0`, `1` или `2` пиков быть не может (`0`).",
        en: "Lists shorter than 3 elements cannot contain an interior peak.",
      },
      {
        uz: "Yassi tepaliklar (`[10, 20, 20, 10]`) qat'iy katta emas, shuning uchun natija `0`.",
        ru: "Плато (`[10, 20, 20, 10]`) не образует строгий пик, ответ — `0`.",
        en: "Plateaus like `[10, 20, 20, 10]` fail the strict inequality and yield `0`.",
      },
    ],
    commonMistakes: [
      {
        uz: "`>` o'rniga `>=` ishlatish teng qo'shnilarni ham cho'qqi deb sanab yuboradi.",
        ru: "Использование `>=` вместо `>` ошибочно засчитывает плато как пики.",
        en: "Using `>=` instead of `>` mistakenly counts flat plateaus as peaks.",
      },
      {
        uz: "Chetki indekslar (`0` va `n - 1`) bilan sikl boshlab `IndexError` yoki noto'g'ri manfiy indeksga murojaat qilish.",
        ru: "Запуск цикла с `0` или до `n - 1` вызывает `IndexError` или сравнение с `temps[-1]`.",
        en: "Starting at index `0` in Python silently compares `temps[0]` against `temps[-1]` instead of raising an error.",
      },
    ],
    relatedSlugs: ["longest-upward-streak", "sum-of-positives"],
  },
  "rotate-shelf-codes": {
    slug: "rotate-shelf-codes",
    intuition: {
      uz: "Ro'yxatni `n` marta aylantirish uni o'z holiga qaytaradi, shuning uchun haqiqiy siljish `k = k % n`. O'ngga `k` qadam aylantirish oxirgi `k` ta elementni boshiga ko'chirish demakdir.",
      ru: "Поворот на `n` шагов возвращает список в исходное состояние, поэтому нужен только сдвиг `k = k % n`. Сдвиг вправо переносит последние `k` элементов в начало.",
      en: "Rotating by `n` returns the list to its original order, so only `k = k % n` matters. Right-rotation moves the last `k` elements to the front.",
    },
    bruteForce: {
      title: {
        uz: "Bitta-bittalab o'ngga siljitish",
        ru: "Пошаговый сдвиг по одному элементу",
        en: "Rotate One Step at a Time",
      },
      summary: {
        uz: "`k % n` marta oxirgi elementni `pop()` qilib boshiga `insert(0, ...)` qilamiz.",
        ru: "`k % n` раз извлекаем последний элемент и вставляем его в начало списка.",
        en: "Repeat `k % n` times: pop the last item and insert it at index `0`.",
      },
      timeComplexity: "O(n · k)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "Har bir `insert(0, ...)` barcha elementlarni suradi, shuning uchun kvadratik vaqt oladi.",
        ru: "Каждый `insert(0, ...)` сдвигает весь список, что даёт квадратичное время.",
        en: "Each `insert(0, ...)` shifts all elements, leading to quadratic runtime when `k` is near `n/2`.",
      },
      code: `def rotate_right(codes, k):
    arr = list(codes)
    if not arr:
        return arr
    for _ in range(k % len(arr)):
        arr.insert(0, arr.pop())
    return arr`,
    },
    optimal: {
      title: {
        uz: "Bo'laklarga ajratish yoki uch marta teskari aylantirish",
        ru: "Срез с модулем или три разворота",
        en: "Modulo Slice / Triple Reversal",
      },
      summary: {
        uz: "`k %= n` ni hisoblab, `codes[-k:] + codes[:-k]` orqali bir qadamda yangi ro'yxat qaytaramiz.",
        ru: "Вычисляем `k %= n` и за один линейный проход объединяем `codes[-k:] + codes[:-k]`.",
        en: "Compute `k %= n` and return `codes[-k:] + codes[:-k]` (or use 3 in-place reversals for `O(1)` extra space).",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: {
        uz: "Xuddi shu g'oyani uchta teskari aylantirish bilan `O(1)` qo'shimcha xotirada ham bajarish mumkin.",
        ru: "С помощью трёх разворотов на месте ту же задачу можно решить за `O(1)` дополнительной памяти.",
        en: "Three in-place reversals achieve the same `O(n)` time with `O(1)` extra space.",
      },
      code: `def rotate_right(codes, k):
    n = len(codes)
    if n == 0:
        return []
    shift = k % n
    if shift == 0:
        return list(codes)
    return codes[-shift:] + codes[:-shift]`,
    },
    edgeCases: [
      {
        uz: "Bo'sh ro'yxatda `k % len(codes)` nolga bo'lish xatosi (`ZeroDivisionError`) beradi — avval tekshiring.",
        ru: "Для пустого списка `k % len(codes)` вызывает `ZeroDivisionError` — сначала проверьте длину.",
        en: "An empty list triggers `ZeroDivisionError` on `k % len(codes)` if not guarded.",
      },
      {
        uz: "`shift == 0` bo'lganda Python'da `codes[-0:]` butun ro'yxatni beradi, `codes[:-0]` esa bo'sh bo'ladi — lekin alohida tekshirish xatoning oldini oladi.",
        ru: "При `shift == 0` выражение `codes[-0:] + codes[:-0]` сработает в Python, но явная проверка чище и понятнее.",
        en: "Guard `shift == 0` explicitly so `codes[:-0]` never creates surprising slice behavior.",
      },
    ],
    commonMistakes: [
      {
        uz: "`k` ni `n` ga qoldiqsiz olmasdan `codes[-k:]` yozish `k > n` holatda noto'g'ri ishlaydi.",
        ru: "Использование `codes[-k:]` без взятия остатка `k % n` ломается, когда `k > n`.",
        en: "Forgetting `k % n` breaks when `k` exceeds the list length.",
      },
      {
        uz: "O'ngga aylantirish o'rniga chapga aylantirib qo'yish (`codes[shift:] + codes[:shift]`).",
        ru: "Сдвиг влево вместо вправо (`codes[shift:] + codes[:shift]`).",
        en: "Rotating left (`codes[shift:] + codes[:shift]`) instead of right.",
      },
    ],
    relatedSlugs: ["move-zeros-end", "reverse-words-order"],
  },
  "missing-parcel-id": {
    slug: "missing-parcel-id",
    intuition: {
      uz: "`0` dan `n` gacha barcha sonlar yig'indisi Gauss formulasi bo'yicha `n * (n + 1) // 2` ga teng. Undan berilgan ro'yxat yig'indisini ayirsak, yetishmayotgan son qoladi.",
      ru: "Сумма всех чисел от `0` до `n` по формуле Гаусса равна `n * (n + 1) // 2`. Вычитая сумму данного списка, сразу получаем пропущенное число.",
      en: "The expected sum of `0..n` is `n * (n + 1) // 2`. Subtracting `sum(ids)` leaves the single missing parcel ID.",
    },
    bruteForce: {
      title: {
        uz: "To'plam (set) yordamida qidirish",
        ru: "Поиск через множество (set)",
        en: "Hash Set Membership Check",
      },
      summary: {
        uz: "Barcha ID larni `set` ga joylab, `0..n` oralig'ida qaysi biri yo'qligini tekshiramiz.",
        ru: "Помещаем все ID в множество и проверяем, какое число из `0..n` отсутствует.",
        en: "Store all IDs in a `set`, then return the first number in `0..n` not in the set.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: {
        uz: "Vaqt optimal, ammo `O(n)` qo'shimcha xotira ishlatadi.",
        ru: "Оптимально по времени, но требует `O(n)` дополнительной памяти.",
        en: "Linear time, but uses `O(n)` extra memory for the hash set.",
      },
      code: `def find_missing_parcel(ids):
    seen = set(ids)
    for num in range(len(ids) + 1):
        if num not in seen:
            return num`,
    },
    optimal: {
      title: {
        uz: "Gauss formulasi (O(1) xotira)",
        ru: "Формула Гаусса (O(1) памяти)",
        en: "Gauss Sum Formula",
      },
      summary: {
        uz: "Kutilgan yig'indidan haqiqiy yig'indini ayiramiz (Python'da butun sonlar toshib ketmaydi).",
        ru: "Вычитаем фактическую сумму из ожидаемой (в Python целые числа имеют произвольную точность).",
        en: "Subtract `sum(ids)` from `n * (n + 1) // 2` (or XOR all indices and values in fixed-width languages).",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "Bir marta o'tish va qo'shimcha xotirasiz ishlaydi.",
        ru: "Один проход и константная память.",
        en: "Single linear pass and constant extra space.",
      },
      code: `def find_missing_parcel(ids):
    n = len(ids)
    expected = n * (n + 1) // 2
    return expected - sum(ids)`,
    },
    edgeCases: [
      {
        uz: "`0` yo'qolgan holat (`[1, 2, 3]` -> `0`) va `n` yo'qolgan holat (`[0, 1, 2]` -> `3`) ni tekshiring.",
        ru: "Проверьте случаи, когда отсутствует `0` (`[1, 2, 3]` -> `0`) или `n` (`[0, 1, 2]` -> `3`).",
        en: "Verify both endpoints: missing `0` (`[1, 2, 3]` -> `0`) and missing `n` (`[0, 1, 2]` -> `3`).",
      },
      {
        uz: "Bitta elementli `[0]` uchun `1`, `[1]` uchun `0` qaytishi kerak.",
        ru: "Для `[0]` ответ `1`, для `[1]` ответ `0`.",
        en: "Single-element cases `[0]` -> `1` and `[1]` -> `0`.",
      },
    ],
    commonMistakes: [
      {
        uz: "`n = max(ids)` deb olish `n` ning o'zi yo'qolgan holatda xato natija beradi; har doim `n = len(ids)` bo'lishi kerak.",
        ru: "Использование `max(ids)` вместо `len(ids)` ломается, когда пропущен именно максимум `n`.",
        en: "Using `max(ids)` instead of `len(ids)` fails whenever `n` itself is the missing ID.",
      },
      {
        uz: "Bo'lishda `/` ishlatish float qaytaradi — butun son uchun `//` ishlating.",
        ru: "Деление `/` возвращает `float`; для целого результата используйте `//`.",
        en: "Using `/` returns a `float` (which fails strict type equality with `int`); use `//`.",
      },
    ],
    relatedSlugs: ["first-missing-ticket", "sum-of-positives"],
  },
  "longest-upward-streak": {
    slug: "longest-upward-streak",
    intuition: {
      uz: "Har bir element oldingisidan katta bo'lsa joriy seriyani `1` ga oshiramiz, aks holda yangi seriyani `1` dan boshlaymiz. Har qadamda eng katta uzunlikni yangilab boramiz.",
      ru: "Если текущий элемент больше предыдущего, увеличиваем текущую серию на `1`, иначе сбрасываем её в `1` и обновляем максимум.",
      en: "Extend the current streak by `1` whenever `temps[i] > temps[i - 1]`; otherwise reset it to `1`. Track the maximum seen.",
    },
    bruteForce: {
      title: {
        uz: "Har bir boshlang'ich nuqtadan tekshirish",
        ru: "Перебор начала каждой серии",
        en: "Expand From Every Start Index",
      },
      summary: {
        uz: "Har bir indeksdan boshlab qat'iy o'suvchi bo'lak qancha davom etishini sanaymiz.",
        ru: "От каждой позиции считаем, как далеко продолжается строго возрастающий отрезок.",
        en: "Start from each index and walk forward while values strictly increase.",
      },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "Uzun o'suvchi massivda bir xil elementlar ko'p marta qayta ko'riladi.",
        ru: "На длинном возрастающем массиве элементы многократно просматриваются заново.",
        en: "Rescans the same increasing elements repeatedly on sorted inputs.",
      },
      code: `def longest_upward_streak(temps):
    best = 0
    n = len(temps)
    for start in range(n):
        end = start
        while end + 1 < n and temps[end + 1] > temps[end]:
            end += 1
        best = max(best, end - start + 1)
    return best`,
    },
    optimal: {
      title: {
        uz: "Bir marta o'tish (Running Streak)",
        ru: "Один линейный проход",
        en: "Single-Pass Streak Counter",
      },
      summary: {
        uz: "Qayta tekshirishning hojati yo'q, chunki o'suvchi zanjir uzilgan joydan oldingi nuqtadan uzunroq zanjir boshlanmaydi.",
        ru: "Повторно сканировать не нужно: внутри уже проверенного отрезка более длинная серия не начнётся.",
        en: "No rescanning is needed because starting inside an already-scanned run can only yield a shorter run.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "Har bir elementga aniq bir marta murojaat qilinadi.",
        ru: "Каждый элемент просматривается ровно один раз.",
        en: "Visits each element exactly once with two integer variables.",
      },
      code: `def longest_upward_streak(temps):
    if not temps:
        return 0
    cur = best = 1
    for i in range(1, len(temps)):
        if temps[i] > temps[i - 1]:
            cur += 1
            if cur > best:
                best = cur
        else:
            cur = 1
    return best`,
    },
    edgeCases: [
      {
        uz: "Bo'sh ro'yxat `[]` uchun `0`, bitta element `[42]` uchun `1` qaytaring.",
        ru: "Пустой список `[]` даёт `0`, один элемент `[42]` — `1`.",
        en: "Empty list `[]` returns `0`; single element `[42]` returns `1`.",
      },
      {
        uz: "Teng qo'shni elementlar (`[5, 5, 5]`) qat'iy o'sishni buzadi, shuning uchun javob `1`.",
        ru: "Равные соседи (`[5, 5, 5]`) нарушают строгий рост, поэтому ответ `1`.",
        en: "Equal adjacent elements (`[5, 5, 5]`) break strict increase, returning `1`.",
      },
    ],
    commonMistakes: [
      {
        uz: "Ro'yxat oxirida tugaydigan eng uzun seriyani `max(best, cur)` bilan yangilashni unutish.",
        ru: "Забыть обновить `best` для серии, которая заканчивается в самом конце списка.",
        en: "Only updating `best` inside the `else` branch misses a winning streak at the end of the array.",
      },
      {
        uz: "`cur` ni `0` ga tushirish (`1` o'rniga) keyingi seriya uzunligini `1` taga kamaytirib qo'yadi.",
        ru: "Сброс `cur = 0` вместо `cur = 1` занижает длину следующей серии на единицу.",
        en: "Resetting `cur = 0` instead of `cur = 1` undercounts every subsequent streak by 1.",
      },
    ],
    relatedSlugs: ["daily-temp-peaks", "max-subarray-kadane"],
  },
  "product-except-station": {
    slug: "product-except-station",
    intuition: {
      uz: "`i`-pozitsiyadan tashqari barcha elementlar ko'paytmasi `chap ko'paytma * o'ng ko'paytma` ga teng. Ikkita yo'nalishda yurib, bo'lish amalidan butunlay qutulamiz va nollar bilan muammosiz ishlaymiz.",
      ru: "Произведение всех элементов кроме `i` равно `произведению слева * произведению справа`. Два прохода полностью исключают деление и безопасно обрабатывают нули.",
      en: "The product excluding index `i` equals `prefix_product[i] * suffix_product[i]`. Two passes avoid division entirely and handle zeros effortlessly.",
    },
    bruteForce: {
      title: {
        uz: "Har bir indeks uchun qolganlarini ko'paytirish",
        ru: "Прямое перемножение для каждого индекса",
        en: "Multiply All Other Elements",
      },
      summary: {
        uz: "Har bir `i` uchun `j != i` bo'lgan barcha elementlarni qayta ko'paytiramiz.",
        ru: "Для каждого `i` перемножаем все элементы с `j != i`.",
        en: "For each index `i`, loop over all `j != i` and multiply them together.",
      },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(n)",
      complexityNote: {
        uz: "`n = 1000..2000` bo'lganda millionlab ko'paytirish bajariladi.",
        ru: "При `n = 1000..2000` выполняется около миллиона умножений.",
        en: "Performs quadratic multiplications on larger arrays.",
      },
      code: `def product_except_self(factors):
    n = len(factors)
    out = [1] * n
    for i in range(n):
        prod = 1
        for j in range(n):
            if i != j:
                prod *= factors[j]
        out[i] = prod
    return out`,
    },
    optimal: {
      title: {
        uz: "Prefiks va suffiks ko'paytmalar",
        ru: "Префиксные и суффиксные произведения",
        en: "Prefix & Suffix Products",
      },
      summary: {
        uz: "Birinchi o'tishda `out[i]` ga chap ko'paytmani yozamiz, ikkinchi (teskari) o'tishda o'ng ko'paytmaga ko'paytiramiz.",
        ru: "На первом проходе записываем в `out[i]` левое произведение, на обратном — домножаем на правое.",
        en: "Fill `out[i]` with left-side products on pass 1, then multiply by the running right-side product on pass 2.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "Natija ro'yxatidan tashqari faqat ikkita skalyar o'zgaruvchi ishlatiladi.",
        ru: "Помимо результирующего списка используются лишь две переменные.",
        en: "Uses only constant extra variables beyond the output list.",
      },
      code: `def product_except_self(factors):
    n = len(factors)
    out = [1] * n
    left = 1
    for i in range(n):
        out[i] = left
        left *= factors[i]
    right = 1
    for i in range(n - 1, -1, -1):
        out[i] *= right
        right *= factors[i]
    return out`,
    },
    edgeCases: [
      {
        uz: "Bitta `0` bo'lsa faqat shu indeksda noldan farqli natija chiqadi; ikkita `0` bo'lsa hamma qiymat `0`.",
        ru: "Один `0` даёт ненулевое значение только на своей позиции; два и более `0` дают все нули.",
        en: "One zero leaves only that index non-zero; two or more zeros make every output `0`.",
      },
      {
        uz: "Juft/toq sondagi manfiy qiymatlar ishorasiga e'tibor bering.",
        ru: "Следите за знаком при чётном и нечётном числе отрицательных элементов.",
        en: "Verify signs with even and odd counts of negative numbers.",
      },
    ],
    commonMistakes: [
      {
        uz: "Umumiy ko'paytmani `factors[i]` ga bo'lish shartni buzadi va `0` bor joyda xatoga olib keladi.",
        ru: "Деление общего произведения на `factors[i]` нарушает условие и падает на нуле.",
        en: "Dividing the total product by `factors[i]` violates the constraint and crashes on zero.",
      },
      {
        uz: "`out[i]` ni to'ldirishdan oldin `left *= factors[i]` bajarish joriy elementni ham qo'shib yuboradi.",
        ru: "Умножение `left *= factors[i]` до записи в `out[i]` ошибочно включает сам элемент.",
        en: "Multiplying `left` before assigning `out[i]` includes `factors[i]` in its own output.",
      },
    ],
    relatedSlugs: ["equilibrium-district-index", "subarray-sum-equals-k"],
  },
  "spiral-matrix-scan": {
    slug: "spiral-matrix-scan",
    intuition: {
      uz: "To'rtta chegara (`top`, `bottom`, `left`, `right`) ni ushlab turamiz. Har bir qatlamni yuqori -> o'ng -> pastki -> chap tartibda o'qib, tegishli chegarani ichkariga qisqartiramiz.",
      ru: "Поддерживаем четыре границы: `top`, `bottom`, `left`, `right`. Читаем слой по порядку верх -> право -> низ -> лево и сдвигаем пройденную границу внутрь.",
      en: "Track four boundaries (`top`, `bottom`, `left`, `right`). Peel each outer ring clockwise (top, right, bottom, left) and shrink boundaries inward.",
    },
    bruteForce: {
      title: {
        uz: "Yo'nalish vektori va visited matritsa",
        ru: "Обход по вектору направления и visited",
        en: "Direction Vectors + Visited Grid",
      },
      summary: {
        uz: "Har qadamda oldinga yuramiz; chegaraga yoki ko'rilgan katakka urilsak `90°` o'ngga burilamiz.",
        ru: "Двигаемся вперёд и поворачиваем на `90°` вправо при выходе за границу или встрече посещённой клетки.",
        en: "Walk forward with direction deltas and turn right whenever the next cell is out of bounds or already visited.",
      },
      timeComplexity: "O(R · C)",
      spaceComplexity: "O(R · C)",
      complexityNote: {
        uz: "Qulay yondashuv, ammo qo'shimcha `visited` matritsasini talab qiladi.",
        ru: "Наглядно, но требует дополнительную таблицу `visited`.",
        en: "Simple to reason about, though it allocates an `R x C` visited matrix.",
      },
      code: `def spiral_scan(grid):
    if not grid or not grid[0]:
        return []
    rows, cols = len(grid), len(grid[0])
    seen = [[False] * cols for _ in range(rows)]
    dirs = [(0, 1), (1, 0), (0, -1), (-1, 0)]
    r = c = d = 0
    out = []
    for _ in range(rows * cols):
        out.append(grid[r][c])
        seen[r][c] = True
        nr, nc = r + dirs[d][0], c + dirs[d][1]
        if not (0 <= nr < rows and 0 <= nc < cols and not seen[nr][nc]):
            d = (d + 1) % 4
            nr, nc = r + dirs[d][0], c + dirs[d][1]
        r, c = nr, nc
    return out`,
    },
    optimal: {
      title: {
        uz: "To'rtta chegara qatlamini siqish",
        ru: "Сжатие четырёх границ",
        en: "Four-Boundary Layer Walk",
      },
      summary: {
        uz: "`visited` jadvalisiz faqat `top <= bottom` va `left <= right` shartlari bilan har bir qatlamni o'qiymiz.",
        ru: "Без матрицы `visited` проходим слой за слоем, контролируя `top <= bottom` и `left <= right`.",
        en: "Eliminate the visited matrix by shrinking `top`, `bottom`, `left`, and `right`, guarding the bottom and left sweeps.",
      },
      timeComplexity: "O(R · C)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "Har bir katak aniq bir marta natijaga qo'shiladi.",
        ru: "Каждая клетка добавляется в ответ ровно один раз.",
        en: "Visits every cell exactly once with constant extra space.",
      },
      code: `def spiral_scan(grid):
    if not grid or not grid[0]:
        return []
    top, bottom = 0, len(grid) - 1
    left, right = 0, len(grid[0]) - 1
    out = []
    while top <= bottom and left <= right:
        for c in range(left, right + 1):
            out.append(grid[top][c])
        top += 1
        for r in range(top, bottom + 1):
            out.append(grid[r][right])
        right -= 1
        if top <= bottom:
            for c in range(right, left - 1, -1):
                out.append(grid[bottom][c])
            bottom -= 1
        if left <= right:
            for r in range(bottom, top - 1, -1):
                out.append(grid[r][left])
            left += 1
    return out`,
    },
    edgeCases: [
      {
        uz: "Bo'sh matritsa (`[]` yoki `[[]]`) uchun `[]` qaytishi kerak.",
        ru: "Для пустой матрицы (`[]` или `[[]]`) возвращается `[]`.",
        en: "Guard both `[]` and `[[]]` inputs.",
      },
      {
        uz: "Bitta qator (`1 x C`) yoki bitta ustun (`R x 1`) holatlarda `if top <= bottom` va `if left <= right` dublikatlarning oldini oladi.",
        ru: "Для одной строки или одного столбца проверки `if top <= bottom` и `if left <= right` предотвращают дублирование.",
        en: "Single-row and single-column matrices duplicate elements if the bottom/left checks are omitted.",
      },
    ],
    commonMistakes: [
      {
        uz: "To'rtburchak (nokvadrat) matritsalarda pastki va chap yurishlardan oldin chegara tekshiruvini unutish.",
        ru: "Пропустить проверку границ перед нижним и левым проходами в прямоугольной матрице.",
        en: "Omitting `if top <= bottom` or `if left <= right` duplicates the final row/column on non-square grids.",
      },
      {
        uz: "`range` oxiri eksklyuziv ekanini unutib `left - 1` o'rniga `left` yozish.",
        ru: "Забыть, что конец `range` не включается, и написать `left` вместо `left - 1`.",
        en: "Forgetting that Python's reverse `range(right, left - 1, -1)` stops before `left - 1`.",
      },
    ],
    relatedSlugs: ["merge-overlapping-intervals", "rotate-shelf-codes"],
  },
  "min-jump-platforms": {
    slug: "min-jump-platforms",
    intuition: {
      uz: "Joriy sakrash bilan yetib borish mumkin bo'lgan qatlamni (`end`) va shu qatlamdan keyingisida erishiladigan eng uzoq nuqtani (`farthest`) saqlaymiz. Bu BFS qatlamlariga o'xshash ochko'z strategiya.",
      ru: "Отслеживаем границу текущего прыжка `end` и самую дальнюю достижимую позицию следующего прыжка `farthest` — это жадный аналог слоёв BFS.",
      en: "Track the boundary `end` of the current jump layer and the `farthest` reachable index for the next jump — a greedy BFS-by-layers view.",
    },
    bruteForce: {
      title: {
        uz: "Dinamik dasturlash (O(n²))",
        ru: "Динамическое программирование (O(n²))",
        en: "DP Reachability Table",
      },
      summary: {
        uz: "Har bir `i` platforma uchun uning sakrash oralig'idagi barcha `j` larni yangilaymiz.",
        ru: "Для каждой позиции `i` обновляем минимум прыжков для всех достижимых `j`.",
        en: "Relax `dp[j] = min(dp[j], dp[i] + 1)` for every reachable jump `j` from `i`.",
      },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(n)",
      complexityNote: {
        uz: "To'g'ri, ammo katta sakrash uzunliklari bo'lganda kvadratik vaqt oladi.",
        ru: "Корректно, но при больших прыжках работает за квадратичное время.",
        en: "Correct but slow when jump ranges are large.",
      },
      code: `def min_jumps(steps):
    n = len(steps)
    inf = n + 1
    dp = [inf] * n
    dp[0] = 0
    for i in range(n):
        if dp[i] == inf:
            continue
        limit = min(n - 1, i + steps[i])
        for j in range(i + 1, limit + 1):
            if dp[i] + 1 < dp[j]:
                dp[j] = dp[i] + 1
    return dp[n - 1] if dp[n - 1] < inf else -1`,
    },
    optimal: {
      title: {
        uz: "Ochko'z qatlam kengaytirish (O(n))",
        ru: "Жадное расширение границ (O(n))",
        en: "Greedy Layer Sweep",
      },
      summary: {
        uz: "Agar `i > farthest` bo'lib qolsa oxirgi platformaga yetib bo'lmaydi (`-1`). `i == end` ga yetganda sakrash sonini `1` ga oshiramiz va `end = farthest` qilamiz.",
        ru: "Если `i > farthest`, цель недостижима (`-1`). При достижении `i == end` делаем прыжок и устанавливаем `end = farthest`.",
        en: "If `i > farthest`, return `-1`. Whenever `i == end`, commit a jump and advance `end = farthest`.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "Atigi bitta chiziqli o'tish va doimiy xotira.",
        ru: "Один проход и константная память.",
        en: "Single pass with constant extra space.",
      },
      code: `def min_jumps(steps):
    n = len(steps)
    if n <= 1:
        return 0
    jumps = 0
    end = 0
    farthest = 0
    for i in range(n - 1):
        if i > farthest:
            return -1
        if i + steps[i] > farthest:
            farthest = i + steps[i]
        if i == end:
            if farthest == i:
                return -1
            jumps += 1
            end = farthest
            if end >= n - 1:
                return jumps
    return jumps if end >= n - 1 else -1`,
    },
    edgeCases: [
      {
        uz: "Bitta platforma `[0]` da sakrash shart emas — javob `0`.",
        ru: "На одной платформе `[0]` прыжки не нужны — ответ `0`.",
        en: "A single platform `[0]` is already at the goal, returning `0`.",
      },
      {
        uz: "Boshlanishi `0` bo'lsa (`[0, 2, 3]`) yoki ichkarida `farthest` to'xtab qolsa (`[3, 2, 1, 0, 4]`), `-1` qaytishi kerak.",
        ru: "Если старт `0` (`[0, 2, 3]`) или достижимость застряла (`[3, 2, 1, 0, 4]`), нужно вернуть `-1`.",
        en: "Return `-1` when stuck at a zero gap such as `[0, 2, 3]` or `[3, 2, 1, 0, 4]`.",
      },
    ],
    commonMistakes: [
      {
        uz: "Har doim erishish mumkin deb faraz qilish va `-1` holatini tekshirmaslik.",
        ru: "Предполагать, что конец всегда достижим, и не обрабатывать `-1`.",
        en: "Assuming the last index is always reachable and returning an invalid jump count instead of `-1`.",
      },
      {
        uz: "`i == n - 1` da ortiqcha sakrash qo'shib yuborish.",
        ru: "Добавить лишний прыжок, дойдя до последнего индекса `n - 1`.",
        en: "Looping through `n - 1` and accidentally counting an extra jump after already reaching the goal.",
      },
    ],
    relatedSlugs: ["merge-overlapping-intervals", "coin-change-min"],
  },
  "first-missing-ticket": {
    slug: "first-missing-ticket",
    intuition: {
      uz: "Uzunligi `n` bo'lgan ro'yxat uchun javob har doim `1..n + 1` oralig'ida bo'ladi. Har bir `1 <= x <= n` qiymatni o'zining `x - 1` indeksiga joylashtirib chiqamiz (cyclic sort), so'ng birinchi mos kelmagan indeksni qaytaramiz.",
      ru: "Для списка длины `n` ответ всегда лежит в диапазоне `1..n + 1`. Разместим каждое число `1 <= x <= n` на своём месте `x - 1` (cyclic placement), затем найдём первую позицию несовпадения.",
      en: "For length `n`, the answer is guaranteed to lie in `1..n + 1`. Place each value `1 <= x <= n` at index `x - 1` in place, then scan for the first index where `tickets[i] != i + 1`.",
    },
    bruteForce: {
      title: {
        uz: "Hash set bilan izlash (O(n) xotira)",
        ru: "Поиск через множество (O(n) памяти)",
        en: "Hash Set Lookup",
      },
      summary: {
        uz: "Barcha musbat sonlarni `set` ga joylab, `1` dan boshlab birinchi yo'q sonni topamiz.",
        ru: "Заносим все положительные числа в множество и ищем первое отсутствующее, начиная с `1`.",
        en: "Insert all positives into a `set` and check `1, 2, 3, ...` until one is missing.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: {
        uz: "Vaqt optimal, lekin `O(1)` qo'shimcha xotira talabiga javob bermaydi.",
        ru: "Линейно по времени, но нарушает ограничение `O(1)` памяти.",
        en: "Runs in linear time, but violates the `O(1)` extra space goal.",
      },
      code: `def first_missing_positive(tickets):
    seen = {x for x in tickets if x > 0}
    candidate = 1
    while candidate in seen:
        candidate += 1
    return candidate`,
    },
    optimal: {
      title: {
        uz: "Joyida siklik joylashtirish (O(n), O(1))",
        ru: "Циклическая перестановка на месте (O(n), O(1))",
        en: "In-Place Cyclic Index Placement",
      },
      summary: {
        uz: "Har bir almashtirish kamida bitta sonni o'z uyiga (`x - 1`) qo'yadi, shuning uchun barcha `swap` lar soni `n` dan oshmaydi.",
        ru: "Каждый обмен ставит хотя бы одно число на его верную позицию `x - 1`, поэтому всего не более `n` обменов.",
        en: "Every swap puts at least one element into its final home `x - 1`, bounding total swaps to at most `n`.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "Kiruvchi ro'yxat nusxalanmasdan joyida qayta tartiblanadi.",
        ru: "Работает непосредственно на входном списке без выделения дополнительной памяти.",
        en: "Rearranges the input list in place with constant auxiliary space.",
      },
      code: `def first_missing_positive(tickets):
    n = len(tickets)
    i = 0
    while i < n:
        val = tickets[i]
        if 1 <= val <= n and tickets[val - 1] != val:
            tickets[i], tickets[val - 1] = tickets[val - 1], tickets[i]
        else:
            i += 1
    for i, val in enumerate(tickets):
        if val != i + 1:
            return i + 1
    return n + 1`,
    },
    edgeCases: [
      {
        uz: "Takrorlangan sonlar (`[1, 1, 2, 2]`) uchun `tickets[val - 1] != val` tekshiruvi cheksiz siklni oldini oladi.",
        ru: "Проверка `tickets[val - 1] != val` предотвращает бесконечный цикл на дубликатах (`[1, 1, 2, 2]`).",
        en: "Without `tickets[val - 1] != val`, duplicates like `[1, 1, 2, 2]` cause an infinite swap loop.",
      },
      {
        uz: "Agar `1..n` barchasi mavjud bo'lsa, javob `n + 1`; bo'sh yoki faqat manfiy ro'yxat uchun `1`.",
        ru: "Если все числа `1..n` присутствуют, ответ `n + 1`; для пустого или неположительного списка — `1`.",
        en: "When `1..n` are all present, return `n + 1`; empty or all-non-positive arrays return `1`.",
      },
    ],
    commonMistakes: [
      {
        uz: "Python'da `tickets[val - 1], tickets[i] = ...` o'rniga ketma-ketlikni noto'g'ri yozib `tickets[tickets[i] - 1]` manzilini buzib qo'yish.",
        ru: "При обмене с `tickets[tickets[i] - 1]` важно сохранить `val = tickets[i]` или правильный порядок кортежа.",
        en: "Writing `tickets[i], tickets[tickets[i] - 1] = ...` mutates `tickets[i]` before evaluating the second target index! Store `val` first.",
      },
      {
        uz: "Almashtirgandan keyin `i += 1` qilib yuborish yangi kelgan elementni tekshirmay o'tib ketadi.",
        ru: "Инкремент `i += 1` сразу после обмена пропускает только что перемещённый элемент.",
        en: "Incrementing `i` after a swap skips checking the newly swapped-in value.",
      },
    ],
    relatedSlugs: ["missing-parcel-id", "move-zeros-end"],
  },
};
