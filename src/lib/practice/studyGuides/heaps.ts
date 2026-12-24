import type { ProblemStudyGuide } from "./types";

export const HEAPS_STUDY_GUIDES: Record<string, ProblemStudyGuide> = {
  "last-stone-survivor": {
    slug: "last-stone-survivor",
    intuition: {
      uz: "Har qadamda eng og'ir ikkita toshni olish kerak. `heapq` ni manfiy qiymatlar bilan max-uyumga aylantirsak, har bir to'qnashuv `O(log n)` da bajariladi.",
      ru: "Чтобы каждый раз извлекать два самых тяжёлых камня за `O(log n)`, храним отрицательные веса в `heapq` (макс-куча).",
      en: "Negating stone weights turns Python's `heapq` into a max-heap so each collision runs in `O(log n)` time.",
    },
    bruteForce: {
      title: { uz: "Har qadamda qayta saralash", ru: "Сортировка на каждом шаге", en: "Re-Sort Every Smash" },
      summary: { uz: "Massivni har to'qnashuvdan keyin saralab oxirgi ikki toshni olamiz.", ru: "Каждый раз сортируем список и берём два максимума.", en: "Sort after every collision to grab the two largest stones." },
      timeComplexity: "O(n² log n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Katta ro'yxatlarda juda sekin.", ru: "Медленно при большом `n`.", en: "Too slow as `n` grows." },
      code: `def last_stone_weight(stones):
    arr = list(stones)
    while len(arr) > 1:
        arr.sort()
        y = arr.pop()
        x = arr.pop()
        if y != x:
            arr.append(y - x)
    return arr[0] if arr else 0`,
    },
    optimal: {
      title: { uz: "Max-uyum (`heapq` + manfiy qiymat)", ru: "Макс-куча (`heapq`)", en: "Max-Heap Simulation" },
      summary: { uz: "`heapify` `O(n)`, har bir `heappop`/`heappush` `O(log n)`.", ru: "`heapify` за `O(n)` и `O(log n)` на каждое столкновение.", en: "`O(n)` heapify and `O(log n)` per collision." },
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "To'liq simulyatsiya uchun optimal.", ru: "Оптимальная сложность.", en: "Optimal simulation complexity." },
      code: `import heapq

def last_stone_weight(stones):
    heap = [-s for s in stones]
    heapq.heapify(heap)
    while len(heap) > 1:
        y = -heapq.heappop(heap)
        x = -heapq.heappop(heap)
        if y > x:
            heapq.heappush(heap, -(y - x))
    return -heap[0] if heap else 0`,
    },
    edgeCases: [
      { uz: "Bo'sh ro'yxat `[] -> 0`, ikki teng tosh `[5, 5] -> 0`.", ru: "Пустой список -> `0`, равная пара -> `0`.", en: "Empty input and cancelling pairs return `0`." },
      { uz: "Bitta tosh `[9] -> 9`.", ru: "Один камень -> `9`.", en: "Single stone returns itself." },
    ],
    commonMistakes: [
      { uz: "Farq `y - x` ni manfiy ishorasiz (`+`) uyumga qayta qo'shish.", ru: "Забыть вернуть минус `-(y - x)` при `heappush`.", en: "Pushing positive `y - x` instead of negated `-(y - x)`." },
      { uz: "`heap[0]` ni `if heap` tekshiruvsiz olish (`IndexError`).", ru: "Не проверить, осталась ли куча непустой.", en: "Reading `-heap[0]` without checking if `heap` is empty." },
    ],
    relatedSlugs: ["kth-largest-element", "task-cooldown-scheduler"],
  },
  "kth-largest-in-stream": {
    slug: "kth-largest-in-stream",
    intuition: {
      uz: "Oqimda `k`-chi eng katta sonni bilish uchun eng kichik elementlarni saqlash shart emas — o'lchami `k` bo'lgan min-uyum boshi aynan javob.",
      ru: "Храним только `k` наибольших элементов в мин-куче: её вершина `heap[0]` всегда равна `k`-му наибольшему числу.",
      en: "A min-heap capped at size `k` retains only the top `k` values, keeping the `k`-th largest at `heap[0]`.",
    },
    bruteForce: {
      title: { uz: "Har qo'shishda saralash", ru: "Сортировка при каждом добавлении", en: "Sort on Every Insert" },
      summary: { uz: "Ro'yxatni har yangi elementda qayta saralab `arr[-k]` ni olamiz.", ru: "Пересортировываем весь массив после каждого элемента.", en: "Re-sort after every append and index `-k`." },
      timeComplexity: "O(m * (n + m) log(n + m))",
      spaceComplexity: "O(n + m)",
      complexityNote: { uz: "Uzun oqimlarda samarasiz.", ru: "Неэффективно для больших потоков.", en: "Scales poorly on long streams." },
      code: `def kth_largest_stream(k, initial, adds):
    arr = list(initial)
    out = []
    for x in adds:
        arr.append(x)
        arr.sort()
        out.append(arr[-k])
    return out`,
    },
    optimal: {
      title: { uz: "Chegaralangan min-uyum (hajmi `k`)", ru: "Ограниченная мин-куча размера `k`", en: "Bounded Size-K Min-Heap" },
      summary: { uz: "Har bir yangi element ko'pi bilan `O(log k)` oladi.", ru: "`O(log k)` на каждое добавление.", en: "Each stream update runs in `O(log k)` time." },
      timeComplexity: "O((n + m) log k)",
      spaceComplexity: "O(k)",
      complexityNote: { uz: "Xotira oqim uzunligiga emas, faqat `k` ga bog'liq.", ru: "Память ограничена `O(k)`.", en: "Memory depends only on `k`, not stream length." },
      code: `import heapq

def kth_largest_stream(k, initial, adds):
    heap = list(initial)
    heapq.heapify(heap)
    while len(heap) > k:
        heapq.heappop(heap)
    out = []
    for x in adds:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
        out.append(heap[0])
    return out`,
    },
    edgeCases: [
      { uz: "`initial` uzunligi `k` dan kichik bo'lishi mumkin (`adds` da `k` ga to'ladi).", ru: "Начальный список может быть короче `k`.", en: "`initial` may hold fewer than `k` items." },
      { uz: "Bo'sh `adds` ro'yxati `[]` qaytaradi.", ru: "Пустой `adds` возвращает `[]`.", en: "Empty `adds` returns `[]`." },
    ],
    commonMistakes: [
      { uz: "Max-uyum ishlatib har safar `k` ta elementni chiqarib-qaytarish.", ru: "Использовать макс-кучу вместо мин-кучи размера `k`.", en: "Using a max-heap and popping `k` items on every query." },
      { uz: "`while` o'rniga `if` bilan `initial` ni qisqartirish (`len(initial) > k + 1` da xato!).", ru: "Использовать `if` вместо `while` при обрезке `initial`.", en: "Trimming `initial` with `if` instead of `while` leaves extra items." },
    ],
    relatedSlugs: ["kth-largest-element", "running-stream-medians"],
  },
  "kth-largest-element": {
    slug: "kth-largest-element",
    intuition: {
      uz: "O'lchami `k` dan oshmaydigan min-uyum faqat eng katta `k` ta qiymatni ushlab turadi. Barcha elementlar ko'rib bo'lingach `heap[0]` — aniq `k`-chi eng katta son.",
      ru: "Мин-куча размера `k` оставляет только `k` максимумов; её минимум `heap[0]` и есть искомый элемент.",
      en: "Maintain a min-heap of the `k` largest values encountered; at the end, `heap[0]` is the exact `k`-th largest.",
    },
    bruteForce: {
      title: { uz: "To'liq saralash", ru: "Полная сортировка", en: "Full Sort" },
      summary: { uz: "`sorted(nums)` dan `-k` indeksni olamiz.", ru: "Возвращаем `sorted(nums)[-k]`.", en: "Sort the entire array and index `-k`." },
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "`k` kichik bo'lsa ham `O(n log n)` ishlaydi.", ru: "Всегда `O(n log n)` даже при малом `k`.", en: "Does `O(n log n)` work even when `k` is tiny." },
      code: `def find_kth_largest(nums, k):
    return sorted(nums)[-k]`,
    },
    optimal: {
      title: { uz: "O'lchami `k` min-uyum", ru: "Мин-куча размера `k`", en: "Size-K Min-Heap" },
      summary: { uz: "`heapq.heappushpop` bilan kichik elementlarni `O(log k)` da almashtiramiz.", ru: "Быстрая замена минимума через `heappushpop`.", en: "Replaces the heap top via `heappushpop` when larger." },
      timeComplexity: "O(n log k)",
      spaceComplexity: "O(k)",
      complexityNote: { uz: "Kichik `k` da `O(n)` ga yaqin ishlaydi.", ru: "Выгодно при `k << n`.", en: "Near-linear time and tiny memory when `k << n`." },
      code: `import heapq

def find_kth_largest(nums, k):
    heap = nums[:k]
    heapq.heapify(heap)
    for x in nums[k:]:
        if x > heap[0]:
            heapq.heappushpop(heap, x)
    return heap[0]`,
    },
    edgeCases: [
      { uz: "Takroriy qiymatlar ham alohida sanaladi (`[4,4,4,4], k = 3 -> 4`).", ru: "Дубликаты учитываются как отдельные элементы.", en: "Duplicates count individually (not deduplicated)." },
      { uz: "`k = 1` (maksimum) va `k = n` (minimum).", ru: "Крайние случаи `k = 1` и `k = n`.", en: "Boundary queries `k = 1` and `k = n`." },
    ],
    commonMistakes: [
      { uz: "Avval `set(nums)` qilib takroriy sonlarni o'chirib yuborish.", ru: "Удалить дубликаты через `set(nums)`.", en: "Converting to a `set` mistakenly skips duplicate ranks." },
      { uz: "`x < heap[0]` da almashtirib `k`-chi eng KICHIK sonni topish.", ru: "Перепутать знак сравнения при обновлении кучи.", en: "Pushing when `x < heap[0]` finds the `k`-th smallest instead." },
    ],
    relatedSlugs: ["kth-largest-in-stream", "top-k-frequent-items"],
  },
  "top-k-frequent-items": {
    slug: "top-k-frequent-items",
    intuition: {
      uz: "Chastotalarni `Counter` da sanab, `(freq, val)` juftliklarini o'lchami `k` min-uyumda saqlaymiz — eng kam uchraydiganlar chiqarilib yuboriladi.",
      ru: "Подсчитываем частоты через `Counter`, затем оставляем `k` самых частых в мин-куче по `(freq, val)`.",
      en: "Count frequencies with `Counter`, then keep the `k` highest-frequency pairs in a min-heap capped at size `k`.",
    },
    bruteForce: {
      title: { uz: "Chastota bo'yicha to'liq saralash", ru: "Сортировка всех пар по частоте", en: "Sort All Frequencies" },
      summary: { uz: "Barcha noyob elementlarni chastotasi bo'yicha saralab dastlabki `k` tasini olamiz.", ru: "Сортируем все уникальные элементы по убыванию частоты.", en: "Sort every distinct entry by descending frequency." },
      timeComplexity: "O(n + u log u)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "`u` — noyob elementlar soni.", ru: "`u` — число уникальных элементов.", en: "`u` = distinct count." },
      code: `from collections import Counter

def top_k_frequent(nums, k):
    freq = Counter(nums)
    top = sorted(freq.items(), key=lambda item: -item[1])[:k]
    return sorted(val for val, _ in top)`,
    },
    optimal: {
      title: { uz: "Chastotali min-uyum (hajmi `k`)", ru: "Мин-куча частот размера `k`", en: "Bounded Frequency Min-Heap" },
      summary: { uz: "`O(u log k)` vaqt bilan eng ko'p uchraydigan `k` ta elementni ajratib oladi.", ru: "Выбирает топ-`k` за `O(u log k)`.", en: "Selects top-`k` entries in `O(u log k)` time." },
      timeComplexity: "O(n + u log k)",
      spaceComplexity: "O(u)",
      complexityNote: { uz: "Kichik `k` da to'liq saralashdan tezroq.", ru: "Быстрее полной сортировки при малом `k`.", en: "Beats sorting all distinct values when `k << u`." },
      code: `from collections import Counter
import heapq

def top_k_frequent(nums, k):
    freq = Counter(nums)
    heap = []
    for val, cnt in freq.items():
        heapq.heappush(heap, (cnt, val))
        if len(heap) > k:
            heapq.heappop(heap)
    return sorted(val for _, val in heap)`,
    },
    edgeCases: [
      { uz: "Manfiy sonlar va `0` ham to'g'ri sanaladi.", ru: "Отрицательные числа и `0`.", en: "Handles negative values and zero cleanly." },
      { uz: "Chiqish tartibi bir xil bo'lishi uchun oxirida `sorted(...)` qaytariladi.", ru: "Итоговые значения возвращаются по возрастанию.", en: "Output is sorted ascending for deterministic equality." },
    ],
    commonMistakes: [
      { uz: "Uyumga `(val, cnt)` deb teskari tartibda qo'yib qiymat bo'yicha solishtirish!", ru: "Класть `(val, cnt)` вместо `(cnt, val)`.", en: "Pushing `(val, cnt)` compares values instead of frequencies." },
      { uz: "Natijani saralamasdan `heap` tartibida qaytarish.", ru: "Забыть отсортировать итоговый ответ.", en: "Returning unsorted heap order." },
    ],
    relatedSlugs: ["kth-largest-element", "k-closest-origin-points"],
  },
  "k-closest-origin-points": {
    slug: "k-closest-origin-points",
    intuition: {
      uz: "Eng uzoq nuqtani o'zimizdan chiqarib yuborish uchun o'lchami `k` max-uyum (`(-d2, -x, -y)`) ishlatsak, `sqrt` ishlatmasdan faqat aniq butun sonlar bilan ishlaymiz.",
      ru: "Храним `k` ближайших точек в макс-куче по квадрату расстояния `-(x*x + y*y)` — без извлечения корня.",
      en: "Use a max-heap of size `k` keyed by negated squared distance `-(x*x + y*y)` to evict the farthest point using exact integer math.",
    },
    bruteForce: {
      title: { uz: "Hammasini masofa bo'yicha saralash", ru: "Полная сортировка по расстоянию", en: "Sort All Points" },
      summary: { uz: "Barcha nuqtalarni `(x*x + y*y, x, y)` bo'yicha saralab `[:k]` olamiz.", ru: "Сортируем все точки и берём первые `k`.", en: "Sort every point by distance and slice `[:k]`." },
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Barcha `n` ta nuqtani saralaydi.", ru: "Сортирует все `n` точек.", en: "Sorts all `n` coordinates." },
      code: `def k_closest_points(points, k):
    if k <= 0:
        return []
    ordered = sorted(points, key=lambda p: (p[0] * p[0] + p[1] * p[1], p[0], p[1]))
    return ordered[:k]`,
    },
    optimal: {
      title: { uz: "Max-uyum (hajmi `k`)", ru: "Макс-куча размера `k`", en: "Bounded Size-K Max-Heap" },
      summary: { uz: "Eng uzoq elementni darhol chiqarib `O(n log k)` da ishlaydi.", ru: "Вытесняет самую дальнюю точку за `O(log k)`.", en: "Evicts the farthest point in `O(log k)` time." },
      timeComplexity: "O(n log k)",
      spaceComplexity: "O(k)",
      complexityNote: { uz: "Butun sonli kvadrat masofa yaxlitlash xatosiz.", ru: "Точная целочисленная арифметика.", en: "Exact integer arithmetic avoids float rounding." },
      code: `import heapq

def k_closest_points(points, k):
    if k <= 0:
        return []
    heap = []
    for x, y in points:
        d2 = x * x + y * y
        heapq.heappush(heap, (-d2, -x, -y, x, y))
        if len(heap) > k:
            heapq.heappop(heap)
    res = [[x, y] for _, _, _, x, y in heap]
    res.sort(key=lambda p: (p[0] * p[0] + p[1] * p[1], p[0], p[1]))
    return res`,
    },
    edgeCases: [
      { uz: "`k = 0 -> []`; koordinata boshi `[0, 0]` masofasi `0`.", ru: "`k = 0 -> []`; точка `[0, 0]` имеет расстояние `0`.", en: "`k = 0` returns `[]`; `[0, 0]` has distance `0`." },
      { uz: "Teng masofadagi nuqtalarni `(-x, -y)` kaliti aniq hal qiladi.", ru: "При равных расстояниях помогает ключ `(-x, -y)`.", en: "Tie-breaking on `(-x, -y)` ensures deterministic eviction." },
    ],
    commonMistakes: [
      { uz: "Min-uyum ishlatib eng yaqin nuqtalarni chiqarib yuborish.", ru: "Использовать мин-кучу и выбрасывать ближайшие точки.", en: "Using a min-heap evicts the closest points instead of farthest." },
      { uz: "Masofaga `abs(x) + abs(y)` (Manhattan) qo'llash — Evklid masofasi kerak!", ru: "Путать манхэттенское и евклидово расстояние.", en: "Using Manhattan distance instead of Euclidean `x*x + y*y`." },
    ],
    relatedSlugs: ["top-k-frequent-items", "kth-largest-element"],
  },
  "task-cooldown-scheduler": {
    slug: "task-cooldown-scheduler",
    intuition: {
      uz: "Tanaffusi tugagan vazifalar orasidan doimo eng ko'p qolganini bajarish bo'sh kutishlarni (`idle`) minimallashtiradi. Max-uyum + FIFO `cooldown` navbati aniq simulyatsiya qiladi.",
      ru: "Всегда запускайте доступную задачу с максимальным остатком. Макс-куча и очередь охлаждения `deque` точно моделируют каждый такт.",
      en: "Greedily executing the available task with the highest remaining count minimizes idle ticks. Pair a max-heap with a FIFO cooldown queue.",
    },
    bruteForce: {
      title: { uz: "Matematik formula", ru: "Аналитическая формула", en: "Closed-Form Frequency Formula" },
      summary: { uz: "Eng ko'p uchraydigan chastota va teng g'oliblar sonidan bevosita hisoblaydi.", ru: "Считает ответ напрямую по максимальной частоте.", en: "Derives minimal ticks directly from `max_freq` and ties." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Juda tez, lekin haqiqiy jadvalni simulyatsiya qilmaydi.", ru: "Не строит порядок выполнения задач.", en: "Fast, though it doesn't model the execution schedule." },
      code: `from collections import Counter

def min_scheduler_time(tasks, cooldown):
    if not tasks:
        return 0
    freq = Counter(tasks)
    max_f = max(freq.values())
    max_cnt = sum(1 for v in freq.values() if v == max_f)
    return max(len(tasks), (max_f - 1) * (cooldown + 1) + max_cnt)`,
    },
    optimal: {
      title: { uz: "Max-uyum + `cooldown` navbati", ru: "Макс-куча + очередь охлаждения", en: "Max-Heap + Cooldown Queue" },
      summary: { uz: "Har bir taktda mavjud eng og'ir vazifa olinadi va tanaffusga qo'yiladi.", ru: "Наглядная симуляция планировщика.", en: "Directly simulates scheduling with cooldown enforcement." },
      timeComplexity: "O(T log A)",
      spaceComplexity: "O(A)",
      complexityNote: { uz: "`T` — jami taktlar, `A` — vazifa turlari soni.", ru: "`T` — число тактов, `A` — число типов задач.", en: "`T` total ticks, `A` unique task types." },
      code: `from collections import Counter, deque
import heapq

def min_scheduler_time(tasks, cooldown):
    if not tasks:
        return 0
    heap = [-cnt for cnt in Counter(tasks).values()]
    heapq.heapify(heap)
    queue = deque()
    time = 0
    while heap or queue:
        time += 1
        if heap:
            rem = 1 + heapq.heappop(heap)
            if rem < 0:
                queue.append((rem, time + cooldown))
        if queue and queue[0][1] == time:
            heapq.heappush(heap, queue.popleft()[0])
    return time`,
    },
    edgeCases: [
      { uz: "`cooldown == 0` -> har doim `len(tasks)`.", ru: "`cooldown == 0` всегда даёт `len(tasks)`.", en: "Zero cooldown always finishes in `len(tasks)` ticks." },
      { uz: "Bir nechta vazifa bir xil maksimal chastotaga ega bo'lsa oxirgi qator kengayadi.", ru: "Несколько задач с одинаковым максимумом заполняют последний блок.", en: "Ties at maximum frequency widen the final frame without extra idle." },
    ],
    commonMistakes: [
      { uz: "`ready_time = time + cooldown + 1` deb 1 takt ortiqcha kutish.", ru: "Ошибка на единицу в `time + cooldown`.", en: "Off-by-one error setting `ready_time = time + cooldown + 1`." },
      { uz: "Bo'sh `tasks` ro'yxatida `max()` chaqirib `ValueError` olish.", ru: "Забыть проверку пустого списка `tasks`.", en: "Calling `max()` on an empty frequency map." },
    ],
    relatedSlugs: ["last-stone-survivor", "recent-pings-counter"],
  },
  "running-stream-medians": {
    slug: "running-stream-medians",
    intuition: {
      uz: "Sonlarni ikki uyumga bo'lamiz: kichik yarmi max-uyum (`low`), katta yarmi min-uyum (`high`). `len(low) == len(high)` yoki `len(low) == len(high) + 1` invariantini saqlasak, mediana har doim uyumlar uchida `O(1)` da turadi.",
      ru: "Две кучи держат две половины потока: макс-куча `low` и мин-куча `high`. При равенстве размеров (или `low` на 1 больше) медиана берётся за `O(1)`.",
      en: "Keep the smaller half in max-heap `low` and the larger half in min-heap `high`. Balanced sizes place the exact median at the heap tops in `O(1)`.",
    },
    bruteForce: {
      title: { uz: "Har yangi elementda qayta saralash", ru: "Сортировка префикса на каждом шаге", en: "Sort Prefix Each Arrival" },
      summary: { uz: "Joriy ro'yxatni har gal saralab o'rtasini olamiz.", ru: "Сортируем накопленный список после каждого числа.", en: "Sort the prefix list on every new value." },
      timeComplexity: "O(n² log n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Katta oqimlarda sekin.", ru: "Слишком медленно на длинных потоках.", en: "Too slow for large streams." },
      code: `def stream_medians(nums):
    cur = []
    out = []
    for x in nums:
        cur.append(x)
        cur.sort()
        m = len(cur)
        if m % 2 == 1:
            out.append(float(cur[m // 2]))
        else:
            out.append((cur[m // 2 - 1] + cur[m // 2]) / 2.0)
    return out`,
    },
    optimal: {
      title: { uz: "Ikki uyum (max-heap + min-heap)", ru: "Две кучи (макс + мин)", en: "Dual-Heap Balance" },
      summary: { uz: "Har bir qo'shish `O(log n)`, medianani o'qish `O(1)`.", ru: "`O(log n)` на вставку, `O(1)` на чтение медианы.", en: "`O(log n)` insertion and `O(1)` median read." },
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Oqimli tizimlar uchun klassik yechim.", ru: "Классический алгоритм для потоковых данных.", en: "Canonical streaming median algorithm." },
      code: `import heapq

def stream_medians(nums):
    low, high = [], []
    out = []
    for x in nums:
        heapq.heappush(low, -x)
        heapq.heappush(high, -heapq.heappop(low))
        if len(high) > len(low):
            heapq.heappush(low, -heapq.heappop(high))
        if len(low) > len(high):
            out.append(float(-low[0]))
        else:
            out.append((-low[0] + high[0]) / 2.0)
    return out`,
    },
    edgeCases: [
      { uz: "Bo'sh oqim `[] -> []`, bitta element `[42] -> [42.0]`.", ru: "Пустой поток -> `[]`, один элемент -> `[42.0]`.", en: "Empty yields `[]`; single item yields `[float(x)]`." },
      { uz: "Barcha manfiy sonlar va juft/toq o'rtacha qiymatlar.", ru: "Отрицательные числа и дробные медианы.", en: "Negative values and `.5` medians work accurately." },
    ],
    commonMistakes: [
      { uz: "`x` ni `low` ga qo'shgandan keyin `high` ga o'tkazmaslik — tartib buzilishi (`max(low) > min(high)`).", ru: "Нарушить инвариант `max(low) <= min(high)`.", en: "Skipping the `low -> high` relay lets `max(low) > min(high)`." },
      { uz: "`low` dan olingan qiymatning ishorasini (`-low[0]`) almashtirishni unutish.", ru: "Забыть поменять знак при чтении из макс-кучи `low`.", en: "Forgetting to negate `-low[0]` when reading the lower max." },
    ],
    relatedSlugs: ["median-two-sorted-arrays", "kth-largest-in-stream"],
  },
  "ipo-max-capital": {
    slug: "ipo-max-capital",
    intuition: {
      uz: "Kapital faqat oshib boradi (`profits[i] >= 0`). Loyihalarni `capital` bo'yicha saralab, qurbimiz yetadigan barchasini max-uyumga tashlaymiz va har qadamda eng foydalisini olamiz.",
      ru: "Капитал только растёт. Сортируем проекты по требуемому капиталу, добавляем все доступные в макс-кучу прибылей и выбираем максимум на каждом шаге.",
      en: "Since capital only grows, sort projects by required capital, push every affordable profit into a max-heap, and greedily take the largest up to `k` times.",
    },
    bruteForce: {
      title: { uz: "Har qadamda hamma loyihani tekshirish", ru: "Перебор проектов на каждом шаге", en: "Scan All Projects Each Pick" },
      summary: { uz: "Har bir `k` tanlovda qolgan loyihalardan eng foydalisini chiziqli qidiramiz.", ru: "Линейный поиск лучшего доступного проекта `k` раз.", en: "Scan all unused affordable projects each iteration." },
      timeComplexity: "O(k * n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Katta `k` va `n` da kvadratga chiqadi.", ru: "Квадратично при больших `k` и `n`.", en: "Quadratic when `k` and `n` are large." },
      code: `def maximize_capital(k, start_cap, profits, capital):
    n = len(profits)
    used = [False] * n
    cap = start_cap
    for _ in range(k):
        best_i = -1
        for i in range(n):
            if not used[i] and capital[i] <= cap:
                if best_i == -1 or profits[i] > profits[best_i]:
                    best_i = i
        if best_i == -1:
            break
        used[best_i] = True
        cap += profits[best_i]
    return cap`,
    },
    optimal: {
      title: { uz: "Saralash + max-uyum (ochko'z tanlov)", ru: "Сортировка + макс-куча", en: "Sort + Max-Heap Greedy" },
      summary: { uz: "Har bir loyiha uyumga ko'pi bilan bir marta qo'shiladi va chiqariladi.", ru: "Каждый проект попадает в кучу максимум один раз.", en: "Each project is unlocked and pushed at most once." },
      timeComplexity: "O((n + k) log n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Yakuniy kapital doimo optimal.", ru: "Оптимальный жадный выбор.", en: "Globally optimal greedy capital growth." },
      code: `import heapq

def maximize_capital(k, start_cap, profits, capital):
    projects = sorted(zip(capital, profits))
    n = len(projects)
    idx = 0
    cap = start_cap
    heap = []
    for _ in range(k):
        while idx < n and projects[idx][0] <= cap:
            heapq.heappush(heap, -projects[idx][1])
            idx += 1
        if not heap:
            break
        cap += -heapq.heappop(heap)
    return cap`,
    },
    edgeCases: [
      { uz: "`k = 0` yoki birorta loyihaga kapital yetmasa `start_cap` qaytadi.", ru: "При `k = 0` или недоступных проектах возвращается `start_cap`.", en: "Returns `start_cap` when `k = 0` or nothing is affordable." },
      { uz: "`k > n` bo'lsa ham barcha mos loyihalar tugaganda to'xtaydi.", ru: "Останавливается, когда куча опустела.", en: "Terminates cleanly if the heap empties before `k` picks." },
    ],
    commonMistakes: [
      { uz: "Loyihalarni `capital` o'rniga `profits` bo'yicha saralash.", ru: "Сортировать по прибыли вместо требуемого капитала.", en: "Sorting by profit instead of required capital breaks the unlock pointer." },
      { uz: "Loyihani foydaliroq loyihani ochishi mumkin bo'lgani holda eng kichik talabli foydani tanlash.", ru: "Выбирать проект с минимальным `capital` вместо максимального `profit`.", en: "Picking the cheapest affordable project instead of highest profit." },
    ],
    relatedSlugs: ["last-stone-survivor", "task-cooldown-scheduler"],
  },
};
