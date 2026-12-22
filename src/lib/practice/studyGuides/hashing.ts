import type { ProblemStudyGuide } from "./types";

export const HASHING_STUDY_GUIDES: Record<string, ProblemStudyGuide> = {
  "check-anagram-pair": {
    slug: "check-anagram-pair",
    intuition: {
      uz: "Ikki satr anagramma bo'lishi uchun uzunliklari teng va har bir belgining chastotasi aynan bir xil bo'lishi kerak. `Counter` bu tekshiruvni `O(n)` vaqtda bajaradi.",
      ru: "Две строки являются анаграммами, когда совпадают их длины и частота каждого символа. `Counter` проверяет это за `O(n)`.",
      en: "Two strings are anagrams iff they have the same length and identical character frequencies, checked in `O(n)` with `Counter`.",
    },
    bruteForce: {
      title: { uz: "Saralab solishtirish", ru: "Сравнение после сортировки", en: "Sort and Compare" },
      summary: { uz: "`sorted(a) == sorted(b)` shartini tekshiramiz.", ru: "Проверяем `sorted(a) == sorted(b)`.", en: "Check `sorted(a) == sorted(b)`." },
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Qisqa, ammo saralash ortiqcha.", ru: "Кратко, но сортировка медленнее подсчёта частот.", en: "Concise but slower asymptotically than frequency counting." },
      code: `def are_anagrams(a, b):
    return sorted(a) == sorted(b)`,
    },
    optimal: {
      title: { uz: "Chastota xaritasi (`Counter`)", ru: "Таблица частот (`Counter`)", en: "Frequency Map Equality" },
      summary: { uz: "Uzunliklar tengligini tekshirib, `Counter(a) == Counter(b)` natijasini qaytaramiz.", ru: "Проверяем длины и сравниваем `Counter(a) == Counter(b)`.", en: "Check equal lengths first, then compare `Counter(a) == Counter(b)`." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(k)",
      complexityNote: { uz: "`k` — noyob belgilar soni.", ru: "`k` — число уникальных символов.", en: "`k` is the number of distinct characters." },
      code: `from collections import Counter

def are_anagrams(a, b):
    return len(a) == len(b) and Counter(a) == Counter(b)`,
    },
    edgeCases: [
      { uz: "Bo'sh satrlar (`\"\"`, `\"\"`) -> `True`; har xil uzunlik -> `False`.", ru: "Пустые строки -> `True`; разные длины -> `False`.", en: "Empty strings return `True`; unequal lengths return `False`." },
      { uz: "Katta-kichik harflar farqlanadi (`\"Algo\"` vs `\"algo\"` -> `False`).", ru: "Регистр важен (`\"Algo\"` vs `\"algo\"` -> `False`).", en: "Comparison is case-sensitive (`\"Algo\"` vs `\"algo\"` -> `False`)." },
    ],
    commonMistakes: [
      { uz: "`set(a) == set(b)` ishlatish takrorlanishlar sonini e'tiborsiz qoldiradi (`\"aacc\"` vs `\"ccac\"`).", ru: "Сравнение множеств теряет кратность (`\"aacc\"` vs `\"ccac\"`).", en: "Comparing sets ignores multiplicities (`\"aacc\"` vs `\"ccac\"`)." },
      { uz: "Belgilarning registrini kichik harfga tushirib yuborish.", ru: "Лишнее приведение к нижнему регистру.", en: "Calling `.lower()` breaks case-sensitive matching." },
    ],
    relatedSlugs: ["group-anagram-counts", "isomorphic-cipher-check"],
  },
  "has-duplicate-ticket": {
    slug: "has-duplicate-ticket",
    intuition: {
      uz: "Ko'rilgan ID larni `set` da saqlab borsak, har bir elementni `O(1)` vaqtda tekshiramiz va birinchi dublikatda darhol `True` qaytaramiz.",
      ru: "Храним просмотренные ID во множестве `set`: проверка занимает `O(1)`, и при первом дубликате сразу возвращаем `True`.",
      en: "Store seen IDs in a `set` for `O(1)` membership lookup and exit early on the first duplicate.",
    },
    bruteForce: {
      title: { uz: "Ichma-ich juftlik tekshiruvi", ru: "Перебор всех пар", en: "Nested Pair Comparison" },
      summary: { uz: "Barcha `i < j` juftliklarni solishtiramiz.", ru: "Сравниваем каждую пару `i < j`.", en: "Compare every pair `(i, j)` with `i < j`." },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Katta ro'yxatlarda (`n = 2000..10^4`) sekin.", ru: "Медленно на больших списках.", en: "Quadratic time on large lists." },
      code: `def has_duplicate_ticket(tickets):
    n = len(tickets)
    for i in range(n):
        for j in range(i + 1, n):
            if tickets[i] == tickets[j]:
                return True
    return False`,
    },
    optimal: {
      title: { uz: "Hash set bilan erta chiqish", ru: "Множество с ранним выходом", en: "Hash Set with Early Exit" },
      summary: { uz: "`x in seen` bo'lsa `True`, aks holda `seen.add(x)`.", ru: "Если `x in seen` — возвращаем `True`, иначе добавляем в `seen`.", en: "Return `True` as soon as `x in seen`, else add `x`." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "O'rtacha chiziqli vaqt va birinchi dublikatda darhol to'xtaydi.", ru: "Линейное время с немедленной остановкой на дубликате.", en: "Linear time with immediate early exit." },
      code: `def has_duplicate_ticket(tickets):
    seen = set()
    for x in tickets:
        if x in seen:
            return True
        seen.add(x)
    return False`,
    },
    edgeCases: [
      { uz: "Bo'sh (`[]`) va bitta elementli (`[7]`) ro'yxatlar `False` qaytaradi.", ru: "Пустой список и один элемент дают `False`.", en: "Empty and single-element lists return `False`." },
      { uz: "Nol (`[0, 0]`) va manfiy ID lar to'g'ri ishlashi kerak.", ru: "Нули и отрицательные числа обрабатываются так же.", en: "Zeros and negative IDs work identically." },
    ],
    commonMistakes: [
      { uz: "`seen` uchun `list` ishlatish `x in seen` amalini `O(n)` qilib qo'yadi (`O(n²)`).", ru: "Хранение `seen` в списке делает проверку `in` квадратичной.", en: "Using a `list` instead of a `set` turns membership checks into `O(n²)`." },
      { uz: "Elementni `seen` ga tekshirishdan oldin qo'shish har doim `True` beradi.", ru: "Добавление элемента в `seen` до проверки.", en: "Adding `x` to `seen` before checking membership." },
    ],
    relatedSlugs: ["shared-unique-elements", "first-unique-char"],
  },
  "shared-unique-elements": {
    slug: "shared-unique-elements",
    intuition: {
      uz: "Ikkala ro'yxatni `set` ga aylantirib, kesishmani (`&`) olamiz va yakuniy tartib uchun `sorted(...)` bilan qaytaramiz.",
      ru: "Преобразуем оба списка во множества, берём пересечение (`&`) и сортируем результат.",
      en: "Convert both lists to sets, take their intersection (`&`), and sort for deterministic output.",
    },
    bruteForce: {
      title: { uz: "Qo'lda tekshirib dublikatlarni olib tashlash", ru: "Перебор с проверкой принадлежности", en: "Membership Scan + Dedup" },
      summary: { uz: "Har bir `x in a` uchun `x in b` ni tekshirib `res` setga qo'shamiz.", ru: "Проверяем `x in b` линейным поиском для каждого элемента `a`.", en: "Scan `b` for each element of `a`, storing matches in a set." },
      timeComplexity: "O(n · m)",
      spaceComplexity: "O(min(n, m))",
      complexityNote: { uz: "Katta ro'yxatlarda kvadratik.", ru: "Квадратично при больших входах.", en: "Quadratic when both lists are large." },
      code: `def shared_unique(a, b):
    res = set()
    for x in a:
        if x in b:
            res.add(x)
    return sorted(res)`,
    },
    optimal: {
      title: { uz: "To'plamlar kesishmasi (`set & set`)", ru: "Пересечение множеств (`set & set`)", en: "Set Intersection + Sort" },
      summary: { uz: "`sorted(set(a) & set(b))` kesishmani tez va dublikatsiz beradi.", ru: "`sorted(set(a) & set(b))` быстро находит уникальные общие элементы.", en: "Compute `sorted(set(a) & set(b))` directly." },
      timeComplexity: "O(n + m + k log k)",
      spaceComplexity: "O(n + m)",
      complexityNote: { uz: "`k` — umumiy noyob elementlar soni.", ru: "`k` — число общих уникальных элементов.", en: "`k` is the intersection size." },
      code: `def shared_unique(a, b):
    return sorted(set(a) & set(b))`,
    },
    edgeCases: [
      { uz: "Ro'yxatlardan biri yoki ikkalasi bo'sh bo'lsa `[]`.", ru: "Если хотя бы один список пуст — `[]`.", en: "Empty input yields `[]`." },
      { uz: "Dublikatlar (`[2, 2, 2]` va `[2, 2]` -> `[2]`) va manfiy sonlar.", ru: "Дубликаты и отрицательные числа.", en: "Duplicates and negative integers." },
    ],
    commonMistakes: [
      { uz: "Natijani saralamasdan `list(set(a) & set(b))` qaytarish.", ru: "Возвращать неотсортированный `list(set(...))`.", en: "Returning an unsorted set conversion." },
      { uz: "Dublikatlarni olib tashlamay qoldirish.", ru: "Не убирать повторяющиеся общие элементы.", en: "Preserving duplicates instead of unique values." },
    ],
    relatedSlugs: ["has-duplicate-ticket", "merge-sorted-ledgers"],
  },
  "single-unpaired-badge": {
    slug: "single-unpaired-badge",
    intuition: {
      uz: "Chastota lug'atida soni `1` ga teng kalitni topish mumkin. Yana ham ixcham yechim: `x ^ x = 0` va `x ^ 0 = x` xossasiga ko'ra barcha elementlarni XOR qilish `O(1)` xotira oladi.",
      ru: "Можно найти ключ с частотой `1`, либо воспользоваться XOR: `x ^ x = 0` и `x ^ 0 = x` оставляют единственный непарный элемент за `O(1)` памяти.",
      en: "A frequency map finds the count-1 key in `O(n)` space; XORing every value cancels all pairs (`x ^ x == 0`) in `O(1)` space.",
    },
    bruteForce: {
      title: { uz: "Chastota lug'ati (`Counter`)", ru: "Словарь частот (`Counter`)", en: "Frequency Counter" },
      summary: { uz: "Har bir ID necha marta uchrashini sanab, `count == 1` ni qaytaramiz.", ru: "Считаем частоты и возвращаем ID с частотой `1`.", en: "Count occurrences and return the key with count `1`." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Juft bo'lmagan sonlar ko'p bo'lsa ham ishlaydi.", ru: "Обобщается и на случай нескольких непарных элементов.", en: "Uses `O(n)` space and generalizes cleanly." },
      code: `from collections import Counter

def find_single_badge(badges):
    counts = Counter(badges)
    for badge, cnt in counts.items():
        if cnt == 1:
            return badge`,
    },
    optimal: {
      title: { uz: "Bitli XOR yig'indisi (O(n), O(1))", ru: "Побитовый XOR (O(n), O(1))", en: "Bitwise XOR Fold" },
      summary: { uz: "Barcha juft elementlar o'zaro `0` ga aylanib, yolg'iz ID qoladi.", ru: "Все парные числа взаимно уничтожаются, остаётся одиночный ID.", en: "All paired IDs cancel each other out, leaving only the unique ID." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Python'da manfiy butun sonlar bilan ham to'g'ri ishlaydi.", ru: "В Python корректно работает и с отрицательными числами.", en: "Handles negative integers cleanly in Python." },
      code: `def find_single_badge(badges):
    acc = 0
    for x in badges:
        acc ^= x
    return acc`,
    },
    edgeCases: [
      { uz: "Yagona element `[9]` -> `9` va `0` bo'lgan holat `[0, 5, 5]` -> `0`.", ru: "Один элемент `[9]` и случай, когда ответ `0`.", en: "Single element `[9]` and answer `0` (`[0, 5, 5]`)." },
      { uz: "Hammasi manfiy (`[-2, -2, -9]` -> `-9`).", ru: "Все элементы отрицательные (`[-2, -2, -9]`).", en: "All-negative lists (`[-2, -2, -9] -> -9`)." },
    ],
    commonMistakes: [
      { uz: "Qidiruvda `badges.count(x) == 1` yozish `O(n²)` vaqt oladi.", ru: "Вызов `badges.count(x)` внутри цикла даёт `O(n²)`.", en: "Calling `badges.count(x)` inside a loop degrades to `O(n²)`." },
      { uz: "XOR natijasini `0` bilan solishtirib `None` qaytarib yuborish (`0` ham haqiqiy ID bo'lishi mumkin).", ru: "Считать `0` признаком отсутствия ответа.", en: "Treating `0` as falsy/not-found breaks when `0` is the unpaired badge." },
    ],
    relatedSlugs: ["missing-parcel-id", "first-unique-char"],
  },
  "longest-consecutive-run": {
    slug: "longest-consecutive-run",
    intuition: {
      uz: "Barcha sonlarni `set` ga joylaymiz. Faqat `x - 1 not in num_set` bo'lgan elementlardan (zanjirning haqiqiy boshidan!) `x + 1, x + 2, ...` sanaymiz. Shunda har bir son ko'pi bilan ikki marta ko'riladi.",
      ru: "Помещаем все числа во множество. Запускаем подсчёт `x, x+1, ...` только если `x - 1` отсутствует во множестве (это начало цепочки). Итоговое время — `O(n)`.",
      en: "Put all values in a `set`, and only count upward from true sequence starts (`x - 1 not in num_set`). Every number is visited at most twice overall.",
    },
    bruteForce: {
      title: { uz: "Saralab ketma-ket yurish", ru: "Сортировка и линейный проход", en: "Sort Unique Values" },
      summary: { uz: "Noyob sonlarni saralab, `nums[i] == nums[i-1] + 1` seriyasini topamiz.", ru: "Сортируем уникальные числа и считаем самую длинную серию `+1`.", en: "Sort unique values and measure the longest `+1` run." },
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Ishlaydi, ammo `O(n)` talabiga javob bermaydi.", ru: "Корректно, но медленнее требуемого `O(n)`.", en: "Works, though slower than the `O(n)` hash-set target." },
      code: `def longest_consecutive(nums):
    if not nums:
        return 0
    arr = sorted(set(nums))
    cur = best = 1
    for i in range(1, len(arr)):
        if arr[i] == arr[i - 1] + 1:
            cur += 1
            best = max(best, cur)
        else:
            cur = 1
    return best`,
    },
    optimal: {
      title: { uz: "Hash set boshlanish nuqtasi (`O(n)`)", ru: "Старт цепочек через множество (`O(n)`)", en: "Hash Set Sequence-Start Scan" },
      summary: { uz: "Har bir zanjir faqat o'zining eng kichik elementidan bir marta keziladi.", ru: "Каждая цепочка обходится ровно один раз от своего минимума.", en: "Iterate over `num_set` and expand only when `x - 1 not in num_set`." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "`num_set` bo'ylab yurish dublikatlarni qayta tekshirmaslikni ta'minlaydi.", ru: "Обход по множеству `num_set` исключает повторную обработку дубликатов.", en: "Iterating over `num_set` avoids redundant work on duplicates." },
      code: `def longest_consecutive(nums):
    num_set = set(nums)
    best = 0
    for x in num_set:
        if x - 1 not in num_set:
            y = x
            while y in num_set:
                y += 1
            if y - x > best:
                best = y - x
    return best`,
    },
    edgeCases: [
      { uz: "Bo'sh ro'yxat `[]` -> `0`, bitta element -> `1`, hammasi bir xil `[5, 5, 5]` -> `1`.", ru: "Пустой список -> `0`, дубликаты `[5, 5, 5]` -> `1`.", en: "Empty returns `0`; duplicates do not extend length (`[5, 5, 5]` -> `1`)." },
      { uz: "Manfiy sonlardan musbatga o'tish (`[-2, -1, 0, 1]` -> `4`).", ru: "Переход через ноль (`[-2, -1, 0, 1]` -> `4`).", en: "Sequences crossing zero (`[-2, -1, 0, 1]` -> `4`)." },
    ],
    commonMistakes: [
      { uz: "`x - 1 not in num_set` shartini unutish algoritmni `O(n²)` ga aylantiradi.", ru: "Без проверки `x - 1 not in num_set` алгоритм становится `O(n²)`.", en: "Omitting `if x - 1 not in num_set` degrades runtime to `O(n²)`." },
      { uz: "`num_set` o'rniga `nums` bo'ylab yurish ko'p dublikatli massivda vaqt sarfini oshiradi.", ru: "Итерация по `nums` вместо `num_set` заново считает дубликаты.", en: "Iterating over raw `nums` re-walks duplicate start values." },
    ],
    relatedSlugs: ["longest-upward-streak", "has-duplicate-ticket"],
  },
  "longest-balanced-binary": {
    slug: "longest-balanced-binary",
    intuition: {
      uz: "`0` ni `-1` deb, `1` ni `+1` deb qarasak, teng sondagi `0` va `1` lar yig'indisi `0` bo'lgan qism massivga aylanadi. Bir xil prefiks yig'indisi ikki marta uchrasa, ular orasidagi kesma muvozanatli bo'ladi.",
      ru: "Заменив `0` на `-1` и оставив `1` как `+1`, задача сводится к самому длинному отрезку с суммой `0`. Если префиксная сумма повторилась, отрезок между ними сбалансирован.",
      en: "Map `0 -> -1` and `1 -> +1`. Any subarray between two equal running sums has net balance `0`, meaning equal counts of `0` and `1`.",
    },
    bruteForce: {
      title: { uz: "Barcha qism massivlarni tekshirish", ru: "Перебор всех подмассивов", en: "Check Every Subarray" },
      summary: { uz: "Har bir `(i, j)` oralig'ida balans `0` ga teng ekanini sanaymiz.", ru: "Для каждой пары `(i, j)` отслеживаем разность нулей и единиц.", en: "Track running balance from every start index `i`." },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Katta `n = 10^4` da sekin.", ru: "Квадратично и медленно на больших входах.", en: "Quadratic time on large binary lists." },
      code: `def max_balanced_length(bits):
    best = 0
    n = len(bits)
    for i in range(n):
        bal = 0
        for j in range(i, n):
            bal += 1 if bits[j] == 1 else -1
            if bal == 0 and j - i + 1 > best:
                best = j - i + 1
    return best`,
    },
    optimal: {
      title: { uz: "Prefiks balans -> birinchi indeks xaritasi", ru: "Карта первого вхождения баланса", en: "First-Seen Prefix Balance Map" },
      summary: { uz: "`first = {0: -1}` bilan boshlab, balans takrorlanganda `i - first[bal]` uzunligini solishtiramiz.", ru: "Начинаем с `first = {0: -1}`; при повторе баланса обновляем максимум `i - first[bal]`.", en: "Seed `first = {0: -1}` and only record the earliest index for each balance so spans stay maximal." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Bitta chiziqli o'tish.", ru: "Один линейный проход.", en: "Single linear pass." },
      code: `def max_balanced_length(bits):
    first = {0: -1}
    bal = 0
    best = 0
    for i, b in enumerate(bits):
        bal += 1 if b == 1 else -1
        if bal in first:
            if i - first[bal] > best:
                best = i - first[bal]
        else:
            first[bal] = i
    return best`,
    },
    edgeCases: [
      { uz: "Bo'sh ro'yxat, bitta element `[1]` yoki hammasi bir xil `[0, 0, 0]` -> `0`.", ru: "Пустой список, `[1]` или `[0, 0, 0]` дают `0`.", en: "Empty, single-element, and monochromatic lists return `0`." },
      { uz: "Butun ro'yxat muvozanatli bo'lganda (`[1, 1, 0, 0]` -> `4`) `{0: -1}` boshlang'ich yozuvi zarur.", ru: "Для сбалансированного префикса (`[1, 1, 0, 0]`) необходима запись `{0: -1}`.", en: "Seeding `{0: -1}` is required when the balanced subarray starts at index `0`." },
    ],
    commonMistakes: [
      { uz: "Balans takrorlanganda `first[bal] = i` ni qayta yozish uzunlikni qisqartirib yuboradi.", ru: "Перезаписывать `first[bal]` при повторной встрече баланса.", en: "Overwriting `first[bal]` shortens future spans instead of keeping the earliest index." },
      { uz: "`first = {0: -1}` ni kiritmaslik `0`-indeksdan boshlangan javobni yo'qotadi.", ru: "Забыть начальное состояние `{0: -1}`.", en: "Forgetting `{0: -1}` misses subarrays starting at index `0`." },
    ],
    relatedSlugs: ["subarray-sum-equals-k", "equilibrium-district-index"],
  },
  "group-anagram-counts": {
    slug: "group-anagram-counts",
    intuition: {
      uz: "O'zaro anagramma bo'lgan barcha so'zlar bir xil kanonik kalitga (saralangan harflar satri yoki 26 talik chastota kortejiga) ega. Shu kalit bo'yicha hisoblagich yuritib maksimumini qaytaramiz.",
      ru: "Все слова-анаграммы имеют одинаковый канонический ключ (кортеж из 26 частот или отсортированную строку). Считаем размер каждой группы и берём максимум.",
      en: "Anagrams share the same canonical signature (a 26-letter count tuple or sorted characters). Count group sizes under that key and return the maximum.",
    },
    bruteForce: {
      title: { uz: "Saralangan so'z kaliti", ru: "Ключ из отсортированных букв", en: "Sorted-Word Key" },
      summary: { uz: "Har bir so'z uchun `tuple(sorted(w))` kalitini sanaymiz.", ru: "Группируем по ключу `\"\".join(sorted(w))`.", en: "Group by `\"\".join(sorted(w))`." },
      timeComplexity: "O(n · L log L)",
      spaceComplexity: "O(n · L)",
      complexityNote: { uz: "Sodda va ko'p holatlarda yetarli.", ru: "Очень просто и компактно.", en: "Simple and concise for moderate word lengths." },
      code: `from collections import defaultdict

def max_anagram_group_size(words):
    if not words:
        return 0
    groups = defaultdict(int)
    for w in words:
        key = "".join(sorted(w))
        groups[key] += 1
    return max(groups.values())`,
    },
    optimal: {
      title: { uz: "26 talik chastota korteji kaliti", ru: "Кортеж из 26 частот букв", en: "26-Bucket Frequency Tuple Key" },
      summary: { uz: "Har bir so'zni saralamasdan `O(L)` vaqtda chastota kortejiga aylantiramiz.", ru: "Строим кортеж частот букв `a..z` за `O(L)` без сортировки.", en: "Avoid sorting each word by building an immutable 26-count tuple in `O(L)` time." },
      timeComplexity: "O(n · L)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Uzun so'zlarda `L log L` o'rniga chiziqli `L`.", ru: "Линейно по длине слов `L`.", en: "Linear in total characters across all words." },
      code: `from collections import defaultdict

def max_anagram_group_size(words):
    if not words:
        return 0
    groups = defaultdict(int)
    base = ord("a")
    for w in words:
        counts = [0] * 26
        for ch in w:
            counts[ord(ch) - base] += 1
        groups[tuple(counts)] += 1
    return max(groups.values())`,
    },
    edgeCases: [
      { uz: "Bo'sh ro'yxat `[]` -> `0`; bo'sh satrlar `[\"\", \"\"]` -> `2`.", ru: "Пустой список -> `0`; пара пустых строк `[\"\", \"\"]` -> `2`.", en: "Empty list returns `0`; two empty strings group together (`2`)." },
      { uz: "Takroriy bir xil so'zlar bir guruhda sanaladi (`[\"ab\", \"ba\", \"ab\"]` -> `3`).", ru: "Одинаковые слова относятся к одной группе.", en: "Identical words belong to the same anagram group." },
    ],
    commonMistakes: [
      { uz: "Bo'sh ro'yxatda `max(groups.values())` `ValueError` beradi.", ru: "Вызов `max()` на пустом словаре вызывает `ValueError`.", en: "Calling `max(groups.values())` on an empty list raises `ValueError`." },
      { uz: "Lug'at kaliti sifatida `list` (`counts`) ishlatib `TypeError: unhashable type` olish.", ru: "Использование изменяемого `list` вместо `tuple` как ключа словаря.", en: "Using a mutable `list` instead of `tuple(counts)` as a dict key fails." },
    ],
    relatedSlugs: ["check-anagram-pair", "first-unique-char"],
  },
  "count-k-diff-pairs": {
    slug: "count-k-diff-pairs",
    intuition: {
      uz: "Chastota lug'ati `freq` bilan har bir noyob `x` ni bir marta tekshiramiz: `k > 0` bo'lsa `x + k in freq` yetarli, `k == 0` bo'lsa `freq[x] >= 2` bo'lishi shart.",
      ru: "С помощью словаря частот `freq` проверяем каждый уникальный `x`: при `k > 0` нужен `x + k in freq`, при `k == 0` нужно `freq[x] >= 2`.",
      en: "Count frequencies in `freq` and check each unique `x`: for `k > 0` require `x + k in freq`; for `k == 0` require `freq[x] >= 2`.",
    },
    bruteForce: {
      title: { uz: "Barcha indekslar juftligini `set` ga yig'ish", ru: "Перебор пар с дедупликацией во множестве", en: "All Pairs + Pair Set" },
      summary: { uz: "`i != j` bo'lib `nums[j] - nums[i] == k` bo'lgan qiymat juftliklarini to'plamda saqlaymiz.", ru: "Сохраняем уникальные пары `(nums[i], nums[j])` с разностью `k`.", en: "Collect distinct `(nums[i], nums[j])` pairs across all `i != j`." },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Katta ro'yxatlarda kvadratik.", ru: "Медленно на больших входах.", en: "Quadratic time on large lists." },
      code: `def count_distinct_k_diff_pairs(nums, k):
    if k < 0:
        return 0
    pairs = set()
    n = len(nums)
    for i in range(n):
        for j in range(n):
            if i != j and nums[j] - nums[i] == k:
                pairs.add((nums[i], nums[j]))
    return len(pairs)`,
    },
    optimal: {
      title: { uz: "Chastota xaritasi bo'yicha bir martalik tekshiruv", ru: "Один проход по словарю частот", en: "Unique Frequency Lookup" },
      summary: { uz: "`k < 0` -> `0`; aks holda har bir noyob kalit uchun `O(1)` tekshiruv.", ru: "При `k < 0` ответ `0`; иначе проверяем каждый уникальный ключ за `O(1)`.", en: "Return `0` if `k < 0`; otherwise check `freq` keys once in `O(n)` time." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Noyob juftliklar sonini dublikatsiz to'g'ri sanaydi.", ru: "Гарантирует отсутствие дублирующихся пар.", en: "Naturally counts unique value pairs with no duplicate pair set." },
      code: `from collections import Counter

def count_distinct_k_diff_pairs(nums, k):
    if k < 0:
        return 0
    freq = Counter(nums)
    count = 0
    for x, cnt in freq.items():
        if k == 0:
            if cnt >= 2:
                count += 1
        elif x + k in freq:
            count += 1
    return count`,
    },
    edgeCases: [
      { uz: "`k < 0` bo'lsa `b - a == k` manfiy farq uchun shart bo'yicha `0` (lekin juftlik tartibi `b - a == k` ga qat'iy!).", ru: "При `k < 0` по условию возвращается `0`.", en: "Negative `k` returns `0`." },
      { uz: "`k == 0` da element kamida `2` marta uchrashi kerak (`[1, 2, 3]` -> `0`, `[1, 1, 1]` -> `1`).", ru: "При `k == 0` элемент должен встречаться не менее 2 раз.", en: "When `k == 0`, only values with frequency `>= 2` form a pair." },
    ],
    commonMistakes: [
      { uz: "`k == 0` holatni alohida ajratmaslik har bir yolg'iz elementni o'zi bilan juftlab qo'yadi.", ru: "Не проверять `cnt >= 2` при `k == 0`.", en: "Failing to check `cnt >= 2` when `k == 0` pairs elements with themselves." },
      { uz: "Ham `x + k`, ham `x - k` ni sanash har bir juftlikni ikki marta hisoblaydi.", ru: "Проверять одновременно `x + k` и `x - k`, удваивая ответ.", en: "Checking both `x + k` and `x - k` double-counts every pair." },
    ],
    relatedSlugs: ["two-sum-indices", "has-duplicate-ticket"],
  },
  "count-zero-sum-quads": {
    slug: "count-zero-sum-quads",
    intuition: {
      uz: "To'rtta ro'yxatni ikki juftlikka ajratamiz (meet-in-the-middle): `a[i] + b[j]` barcha yig'indilarining chastotasini `Counter` da saqlab, har bir `c[k] + d[l]` uchun `-(c[k] + d[l])` chastotasini qo'shamiz.",
      ru: "Делим четыре списка пополам (meet-in-the-middle): сохраняем частоты всех сумм `a[i] + b[j]`, а затем для каждой `c[k] + d[l]` прибавляем частоту `-(c[k] + d[l])`.",
      en: "Split the four lists in half (meet-in-the-middle): store counts of every `a[i] + b[j]`, then sum the frequencies of `-(c[k] + d[l])`.",
    },
    bruteForce: {
      title: { uz: "To'rtta ichma-ich sikl (`O(n⁴)`)", ru: "Четыре вложенных цикла (`O(n⁴)`)", en: "Four Nested Loops" },
      summary: { uz: "Barcha `(i, j, k, l)` kombinatsiyalarni bevosita tekshiramiz.", ru: "Проверяем все четвёрки индексов напрямую.", en: "Check every tuple `(i, j, k, l)` directly." },
      timeComplexity: "O(n⁴)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "`n = 20` da ham `160,000` iteratsiya, `n = 200` da esa mutlaqo imkonsiz.", ru: "При `n = 200` даёт `1.6e9` операций — слишком медленно.", en: "Explodes quickly as `n` grows." },
      code: `def count_four_sum_zero(a, b, c, d):
    total = 0
    for x in a:
        for y in b:
            for z in c:
                for w in d:
                    if x + y + z + w == 0:
                        total += 1
    return total`,
    },
    optimal: {
      title: { uz: "Meet-in-the-middle juftlik xaritasi (`O(n²)`)", ru: "Meet-in-the-middle хеширование (`O(n²)`)", en: "Meet-in-the-Middle Pair Hash" },
      summary: { uz: "`n⁴` ni `2 · n²` ga tushiramiz — `n = 200` uchun atigi `80,000` amal!", ru: "Снижаем сложность с `O(n⁴)` до `O(n²)`!", en: "Reduces `O(n⁴)` to `O(n²)` time and `O(n²)` space." },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(n²)",
      complexityNote: { uz: "`n = 20` da barcha nollar uchun `160000` ni ham sanoqli millisekundda beradi.", ru: "Мгновенно считает даже все комбинации нулей при `n = 20`.", en: "Computes exact tuple counts including duplicates in milliseconds." },
      code: `from collections import Counter

def count_four_sum_zero(a, b, c, d):
    ab_sums = Counter(x + y for x in a for y in b)
    total = 0
    for z in c:
        for w in d:
            total += ab_sums.get(-(z + w), 0)
    return total`,
    },
    edgeCases: [
      { uz: "Bo'sh ro'yxatlar `[]` -> `0`; barcha nollar (`n = 20`) -> `20^4 = 160000`.", ru: "Пустые списки -> `0`; все нули при `n = 20` -> `160000`.", en: "Empty lists yield `0`; all zeros of length `20` yield `160000`." },
      { uz: "Bir xil yig'indi turli `(i, j)` lardan kelishi mumkin — `set` emas, `Counter` ishlating!", ru: "Одна и та же сумма может получаться несколькими парами — используйте `Counter`, а не `set`!", en: "Multiple `(i, j)` pairs can yield the same sum; store counts, never a `set`." },
    ],
    commonMistakes: [
      { uz: "`ab_sums` ni `set` sifatida saqlash takroriy yig'indilarni yo'qotib qo'yadi.", ru: "Хранение сумм `a + b` во множестве теряет кратность.", en: "Using a `set` instead of a frequency map undercounts duplicate sums." },
      { uz: "Indekslar o'rniga qiymatlar to'plamini deduplikatsiya qilib yuborish.", ru: "Считать только уникальные значения вместо четвёрок индексов.", en: "Deduplicating value tuples instead of counting index tuples." },
    ],
    relatedSlugs: ["two-sum-indices", "subarray-sum-equals-k"],
  },
};
