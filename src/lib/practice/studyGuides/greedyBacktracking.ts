import type { ProblemStudyGuide } from "./types";

export const GREEDY_BACKTRACKING_STUDY_GUIDES: Record<string, ProblemStudyGuide> = {
  "assign-cookies-greedy": {
    slug: "assign-cookies-greedy",
    intuition: {
      uz: "Eng kichik ehtiyojli bolaga unga yetadigan eng kichik pechenyeni bersak, katta pechenyelar talabchanroq bolalar uchun saqlanib qoladi.",
      ru: "Если отдать самому непритязательному ребёнку наименьшее подходящее печенье, крупные печенья останутся для более требовательных детей.",
      en: "Satisfying the least greedy child with the smallest sufficient cookie preserves larger cookies for greedier children.",
    },
    bruteForce: {
      title: { uz: "Mos pechenyeni chiziqli qidirish", ru: "Линейный поиск подходящего печенья", en: "Linear Scan Per Child" },
      summary: { uz: "Ikkala ro'yxatni saralab, har bir bola uchun ishlatilmagan birinchi mos pechenyeni qidiramiz.", ru: "Сортируем оба списка и для каждого ребёнка линейно ищем первое свободное печенье.", en: "Sort both arrays and scan for the first unused cookie matching each child." },
      timeComplexity: "O(n log n + m log m + n * m)",
      spaceComplexity: "O(n + m)",
      complexityNote: { uz: "Ishlatilgan pechenyelarni belgilash uchun qo'shimcha massiv kerak.", ru: "Требуется массив отметок использованных печений.", en: "Extra used array and nested scan over cookies." },
      code: `def max_satisfied_children(greed, cookies):
    g_sorted = sorted(greed)
    c_sorted = sorted(cookies)
    used = [False] * len(c_sorted)
    satisfied = 0
    for g in g_sorted:
        for j, c in enumerate(c_sorted):
            if not used[j] and c >= g:
                used[j] = True
                satisfied += 1
                break
    return satisfied`,
    },
    optimal: {
      title: { uz: "Saralash va ikki ko'rsatkich (Greedy)", ru: "Сортировка и два указателя", en: "Sort + Two Pointers" },
      summary: { uz: "`i` va `j` ko'rsatkichlari faqat oldinga yuradi; mos kelmasa faqat `j` ni oshiramiz.", ru: "Оба указателя движутся только вперёд: при нехватке размера пропускаем печенье.", en: "Advance both pointers on a match, or only the cookie pointer when too small." },
      timeComplexity: "O(n log n + m log m)",
      spaceComplexity: "O(n + m)",
      complexityNote: { uz: "Saralashdan keyin bitta chiziqli o'tish.", ru: "После сортировки — один линейный проход.", en: "Single linear sweep after sorting copies." },
      code: `def max_satisfied_children(greed, cookies):
    g_sorted = sorted(greed)
    c_sorted = sorted(cookies)
    i = j = 0
    while i < len(g_sorted) and j < len(c_sorted):
        if c_sorted[j] >= g_sorted[i]:
            i += 1
        j += 1
    return i`,
    },
    edgeCases: [
      { uz: "Bo'sh `greed` yoki bo'sh `cookies` ro'yxatida natija `0`.", ru: "При пустом `greed` или `cookies` ответ равен `0`.", en: "Empty `greed` or empty `cookies` returns `0`." },
      { uz: "Barcha pechenyelar bolalar ehtiyojidan kichik bo'lsa `0` qaytadi.", ru: "Если все печенья меньше минимального запроса, возвращается `0`.", en: "Returns `0` when no cookie is large enough." },
    ],
    commonMistakes: [
      { uz: "Kirish ro'yxatlarini saralamasdan solishtirish.", ru: "Сравнение списков без предварительной сортировки.", en: "Comparing `greed` and `cookies` without sorting first." },
      { uz: "Mos kelmagan paytda `i` ko'rsatkichini ham siljitib yuborish.", ru: "Сдвиг указателя ребёнка, когда печенье оказалось слишком маленьким.", en: "Advancing the child pointer when a cookie fails to satisfy them." },
    ],
    relatedSlugs: ["lemonade-change-check", "max-nonoverlap-intervals"],
  },
  "lemonade-change-check": {
    slug: "lemonade-change-check",
    intuition: {
      uz: "`5` talik kupura ham `10` ga, ham `20` ga qaytim bo'la oladi. Shuning uchun `20` ga qaytim berishda avval `10 + 5` ishlatish `5` larni tejab qoladi.",
      ru: "Купюра `5` универсальнее, чем `10`, так как нужна для сдачи и с `10`, и с `20`. Поэтому при оплате `20` сначала отдаём `10 + 5`.",
      en: "`5` bills are strictly more versatile than `10` bills, so giving `10 + 5` before `5 + 5 + 5` for a `20` is always optimal.",
    },
    bruteForce: {
      title: { uz: "Kupuralar ro'yxatini simulyatsiya qilish", ru: "Симуляция кассы через словарь", en: "Cash Drawer Counter Simulation" },
      summary: { uz: "Har bir nominal sonini lug'atda saqlab, navbat bo'yicha aniq qaytim qoidasini bajaramiz.", ru: "Храним количество купюр каждого номинала в словаре и обслуживаем очередь.", en: "Maintain a dictionary of bill counts and apply exact change rules in order." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Faqat `5` va `10` kalitlari saqlanadi.", ru: "Хранятся только ключи `5` и `10`.", en: "Dictionary stores a constant set of denominations." },
      code: `def can_give_change(bills):
    cash = {5: 0, 10: 0}
    for b in bills:
        if b == 5:
            cash[5] += 1
        elif b == 10:
            if cash[5] == 0:
                return False
            cash[5] -= 1
            cash[10] += 1
        else:
            if cash[10] >= 1 and cash[5] >= 1:
                cash[10] -= 1
                cash[5] -= 1
            elif cash[5] >= 3:
                cash[5] -= 3
            else:
                return False
    return True`,
    },
    optimal: {
      title: { uz: "Ikki hisoblagich bilan ochko'z simulyatsiya", ru: "Жадный проход с двумя счётчиками", en: "Two-Counter Greedy Pass" },
      summary: { uz: "`five` va `ten` o'zgaruvchilari bilan lug'at xarajatini ham olib tashlaymiz; `20` liklar qaytimda hech qachon ishlatilmaydi.", ru: "Счётчики `five` и `ten` достаточны, так как купюра `20` никогда не выдаётся как сдача.", en: "Track only `five` and `ten` counters because `20` bills are never used as change." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Bitta o'tish va doimiy xotira.", ru: "Один линейный проход и O(1) памяти.", en: "Single linear pass in constant space." },
      code: `def can_give_change(bills):
    five = ten = 0
    for b in bills:
        if b == 5:
            five += 1
        elif b == 10:
            if five == 0:
                return False
            five -= 1
            ten += 1
        elif ten > 0 and five > 0:
            ten -= 1
            five -= 1
        elif five >= 3:
            five -= 3
        else:
            return False
    return True`,
    },
    edgeCases: [
      { uz: "Bo'sh navbat (`[]`) uchun `True` qaytadi.", ru: "Для пустой очереди `[]` возвращается `True`.", en: "Empty queue returns `True`." },
      { uz: "Birinchi xaridor `10` yoki `20` bersa darhol `False`.", ru: "Если первый покупатель даёт `10` или `20`, сразу `False`.", en: "First bill being `10` or `20` fails immediately." },
    ],
    commonMistakes: [
      { uz: "`20` ga qaytim sifatida `10 + 5` o'rniga avval uchta `5` lik berib yuborish.", ru: "Выдача трёх купюр `5` вместо `10 + 5` при оплате `20`.", en: "Giving three `5`s before trying `10 + 5` when change is `15`." },
      { uz: "`10` talik kupuraga `5` qaytargandan so'ng `ten += 1` ni unutish.", ru: "Забыть увеличить счётчик `10` после приёма купюры `10`.", en: "Forgetting to add the received `10` bill to the drawer." },
    ],
    relatedSlugs: ["assign-cookies-greedy", "gas-station-circuit"],
  },
  "max-nonoverlap-intervals": {
    slug: "max-nonoverlap-intervals",
    intuition: {
      uz: "Eng erta tugaydigan uchrashuvni tanlash keyingi barcha uchrashuvlar uchun maksimal bo'sh vaqt qoldiradi (classic Activity Selection).",
      ru: "Выбор интервала с самым ранним окончанием оставляет максимум свободного времени для остальных.",
      en: "Always picking the interval that finishes earliest maximizes the remaining timeline for future intervals.",
    },
    bruteForce: {
      title: { uz: "Boshlanish vaqti bo'yicha saralangan DP", ru: "DP после сортировки по началу", en: "Start-Sorted DP" },
      summary: { uz: "Har bir interval uchun undan oldin tugagan eng yaxshi zanjir uzunligini qidiramiz.", ru: "Для каждого интервала ищем лучшую совместимую цепочку среди предыдущих.", en: "Sort by start time and compute the best chain ending at each interval." },
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Har bir juftlikni tekshirish tufayli kvadratik.", ru: "Квадратичный перебор предыдущих интервалов.", en: "Quadratic inner loop checking non-overlap." },
      code: `def max_meeting_rooms_solo(intervals):
    if not intervals:
        return 0
    arr = sorted(intervals, key=lambda x: (x[0], x[1]))
    n = len(arr)
    dp = [1] * n
    for i in range(n):
        for j in range(i):
            if arr[j][1] <= arr[i][0]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)`,
    },
    optimal: {
      title: { uz: "Tugash vaqti bo'yicha ochko'z tanlov", ru: "Жадный выбор по времени окончания", en: "Earliest-Finish Greedy" },
      summary: { uz: "Tugash vaqti `end` bo'yicha saralab, `start >= last_end` shartini bajargan har bir intervalni olamiz.", ru: "Сортируем по `end` и берём каждый интервал с `start >= last_end`.", en: "Sort by end time ascending and accept every interval starting at or after `last_end`." },
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Saralash asosiy xarajat; undan keyin O(n) o'tish.", ru: "Доминирует сортировка, затем один проход O(n).", en: "Sorting dominates; selection loop is linear." },
      code: `def max_meeting_rooms_solo(intervals):
    if not intervals:
        return 0
    ordered = sorted(intervals, key=lambda x: (x[1], x[0]))
    count = 1
    last_end = ordered[0][1]
    for start, end in ordered[1:]:
        if start >= last_end:
            count += 1
            last_end = end
    return count`,
    },
    edgeCases: [
      { uz: "Chegarasi tegib turgan intervallar (`[1, 2]` va `[2, 3]`) ruxsat etiladi.", ru: "Касающиеся интервалы (`[1, 2]` и `[2, 3]`) совместимы.", en: "Touching endpoints (`start == last_end`) do not overlap." },
      { uz: "Manfiy vaqt qiymatlarida `last_end = 0` bilan boshlash xato beradi; birinchi elementdan boshlang.", ru: "При отрицательных координатах нельзя инициализировать `last_end = 0`.", en: "Never initialize `last_end = 0` because timestamps may be negative." },
    ],
    commonMistakes: [
      { uz: "Tugash vaqti o'rniga boshlanish vaqti yoki davomiyligi bo'yicha saralash.", ru: "Сортировка по началу или длительности вместо времени окончания.", en: "Sorting by start time or duration instead of finish time." },
      { uz: "`start >= last_end` o'rniga qat'iy `start > last_end` yozish.", ru: "Использование строгого `>` вместо `>=` для касающихся границ.", en: "Using strict `>` instead of `>=` and dropping touching intervals." },
    ],
    relatedSlugs: ["assign-cookies-greedy", "jump-game-min-steps"],
  },
  "jump-game-min-steps": {
    slug: "jump-game-min-steps",
    intuition: {
      uz: "Har bir sakrashni BFS qatlami kabi tasavvur qiling: `cur_end` joriy qatlam chegarasi, `farthest` esa keyingi qatlam yetadigan eng uzoq indeks.",
      ru: "Представьте каждый прыжок как уровень BFS: `cur_end` — граница текущего уровня, `farthest` — максимум следующего.",
      en: "Model jumps as implicit BFS levels: `cur_end` bounds the current jump count and `farthest` tracks the next layer's reach.",
    },
    bruteForce: {
      title: { uz: "Indeks bo'yicha dinamik dasturlash", ru: "DP по достижимым индексам", en: "Quadratic DP Table" },
      summary: { uz: "Har bir pozitsiyadan sakrash mumkin bo'lgan barcha keyingi pozitsiyalarning minimal qadamini yangilaymiz.", ru: "Из каждой позиции обновляем минимум прыжков для всех достижимых индексов.", en: "Relax `dp[j]` for every reachable index `j` from each position `i`." },
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Katta sakrash qiymatlarida sekinlashadi.", ru: "Замедляется при больших значениях `nums[i]`.", en: "Slow when jump lengths are large." },
      code: `def min_jumps_to_end(nums):
    n = len(nums)
    inf = n + 1
    dp = [inf] * n
    dp[0] = 0
    for i in range(n):
        if dp[i] == inf:
            continue
        limit = min(n - 1, i + nums[i])
        for j in range(i + 1, limit + 1):
            if dp[i] + 1 < dp[j]:
                dp[j] = dp[i] + 1
    return dp[-1] if dp[-1] < inf else -1`,
    },
    optimal: {
      title: { uz: "Ochko'z qatlam chegara usuli", ru: "Жадный обход по границам уровней", en: "O(n) Greedy BFS Layers" },
      summary: { uz: "Qatlam tugagach (`i == cur_end`), `farthest > cur_end` bo'lmasa oxiriga yetib bo'lmaydi; aks holda sakrash sonini oshiramiz.", ru: "На границе слоя (`i == cur_end`) проверяем, расширился ли `farthest`, и делаем прыжок.", en: "When `i` hits `cur_end`, return `-1` if stuck (`farthest == cur_end`), otherwise increment jumps and advance `cur_end`." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Har bir elementga ko'pi bilan bir marta murojaat.", ru: "Один проход и постоянная память.", en: "Single linear pass with constant extra variables." },
      code: `def min_jumps_to_end(nums):
    n = len(nums)
    if n <= 1:
        return 0
    jumps = 0
    cur_end = 0
    farthest = 0
    for i in range(n - 1):
        farthest = max(farthest, i + nums[i])
        if i == cur_end:
            if farthest <= cur_end:
                return -1
            jumps += 1
            cur_end = farthest
            if cur_end >= n - 1:
                return jumps
    return -1`,
    },
    edgeCases: [
      { uz: "Yagona elementli `[0]` massivda allaqachon oxirdamiz: natija `0`.", ru: "Для `[0]` ответ равен `0` (мы уже в конце).", en: "Single-element `[0]` requires `0` jumps." },
      { uz: "0-lar tufayli tiqilib qolish (`[3, 2, 1, 0, 4]` -> `-1`).", ru: "Недостижимый конец из-за нулей возвращает `-1`.", en: "Zero dead-ends return `-1` rather than looping forever." },
    ],
    commonMistakes: [
      { uz: "Oxirgi indeks (`n - 1`) ga borganda ortiqcha yana bitta sakrash qo'shib yuborish.", ru: "Цикл до `n` вместо `n - 1`, дающий лишний прыжок.", en: "Iterating through `n - 1` inclusive and adding an extra jump at the destination." },
      { uz: "Masalani har doim yetib boriladi deb o'ylab, `-1` tekshiruvini tashlab ketish.", ru: "Отсутствие проверки `farthest <= cur_end` для недостижимых массивов.", en: "Omitting the unreachable guard `farthest <= cur_end`." },
    ],
    relatedSlugs: ["gas-station-circuit", "max-nonoverlap-intervals"],
  },
  "gas-station-circuit": {
    slug: "gas-station-circuit",
    intuition: {
      uz: "Agar `sum(gas) < sum(cost)` bo'lsa yechim yo'q. Aks holda `start` dan `i` da bak manfiy bo'lsa, `start..i` orasidagi hech bir indeksdan ham `i+1` ga o'tib bo'lmaydi.",
      ru: "Если `sum(gas) < sum(cost)`, решения нет. Иначе при уходе бака в минус на `i` ни одна станция из `[start..i]` не подойдёт как старт.",
      en: "If total gas is less than total cost, no tour exists; otherwise failing at `i` rules out every start in `[start..i]` at once.",
    },
    bruteForce: {
      title: { uz: "Har bir boshlang'ich indeksni sinash", ru: "Проверка каждой стартовой станции", en: "Try Every Start Index" },
      summary: { uz: "Har bir `s` dan boshlab aylanma bo'yicha `n` ta qadamda bak manfiy bo'lmasligini tekshiramiz.", ru: "Для каждого `s` симулируем полный круг из `n` шагов.", en: "Simulate a full circular tour starting from each index `s`." },
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Katta `n` uchun ikki ichma-ich sikl sekin.", ru: "Два вложенных цикла медленны для больших `n`.", en: "Quadratic simulation over all candidate starts." },
      code: `def can_complete_circuit(gas, cost):
    n = len(gas)
    for start in range(n):
        tank = 0
        ok = True
        for step in range(n):
            i = (start + step) % n
            tank += gas[i] - cost[i]
            if tank < 0:
                ok = False
                break
        if ok:
            return start
    return -1`,
    },
    optimal: {
      title: { uz: "Prefix balansni qayta o'rnatish (Greedy)", ru: "Сброс старта при отрицательном баке", en: "Single-Pass Tank Reset" },
      summary: { uz: "Umumiy balans `total` va joriy `tank` ni yuritamiz; `tank < 0` bo'lsa `start = i + 1` va `tank = 0`.", ru: "Поддерживаем общий `total` и текущий `tank`; при `tank < 0` переносим старт на `i + 1`.", en: "Track overall surplus `total` and running `tank`; reset `start = i + 1` whenever `tank < 0`." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Bitta o'tish va 3 ta butun o'zgaruvchi.", ru: "Один проход и три целочисленные переменные.", en: "One linear pass with constant space." },
      code: `def can_complete_circuit(gas, cost):
    total = 0
    tank = 0
    start = 0
    for i in range(len(gas)):
        diff = gas[i] - cost[i]
        total += diff
        tank += diff
        if tank < 0:
            start = i + 1
            tank = 0
    return start if total >= 0 else -1`,
    },
    edgeCases: [
      { uz: "Yagona stansiya: `gas[0] >= cost[0]` bo'lsa `0`, aks holda `-1`.", ru: "Одна станция: `0` при `gas[0] >= cost[0]`, иначе `-1`.", en: "Single station returns `0` if self-sustaining, else `-1`." },
      { uz: "`total == 0` bo'lsa ham aylanma yo'l mumkin bo'ladi.", ru: "При `total == 0` полный круг всё равно возможен.", en: "Exact zero net surplus (`total == 0`) still succeeds." },
    ],
    commonMistakes: [
      { uz: "`total >= 0` o'rniga `total > 0` tekshirish.", ru: "Проверка `total > 0` вместо `total >= 0`.", en: "Rejecting `total == 0` where exact break-even tours work." },
      { uz: "`tank < 0` bo'lganda `start += 1` qilib qo'yish (`i + 1` o'rniga).", ru: "Увеличение `start += 1` вместо `start = i + 1`.", en: "Incrementing `start += 1` instead of jumping past the failing index `i + 1`." },
    ],
    relatedSlugs: ["jump-game-min-steps", "lemonade-change-check"],
  },
  "generate-unique-subsets": {
    slug: "generate-unique-subsets",
    intuition: {
      uz: "Sonlarni saralab, `path` ni har bir rekursiya kirishida nusxa qilib (`path[:]`) saqlasak, natija tabiiy ravishda leksikografik tartibda chiqadi.",
      ru: "После сортировки `nums` добавление копии `path[:]` на каждом входе в рекурсию автоматически даёт лексикографический порядок.",
      en: "Sorting `nums` first and recording `path[:]` on entering each DFS frame generates all subsets in exact lexicographical order.",
    },
    bruteForce: {
      title: { uz: "Bitmask orqali barcha qism to'plamlar", ru: "Перебор через битовые маски", en: "Bitmask Enumeration + Sort" },
      summary: { uz: "`0` dan `2^n - 1` gacha har bir maska bo'yicha to'plam tuzamiz va oxirida leksikografik saralaymiz.", ru: "Перебираем все маски от `0` до `2^n - 1`, затем сортируем список подмножеств.", en: "Build every subset from bitmasks `0..(1<<n)-1`, then sort the outer list." },
      timeComplexity: "O(n * 2^n + 2^n log 2^n)",
      spaceComplexity: "O(n * 2^n)",
      complexityNote: { uz: "Natijani qayta saralash tufayli qo'shimcha faktor qo'shiladi.", ru: "Дополнительная сортировка всех подмножеств в конце.", en: "Extra outer sort cost beyond generating `2^n` subsets." },
      code: `def all_subsets(nums):
    arr = sorted(nums)
    n = len(arr)
    res = []
    for mask in range(1 << n):
        sub = [arr[i] for i in range(n) if mask & (1 << i)]
        res.append(sub)
    res.sort()
    return res`,
    },
    optimal: {
      title: { uz: "Backtracking (DFS preorder)", ru: "Backtracking (DFS)", en: "Preorder Backtracking" },
      summary: { uz: "`start` indeksidan boshlab elementni qo'shamiz, rekursiv davom etamiz va qaytishda `pop()` qilamiz.", ru: "Начиная с `start`, добавляем элемент, углубляемся и откатываем через `pop()`.", en: "Choose each element from `start`, recurse with `i + 1`, then undo with `pop()`." },
      timeComplexity: "O(n * 2^n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Chiqish ro'yxatidan tashqari faqat `O(n)` rekursiya steki.", ru: "Кроме ответа требуется лишь `O(n)` стека рекурсии.", en: "Auxiliary stack depth is `O(n)`; no final outer sort needed." },
      code: `def all_subsets(nums):
    arr = sorted(nums)
    res = []
    path = []

    def dfs(start):
        res.append(path[:])
        for i in range(start, len(arr)):
            path.append(arr[i])
            dfs(i + 1)
            path.pop()

    dfs(0)
    return res`,
    },
    edgeCases: [
      { uz: "Bo'sh massiv `[]` uchun `[[]]` (bitta bo'sh qism to'plam) qaytadi.", ru: "Для `[]` ответом является `[[]]`.", en: "Empty input returns `[[]]`, the single empty subset." },
      { uz: "Saralanmagan yoki manfiy sonli kirish (`[3, 1]` -> `[[],[1],[1,3],[3]]`).", ru: "Неотсортированный и отрицательный ввод должен быть отсортирован заранее.", en: "Unsorted or negative elements must be sorted before recursing." },
    ],
    commonMistakes: [
      { uz: "`res.append(path[:])` o'rniga `res.append(path)` yozib, hamma natijalar bo'sh bo'lib qolishi.", ru: "Добавление ссылки `path` вместо копии `path[:]`.", en: "Appending mutable `path` directly so all saved entries become empty." },
      { uz: "Kirish `nums` ni saralamaslik oqibatida leksikografik tartib buzilishi.", ru: "Пропуск сортировки `nums`, нарушающий требуемый порядок вывода.", en: "Forgetting to sort `nums`, violating inner and outer ordering." },
    ],
    relatedSlugs: ["combination-sum-targets", "n-queens-count"],
  },
  "combination-sum-targets": {
    slug: "combination-sum-targets",
    intuition: {
      uz: "Sonlarni takroran ishlatish mumkin bo'lgani uchun keyingi rekursiyaga `i + 1` emas `i` uzatamiz. Saralangan ro'yxatda `cand > rem` bo'lsa `break` bilan butun shoxni kesamiz.",
      ru: "Поскольку числа можно брать повторно, передаём `i`, а не `i + 1`. После сортировки условие `cand > rem` позволяет сразу сделать `break`.",
      en: "Pass `i` (not `i + 1`) to reuse candidates, and stop the loop early (`break`) once `candidates[i] > rem` after sorting.",
    },
    bruteForce: {
      title: { uz: "Kesishsiz (no pruning) backtracking", ru: "Backtracking без отсечения", en: "Unpruned Backtracking" },
      summary: { uz: "`rem < 0` bo'lganda qaytadi, ammo barcha nomzodlarni `break` qilmasdan tekshiradi.", ru: "Отсекает только `rem < 0`, но не прерывает цикл на отсортированном списке.", en: "Checks every candidate while recursing and only stops after `rem` turns negative." },
      timeComplexity: "O(k^(target / min_c))",
      spaceComplexity: "O(target / min_c)",
      complexityNote: { uz: "Katta sonlarda ortiqcha rekursiya chaqiruvlari ko'payadi.", ru: "Больше лишних рекурсивных вызовов.", en: "Generates extra recursive frames that immediately overshoot." },
      code: `def find_combinations(candidates, target):
    arr = sorted(candidates)
    res = []
    path = []

    def dfs(start, rem):
        if rem == 0:
            res.append(path[:])
            return
        if rem < 0:
            return
        for i in range(start, len(arr)):
            path.append(arr[i])
            dfs(i, rem - arr[i])
            path.pop()

    dfs(0, target)
    return res`,
    },
    optimal: {
      title: { uz: "Saralash va erta kesishli Backtracking", ru: "Backtracking с ранним отсечением", en: "Sorted Pruning Backtracking" },
      summary: { uz: "`arr` saralangan bo'lgani uchun `arr[i] > rem` bo'lishi bilanoq `break` qilib, qolgan barcha kattaroq sonlarni tashlab yuboramiz.", ru: "Как только `arr[i] > rem`, делаем `break`, отсекая все большие элементы.", en: "Break immediately once `arr[i] > rem` because all remaining sorted candidates also exceed `rem`." },
      timeComplexity: "O(k^(target / min_c))",
      spaceComplexity: "O(target / min_c)",
      complexityNote: { uz: "Kesish (pruning) qidiruv daraxtini sezilarli qisqartiradi.", ru: "Ранний `break` существенно сокращает дерево перебора.", en: "Early pruning cuts dead subtrees before entering recursion." },
      code: `def find_combinations(candidates, target):
    arr = sorted(candidates)
    res = []
    path = []

    def dfs(start, rem):
        if rem == 0:
            res.append(path[:])
            return
        for i in range(start, len(arr)):
            c = arr[i]
            if c > rem:
                break
            path.append(c)
            dfs(i, rem - c)
            path.pop()

    dfs(0, target)
    return res`,
    },
    edgeCases: [
      { uz: "`target == 0` uchun bitta bo'sh kombinatsiya `[[]]` qaytadi.", ru: "При `target == 0` возвращается `[[]]`.", en: "Target `0` returns `[[]]` (the empty combination)." },
      { uz: "Hech qanday kombinatsiya topilmasa `[]` qaytadi.", ru: "Если сумма недостижима, возвращается `[]`.", en: "Impossible target returns `[]`." },
    ],
    commonMistakes: [
      { uz: "`dfs(i, ...)` o'rniga `dfs(i + 1, ...)` yozib, sonni qayta ishlatishni yo'qotib qo'yish.", ru: "Передача `i + 1` вместо `i`, запрещающая повторное использование числа.", en: "Recursing with `i + 1` instead of `i`, missing repeated candidates." },
      { uz: "`start = 0` bilan har safar boshidan boshlab, `[2,3]` va `[3,2]` dublikatlarini yaratish.", ru: "Старт цикла с `0`, порождающий перестановки `[2,3]` и `[3,2]`.", en: "Looping from `0` instead of `start`, producing duplicate permutations." },
    ],
    relatedSlugs: ["generate-unique-subsets", "n-queens-count"],
  },
  "n-queens-count": {
    slug: "n-queens-count",
    intuition: {
      uz: "Har bir satrga bittadan malika qo'yamiz. Bir diagonalda `r - c`, qarshi diagonalda esa `r + c` qiymati hamma kataklar uchun bir xil bo'ladi.",
      ru: "Ставим по одному ферзю на строку. На главной диагонали постоянно `r - c`, на побочной — `r + c`.",
      en: "Place one queen per row and check conflicts in `O(1)` using column, main-diagonal (`r - c`), and anti-diagonal (`r + c`) sets.",
    },
    bruteForce: {
      title: { uz: "Joylashtirilgan malikalarni tekshirish", ru: "Проверка конфликтов по списку ферзей", en: "Scan Placed Queens Backtracking" },
      summary: { uz: "Har bir yangi katak uchun oldingi barcha malikalar bilan ustun va diagonal kesishishini tekshiramiz.", ru: "Для каждой новой клетки проходим по всем ранее поставленным ферзям.", en: "For each candidate cell, scan all previously placed queens for column or diagonal clashes." },
      timeComplexity: "O(n! * n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Har bir sinov `O(n)` vaqt oladi.", ru: "Каждая проверка конфликта стоит `O(n)`.", en: "Linear conflict check per candidate column." },
      code: `def count_n_queens(n):
    placed = []
    count = 0

    def safe(r, c):
        for pr, pc in placed:
            if pc == c or abs(pr - r) == abs(pc - c):
                return False
        return True

    def dfs(r):
        nonlocal count
        if r == n:
            count += 1
            return
        for c in range(n):
            if safe(r, c):
                placed.append((r, c))
                dfs(r + 1)
                placed.pop()

    dfs(0)
    return count`,
    },
    optimal: {
      title: { uz: "O(1) band to'plamlar (cols / diag)", ru: "Отслеживание линий за O(1)", en: "O(1) Conflict-Set Backtracking" },
      summary: { uz: "`cols`, `diag1 (r - c)` va `diag2 (r + c)` to'plamlari orqali xavfsizlikni darhol tekshiramiz.", ru: "Множества `cols`, `r - c` и `r + c` проверяют атаку за константное время.", en: "Constant-time lookups on `cols`, `d1` (`r - c`), and `d2` (`r + c`) eliminate the inner conflict scan." },
      timeComplexity: "O(n!)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Har bir qadamda O(1) tekshiruv va O(n) xotira.", ru: "Проверка за O(1) и линейная память.", en: "O(1) attack checks with linear recursion depth." },
      code: `def count_n_queens(n):
    cols = set()
    d1 = set()
    d2 = set()
    total = 0

    def dfs(r):
        nonlocal total
        if r == n:
            total += 1
            return
        for c in range(n):
            if c in cols or (r - c) in d1 or (r + c) in d2:
                continue
            cols.add(c)
            d1.add(r - c)
            d2.add(r + c)
            dfs(r + 1)
            cols.remove(c)
            d1.remove(r - c)
            d2.remove(r + c)

    dfs(0)
    return total`,
    },
    edgeCases: [
      { uz: "`n == 1` -> `1`, lekin `n == 2` va `n == 3` -> `0`.", ru: "Для `n == 1` ответ `1`, для `n == 2` и `n == 3` — `0`.", en: "`n = 1` has `1` solution; `n = 2` and `n = 3` have `0`." },
      { uz: "Klassik `n == 8` uchun aniq `92` ta usul mavjud.", ru: "Классическая задача `n == 8` имеет ровно `92` решения.", en: "Classic 8-queens yields exactly `92` solutions." },
    ],
    commonMistakes: [
      { uz: "Rekursiyadan qaytganda `cols`, `d1`, `d2` dan elementlarni o'chirishni (undo) unutish.", ru: "Забыть удалить столбец и диагонали при откате (backtrack).", en: "Forgetting to remove column and diagonal marks during backtracking." },
      { uz: "Diagonallarni noto'g'ri kalit bilan belgilash (`r - c` va `r + c` o'rniga).", ru: "Неверная формула диагонали вместо `r - c` и `r + c`.", en: "Using `abs(r - c)` instead of signed `r - c` (colliding distinct diagonals)." },
    ],
    relatedSlugs: ["combination-sum-targets", "generate-unique-subsets"],
  },
};
