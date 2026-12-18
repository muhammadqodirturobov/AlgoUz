import type { LocalizedText } from "@/lib/practice/types";

export const PROBLEM_HINTS: Record<string, LocalizedText[]> = {
  "sum-of-positives": [
    {
      uz: "Ro'yxatdagi har bir sonni tekshirib, faqat `0` dan katta (`x > 0`) elementlarni ajratib olishingiz kerak.",
      ru: "Нужно проверить каждый элемент списка и учитывать только числа строго больше `0` (`x > 0`).",
      en: "Inspect each number in the list and include only values strictly greater than `0` (`x > 0`).",
    },
    {
      uz: "Bitta `for` sikli va yig'indini saqlaydigan akkumulyator o'zgaruvchisi (`total = 0`) yetarli — qo'shimcha xotira kerak emas.",
      ru: "Достаточно одного цикла `for` и переменной-накопителя (`total = 0`) без дополнительной памяти.",
      en: "A single `for` loop with an accumulator variable (`total = 0`) solves this in `O(n)` time and `O(1)` space.",
    },
    {
      uz: "Agar ro'yxat bo'sh bo'lsa yoki barcha sonlar manfiy/nol bo'lsa, `total` boshlang'ich `0` qiymatida qoladi va aynan `0` qaytadi.",
      ru: "Если список пуст или все числа неположительные, `total` останется равным `0` и функция корректно вернёт `0`.",
      en: "If the list is empty or contains no positive numbers, `total` stays at `0`, handling edge cases automatically.",
    },
  ],
  "count-vowels": [
    {
      uz: "Unli harflar katta yoki kichik bo'lishi mumkin (`A` ham, `a` ham unli), shuning uchun harflarni bir xil registrga keltirish qulay.",
      ru: "Гласные могут быть как заглавными, так и строчными (`A` и `a`), поэтому удобно привести символы к одному регистру.",
      en: "Vowels can be uppercase or lowercase (`A` and `a`), so normalizing character case first simplifies checks.",
    },
    {
      uz: "Unli harflar to'plamini (`set(\"aeiou\")`) tuzib, satr bo'ylab har bir belgini `O(1)` vaqtda tekshiring.",
      ru: "Создайте множество гласных (`set(\"aeiou\")`) и проверяйте каждый символ строки за `O(1)`.",
      en: "Store the five lowercase vowels in a `set` (`{\"a\", \"e\", \"i\", \"o\", \"u\"}`) for `O(1)` membership lookup.",
    },
    {
      uz: "`s.lower()` bo'ylab yurib, belgi unlilar to'plamida bo'lsa hisoblagichni `1` ga oshiring.",
      ru: "Пройдитесь по `s.lower()` и увеличивайте счётчик на `1`, если символ входит во множество гласных.",
      en: "Iterate over `s.lower()` and increment a counter whenever the character is in your vowel set.",
    },
  ],
  "reverse-words-order": [
    {
      uz: "So'zlar orasida bir nechta bo'sh joy va satr boshida/oxirida ortiqcha bo'shliqlar bo'lishi mumkin.",
      ru: "Между словами может быть несколько пробелов, а также лишние пробелы в начале и конце строки.",
      en: "There can be leading, trailing, or multiple consecutive spaces between words that must not appear in the output.",
    },
    {
      uz: "Python'da argumentlarsiz `s.split()` barcha ortiqcha bo'shliqlarni avtomatik olib tashlab, faqat so'zlar ro'yxatini beradi.",
      ru: "В Python вызов `s.split()` без аргументов автоматически убирает лишние пробелы и возвращает список слов.",
      en: "In Python, calling `s.split()` with no arguments splits on any whitespace and discards empty tokens.",
    },
    {
      uz: "Olingan so'zlar ro'yxatini teskari aylantirib (`words[::-1]`), ularni bitta bo'sh joy bilan `\" \".join(...)` orqali birlashtiring.",
      ru: "Разверните список слов (`words[::-1]`) и объедините их одним пробелом через `\" \".join(...)`.",
      en: "Reverse the resulting word list (`words[::-1]`) and join the words with a single space using `\" \".join(...)`.",
    },
  ],
  "is-palindrome-clean": [
    {
      uz: "Tekshiruvdan oldin tinish belgilari va bo'sh joylarni e'tiborsiz qoldirish hamda katta-kichik harflarni tenglashtirish kerak.",
      ru: "Перед проверкой нужно игнорировать знаки препинания и пробелы, а также не учитывать регистр букв.",
      en: "Non-alphanumeric characters must be skipped and letter casing ignored before comparing characters.",
    },
    {
      uz: "Ikki ko'rsatkich (`left = 0`, `right = len(s) - 1`) usuli bilan satrni qo'shimcha nusxa yaratmasdan `O(1)` xotirada tekshirish mumkin.",
      ru: "Метод двух указателей (`left = 0`, `right = len(s) - 1`) позволяет проверить палиндром за `O(1)` дополнительной памяти.",
      en: "Use two pointers (`left = 0`, `right = len(s) - 1`) moving inward to verify the palindrome in `O(1)` extra space.",
    },
    {
      uz: "Har bir qadamda `s[left].isalnum()` va `s[right].isalnum()` bo'lguncha ko'rsatkichlarni siljiting, so'ng `s[left].lower() != s[right].lower()` bo'lsa `False` qaytaring.",
      ru: "Сдвигайте указатели, пока `s[left].isalnum()` и `s[right].isalnum()` не станут истинными, затем сравните `s[left].lower()` и `s[right].lower()`.",
      en: "Advance `left` and `right` past non-alphanumeric characters using `.isalnum()`, then compare `.lower()` values.",
    },
  ],
  "first-unique-char": [
    {
      uz: "Biror belgi takrorlanmas ekanini bilish uchun avval satrdagi har bir belgi necha marta uchrashini sanab chiqish kerak.",
      ru: "Чтобы узнать, уникален ли символ, сначала нужно подсчитать частоту каждого символа во всей строке.",
      en: "To know whether a character is unique, you first need the frequency count of every character in `s`.",
    },
    {
      uz: "Belgilar chastotasini xesh-jadval (`dict` yoki `collections.Counter`) da saqlang — bu `O(n)` vaqt oladi.",
      ru: "Сохраните частоты символов в хеш-таблице (`dict` или `collections.Counter`) — это займёт `O(n)` времени.",
      en: "Build a frequency map (`dict` or `collections.Counter`) in a first pass over `s` (`O(n)` time).",
    },
    {
      uz: "Ikkinchi marta `enumerate(s)` bilan yurib, chastotasi `1` ga teng bo'lgan birinchi indeksni qaytaring; topilmasa `-1` qaytaring.",
      ru: "Во втором проходе через `enumerate(s)` верните первый индекс с частотой `1`; если такого нет, верните `-1`.",
      en: "Make a second pass with `enumerate(s)` and return the first index whose frequency is `1`, or `-1` if none exists.",
    },
  ],
  "two-sum-indices": [
    {
      uz: "Agar joriy son `num` bo'lsa, juftlik hosil qilish uchun oldingi elementlar orasida `target - num` qiymati bor-yo'qligini bilish kifoya.",
      ru: "Для текущего числа `num` достаточно проверить, встречалось ли ранее значение `target - num`.",
      en: "For each `num`, you only need to know whether `target - num` has already appeared earlier in the list.",
    },
    {
      uz: "Ko'rilgan sonlarni qiymat -> indeks ko'rinishida xesh-jadvalda (`seen = {}`) saqlab, qidiruvni `O(n)` dan `O(1)` ga tushiring.",
      ru: "Сохраняйте просмотренные числа в словаре `seen = {}` (значение -> индекс), чтобы искать пару за `O(1)`.",
      en: "Store previously seen numbers in a hash map (`seen = {}`) mapping value to index for `O(1)` lookup.",
    },
    {
      uz: "Avval `need = target - num` ning `seen` da borligini tekshiring, shundan keyingina `seen[num] = i` ni yozing (bitta elementni ikki marta ishlatmaslik uchun).",
      ru: "Сначала проверьте наличие `need = target - num` в `seen`, и только потом записывайте `seen[num] = i`, чтобы не использовать один элемент дважды.",
      en: "Check if `need = target - num` is in `seen` before inserting `seen[num] = i` so an element is never paired with itself.",
    },
  ],
  "move-zeros-end": [
    {
      uz: "Noldan farqli elementlarning nisbiy tartibi o'zgarmasligi kerak — faqat `0` lar oxirga o'tishi lozim.",
      ru: "Относительный порядок ненулевых элементов должен сохраниться — в конец сдвигаются только нули.",
      en: "The relative order of non-zero elements must be preserved while all `0`s shift to the end.",
    },
    {
      uz: "Ikki ko'rsatkich usulidan foydalaning: `write` ko'rsatkichi keyingi nol bo'lmagan element yoziladigan joyni ko'rsatadi.",
      ru: "Используйте два указателя: указатель `write` отслеживает позицию для следующего ненулевого элемента.",
      en: "Use a `write` pointer to track where the next non-zero value should be placed as you scan the list.",
    },
    {
      uz: "`nums[read] != 0` bo'lganda `nums[write]` va `nums[read]` ni almashtiring (`swap`) va `write` ni `1` ga oshiring.",
      ru: "Когда `nums[read] != 0`, поменяйте местами `nums[write]` и `nums[read]` и увеличьте `write` на `1`.",
      en: "Whenever `nums[read] != 0`, swap `nums[write]` with `nums[read]` and increment `write`.",
    },
  ],
  "binary-search-index": [
    {
      uz: "Massiv o'sish tartibida saralangan, shuningdek har bir qadamda qidiruv oralig'ini teng yarmiga qisqartirish mumkin.",
      ru: "Массив отсортирован по возрастанию, поэтому на каждом шаге можно отбрасывать половину диапазона.",
      en: "Because `nums` is sorted in ascending order, comparing the middle element lets you discard half of the search space each step.",
    },
    {
      uz: "`lo = 0` va `hi = len(nums) - 1` chegaralari bilan ikkilik qidiruv (`Binary Search`) qo'llang.",
      ru: "Примените бинарный поиск с границами `lo = 0` и `hi = len(nums) - 1`.",
      en: "Use iterative Binary Search with boundaries `lo = 0` and `hi = len(nums) - 1` (`while lo <= hi`).",
    },
    {
      uz: "`mid = (lo + hi) // 2` ni tekshiring: `nums[mid] < target` bo'lsa `lo = mid + 1`, katta bo'lsa `hi = mid - 1`; sikl tugasa `-1` qaytaring.",
      ru: "Проверяйте `mid = (lo + hi) // 2`: если `nums[mid] < target`, сдвигайте `lo = mid + 1`, иначе `hi = mid - 1`; если не найдено, верните `-1`.",
      en: "Compute `mid = (lo + hi) // 2`: move `lo = mid + 1` if `nums[mid] < target`, else `hi = mid - 1`; return `-1` if the loop ends.",
    },
  ],
  "climbing-stairs-ways": [
    {
      uz: "`i`-pog'onaga faqat `(i - 1)`-pog'onadan `1` qadam yoki `(i - 2)`-pog'onadan `2` qadam tashlab chiqish mumkin.",
      ru: "На `i`-ю ступеньку можно попасть только с `(i - 1)`-й за 1 шаг или с `(i - 2)`-й за 2 шага.",
      en: "To reach step `i`, your last move must come from step `i - 1` (1 step) or step `i - 2` (2 steps).",
    },
    {
      uz: "Bu Fibonachchi ketma-ketligiga o'xshash dinamik dasturlash (`DP`) masalasi: `ways(i) = ways(i - 1) + ways(i - 2)`.",
      ru: "Это задача динамического программирования, сводящаяся к числам Фибоначчи: `ways(i) = ways(i - 1) + ways(i - 2)`.",
      en: "This forms a Fibonacci-style DP recurrence: `ways(i) = ways(i - 1) + ways(i - 2)`.",
    },
    {
      uz: "`n <= 2` holatlarni alohida qaytaring, qolganlari uchun esa faqat oxirgi ikki qiymatni (`prev1`, `prev2`) saqlab `O(1)` xotirada hisoblang.",
      ru: "Обработайте `n <= 2` как базовый случай, а далее храните только два предыдущих значения (`prev1`, `prev2`) для решения за `O(1)` памяти.",
      en: "Return `n` directly for `n <= 2`, and iterate from `3` to `n` keeping only two rolling variables (`O(1)` space).",
    },
  ],
  "valid-brackets": [
    {
      uz: "Qavslar to'g'ri yopilishi uchun eng oxirgi ochilgan qavs birinchi bo'lib yopilishi (LIFO tartibi) shart.",
      ru: "Чтобы скобки были корректны, последняя открытая скобка должна закрываться первой (порядок LIFO).",
      en: "Valid nesting follows Last-In, First-Out (LIFO): the most recently opened bracket must close first.",
    },
    {
      uz: "Ochiluvchi qavslarni saqlash uchun `stack` (ro'yxat) va har bir yopiluvchi qavsga mos ochiluvchisini topish uchun lug'at (`pairs`) ishlating.",
      ru: "Используйте стек для открывающих скобок и словарь `pairs` для быстрого сопоставления закрывающих скобок.",
      en: "Use a `stack` for opening brackets and a dictionary mapping each closing bracket to its matching opener.",
    },
    {
      uz: "Yopiluvchi qavs kelganda stek bo'sh bo'lsa yoki stek ustidagi element mos kelmasa `False` qaytaring; yakunda `len(stack) == 0` bo'lishi kerak.",
      ru: "Если при закрывающей скобке стек пуст или вершина не совпадает — верните `False`; в конце проверьте `len(stack) == 0`.",
      en: "When encountering a closing bracket, return `False` if the stack is empty or the top doesn't match; finish by checking `not stack`.",
    },
  ],
  "max-subarray-kadane": [
    {
      uz: "Agar joriy qism massiv yig'indisi manfiy bo'lib qolsa, uni keyingi elementga qo'shish faqat yig'indini kamaytiradi.",
      ru: "Если текущая сумма подмассива стала отрицательной, продлевать её дальше невыгодно — лучше начать заново с нового элемента.",
      en: "If your running subarray sum drops below zero, carrying it forward only hurts future sums—starting fresh is better.",
    },
    {
      uz: "Kadane algoritmidan foydalaning: har bir elementda `curr = max(x, curr + x)` va `best = max(best, curr)` ni yangilang.",
      ru: "Примените алгоритм Кадане: на каждом шаге обновляйте `curr = max(x, curr + x)` и `best = max(best, curr)`.",
      en: "Use Kadane's Algorithm: at each number `x`, update `curr = max(x, curr + x)` and `best = max(best, curr)`.",
    },
    {
      uz: "Barcha sonlar manfiy bo'lishi mumkinligi sababli `curr` va `best` ni `0` emas, `nums[0]` dan boshlang.",
      ru: "Так как все числа могут быть отрицательными, инициализируйте `curr` и `best` значением `nums[0]`, а не `0`.",
      en: "Initialize both `curr` and `best` to `nums[0]` (not `0`) so arrays with all negative numbers return the largest negative value.",
    },
  ],
  "longest-unique-substring": [
    {
      uz: "Qism satrda takroriy belgi paydo bo'lganda, oynaning chap chegarasini takrorlangan belgining oldingi o'rnidan keyinga surish kifoya.",
      ru: "Когда в текущем окне появляется повторяющийся символ, достаточно сдвинуть левую границу сразу за его предыдущее вхождение.",
      en: "When a duplicate character enters your current substring, you only need to move the left boundary past its previous index.",
    },
    {
      uz: "Sirpanuvchi oyna (`Sliding Window`) va har bir belgining oxirgi indeksini saqlovchi xesh-jadval (`last_seen = {}`) dan foydalaning.",
      ru: "Используйте скользящее окно (`Sliding Window`) и словарь `last_seen = {}` для хранения последнего индекса каждого символа.",
      en: "Combine a Sliding Window (`left`, `right`) with a dictionary `last_seen` tracking each character's most recent index.",
    },
    {
      uz: "Agar `ch in last_seen` va `last_seen[ch] >= left` bo'lsa, `left = last_seen[ch] + 1` qiling, so'ng maksimal uzunlikni `right - left + 1` bilan yangilang.",
      ru: "Если `ch in last_seen` и `last_seen[ch] >= left`, установите `left = last_seen[ch] + 1`, затем обновите максимум длиной `right - left + 1`.",
      en: "If `ch in last_seen` and `last_seen[ch] >= left`, jump `left = last_seen[ch] + 1`; update `best = max(best, right - left + 1)`.",
    },
  ],
  "merge-overlapping-intervals": [
    {
      uz: "Agar intervallar boshlanish nuqtasi bo'yicha tartiblanmasa, kesishuvchi intervallar yonma-yon kelmasligi mumkin.",
      ru: "Без сортировки по началу интервала перекрывающиеся интервалы не будут находиться рядом.",
      en: "If intervals aren't sorted by their start value first, overlapping intervals may be scattered across the list.",
    },
    {
      uz: "Avval `intervals.sort(key=lambda x: x[0])` bilan saralang, so'ng birinchi intervalni natija ro'yxatiga qo'shing.",
      ru: "Сначала отсортируйте интервалы через `intervals.sort(key=lambda x: x[0])`, затем поместите первый интервал в результат.",
      en: "Sort the intervals by `start` (`intervals.sort(key=lambda x: x[0])`) and initialize `merged` with the first interval.",
    },
    {
      uz: "Keyingi `[s, e]` interval uchun agar `s <= merged[-1][1]` bo'lsa, `merged[-1][1] = max(merged[-1][1], e)` qilib birlashtiring; aks holda yangi interval qo'shing.",
      ru: "Для следующего `[s, e]`, если `s <= merged[-1][1]`, объедините их через `merged[-1][1] = max(merged[-1][1], e)`, иначе добавьте новый.",
      en: "For each `[s, e]`, if `s <= merged[-1][1]`, extend `merged[-1][1] = max(merged[-1][1], e)`; otherwise append `[s, e]`.",
    },
  ],
  "coin-change-min": [
    {
      uz: "Eng katta tangadan boshlab olish (greedy) har doim ham eng kam tanga bermaydi — barcha kichik summalar uchun optimal javoblarni qurish kerak.",
      ru: "Жадный выбор самой крупной монеты не всегда даёт минимум монет — нужно вычислять оптимальный ответ для всех промежуточных сумм.",
      en: "A greedy choice (always picking the largest coin) can fail; instead, build optimal counts for every sub-amount from `1` to `amount`.",
    },
    {
      uz: "Pastdan yuqoriga dinamik dasturlash (`Bottom-Up DP`) jadvali `dp` yarating: `dp[x]` — `x` summani yig'ish uchun eng kam tangalar soni.",
      ru: "Создайте таблицу восходящего ДП (`dp`), где `dp[x]` — минимальное число монет для суммы `x`.",
      en: "Use bottom-up 1D DP where `dp[x]` stores the minimum coins needed to form sum `x`.",
    },
    {
      uz: "`dp = [amount + 1] * (amount + 1)` va `dp[0] = 0` deb oling; har bir `x` va `c` tanga uchun `x >= c` bo'lsa `dp[x] = min(dp[x], dp[x - c] + 1)` ni hisoblang.",
      ru: "Инициализируйте `dp = [amount + 1] * (amount + 1)` и `dp[0] = 0`; для каждой суммы `x` и монеты `c <= x` обновляйте `dp[x] = min(dp[x], dp[x - c] + 1)`.",
      en: "Initialize `dp = [amount + 1] * (amount + 1)` with `dp[0] = 0`; transition `dp[x] = min(dp[x], dp[x - c] + 1)` and return `-1` if `dp[amount] > amount`.",
    },
  ],
  "lower-bound-insert": [
    {
      uz: "Agar `target` topilmasa, uni tartib buzilmasdan qo'yish mumkin bo'lgan joy — `nums` dagi `>= target` bo'lgan birinchi element indeksidir.",
      ru: "Если `target` не найден, позиция для вставки без нарушения порядка — это первый индекс, где `nums[i] >= target`.",
      en: "If `target` is absent, its insertion index is the first position where `nums[i] >= target` (the lower bound).",
    },
    {
      uz: "`O(log N)` vaqt talabi uchun `lo = 0` va `hi = len(nums) - 1` chegarali ikkilik qidiruvdan foydalaning.",
      ru: "Для времени `O(log N)` используйте бинарный поиск с границами `lo = 0` и `hi = len(nums) - 1`.",
      en: "Use Binary Search with `lo = 0` and `hi = len(nums) - 1` (`while lo <= hi`) to meet the `O(log N)` requirement.",
    },
    {
      uz: "`nums[mid] == target` bo'lsa `mid` ni qaytaring; sikl tugaganda `lo` aynan to'g'ri qo'shilish indeksini ko'rsatib turadi.",
      ru: "Если `nums[mid] == target`, верните `mid`; после завершения цикла `lo` автоматически указывает на нужный индекс вставки.",
      en: "Return `mid` on an exact match; when the loop ends without finding `target`, `lo` holds the exact insertion index.",
    },
  ],
  "subarray-sum-equals-k": [
    {
      uz: "Ro'yxatda manfiy sonlar ham bo'lishi mumkin, shuning uchun sirpanuvchi oyna (`Sliding Window`) ishlamaydi — prefiks yig'indilar xossasidan foydalanish kerak.",
      ru: "В массиве могут быть отрицательные числа, поэтому скользящее окно не подходит — используйте свойство префиксных сумм.",
      en: "Because `nums` may contain negative numbers, a sliding window cannot shrink reliably; use prefix sums instead.",
    },
    {
      uz: "Agar joriy prefiks yig'indisi `prefix` bo'lsa va oldin `prefix - k` ga teng prefiks yig'indisi uchragan bo'lsa, ular orasidagi qism massiv yig'indisi `k` ga teng bo'ladi.",
      ru: "Если текущая префиксная сумма равна `prefix`, а ранее встречалась сумма `prefix - k`, то подмассив между ними имеет сумму `k`.",
      en: "Any earlier prefix sum equal to `prefix - k` forms a contiguous subarray ending here with sum `k`.",
    },
    {
      uz: "`counts = {0: 1}` lug'atida prefiks yig'indilar sonini saqlang; har qadamda `ans += counts.get(prefix - k, 0)` qo'shib, `counts[prefix]` ni yangilang.",
      ru: "Храните количество префиксных сумм в словаре `counts = {0: 1}`; прибавляйте `counts.get(prefix - k, 0)` и затем обновляйте `counts[prefix]`.",
      en: "Track prefix sum frequencies in `counts = {0: 1}`, add `counts.get(prefix - k, 0)` to your answer, then increment `counts[prefix]`.",
    },
  ],
  "reverse-linked-list": [
    {
      uz: "Bog'langan ro'yxatni teskari qilishda joriy tugunning ko'rsatkichini oldingi tugunga burishdan oldin keyingi tugunni yo'qotib qo'ymaslik kerak.",
      ru: "При развороте связного списка важно сохранить ссылку на следующий узел до того, как вы перенаправите текущий указатель на предыдущий.",
      en: "When reversing a linked list, you must save the `next` reference before redirecting `curr.next` to `prev`.",
    },
    {
      uz: "Uchta ko'rsatkich (`prev`, `curr`, `next`) yordamida tugunlarni bosqichma-bosqich teskari yo'nalishga bog'lang.",
      ru: "Используйте три указателя (`prev`, `curr`, `next`) для пошагового перенаправления связей.",
      en: "Use three pointers (`prev = None`, `curr = head`, `nxt`) to reverse node links iteratively in `O(n)` time and `O(1)` space.",
    },
    {
      uz: "Starter koddagi `ListNode` yordamchilari (`build_linked_list`, `linked_list_to_list`) dan foydalanib, `curr` tugunlarining `next` bog'lanishini `prev` ga o'zgartirib boring.",
      ru: "Используя готовые помощники (`build_linked_list`, `linked_list_to_list`), в цикле обновляйте `nxt = curr.next`, `curr.next = prev`, `prev = curr`, `curr = nxt`.",
      en: "Using the provided `ListNode` helpers, loop while `curr`: save `nxt = curr.next`, set `curr.next = prev`, and advance `prev` and `curr`.",
    },
  ],
};

export function getProblemHints(slug: string): LocalizedText[] {
  return PROBLEM_HINTS[slug] ?? [];
}
