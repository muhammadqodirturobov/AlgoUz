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
  "equilibrium-district-index": [
    {
      uz: "Har bir indeks uchun chap va o'ng qismlarni qayta-qayta qo'shish `O(n^2)` vaqt oladi; umumiy yig'indini bir marta hisoblab qo'yish yaxshiroq.",
      ru: "Повторно суммировать левую и правую части для каждого индекса долго (`O(n^2)`); лучше вычислить общую сумму один раз.",
      en: "Re-summing both sides for every index is `O(n^2)`; compute the total sum once up front.",
    },
    {
      uz: "Chap tomon yig'indisi `left` ni yurish davomida saqlasangiz, o'ng tomon yig'indisi `total - left - loads[i]` ga teng bo'ladi.",
      ru: "Если поддерживать сумму слева `left`, то сумма справа всегда равна `total - left - loads[i]`.",
      en: "If you track the running `left` sum, the right sum at index `i` is always `total - left - loads[i]`.",
    },
    {
      uz: "Avval `left == total - left - x` shartini tekshiring va shundan keyingina `left += x` qiling.",
      ru: "Сначала проверьте `left == total - left - x`, и только потом добавьте `left += x`.",
      en: "Check `left == total - left - x` before adding `left += x`, so the pivot itself is excluded.",
    },
  ],
  "daily-temp-peaks": [
    {
      uz: "Birinchi (`0`) va oxirgi (`n - 1`) elementlarning ikkita qo'shnisi yo'q, shuning uchun ularni tekshirmang.",
      ru: "У первого (`0`) и последнего (`n - 1`) элементов нет двух соседей — проверяйте только внутренние индексы.",
      en: "The first and last positions lack two neighbors, so only inspect interior indices `1..n-2`.",
    },
    {
      uz: "Shart qat'iy tengsizlikni talab qiladi: teng qo'shnilar (masalan `[10, 20, 20, 10]`) cho'qqi hisoblanmaydi.",
      ru: "Условие строгое: равные соседи (например `[10, 20, 20, 10]`) пиками не являются.",
      en: "The comparison must be strict (`>`): plateaus like `[10, 20, 20, 10]` count as `0` peaks.",
    },
    {
      uz: "`for i in range(1, len(temps) - 1):` ichida `temps[i] > temps[i - 1] and temps[i] > temps[i + 1]` shartini sanang.",
      ru: "Внутри `for i in range(1, len(temps) - 1):` считайте позиции, где `temps[i] > temps[i - 1] and temps[i] > temps[i + 1]`.",
      en: "Count indices inside `range(1, len(temps) - 1)` where `temps[i] > temps[i - 1] and temps[i] > temps[i + 1]`.",
    },
  ],
  "rotate-shelf-codes": [
    {
      uz: "Ro'yxatni `len(codes)` marta aylantirish hech narsani o'zgartirmaydi — `k` juda katta bo'lishi mumkin.",
      ru: "Сдвиг на `len(codes)` возвращает исходный список — значение `k` может быть огромным.",
      en: "Rotating by `len(codes)` leaves the list unchanged, and `k` can be much larger than `len(codes)`.",
    },
    {
      uz: "Bo'sh ro'yxatni avval tekshirib, `shift = k % len(codes)` qoldig'ini hisoblang.",
      ru: "Сначала проверьте пустой список, затем вычислите эффективный сдвиг `shift = k % len(codes)`.",
      en: "Guard the empty list first, then reduce the rotation to `shift = k % len(codes)`.",
    },
    {
      uz: "`shift == 0` bo'lsa nusxa qaytaring; aks holda `codes[-shift:] + codes[:-shift]` oxirgi `shift` ta elementni boshiga o'tkazadi.",
      ru: "Если `shift == 0`, верните копию списка; иначе `codes[-shift:] + codes[:-shift]` перенесёт хвост в начало.",
      en: "If `shift == 0`, return a copy; otherwise return `codes[-shift:] + codes[:-shift]`.",
    },
  ],
  "missing-parcel-id": [
    {
      uz: "Faqat bitta son yetishmayapti: `0` dan `n = len(ids)` gacha bo'lgan barcha sonlarning aniq yig'indisini hisoblash mumkin.",
      ru: "Пропущено ровно одно число, поэтому известна точная сумма всех чисел от `0` до `n = len(ids)`.",
      en: "Only one number is missing, and the exact sum of `0..n` (where `n = len(ids)`) is known in closed form.",
    },
    {
      uz: "Kutilgan yig'indi `n * (n + 1) // 2` ga teng (butun bo'lish `//` dan foydalaning).",
      ru: "Ожидаемая сумма равна `n * (n + 1) // 2` (используйте целочисленное деление `//`).",
      en: "The expected sum is `n * (n + 1) // 2` (use integer division `//`, not `/`).",
    },
    {
      uz: "Natija `expected - sum(ids)` ga teng — bu `O(n)` vaqt va `O(1)` xotirada ishlaydi.",
      ru: "Ответ равен `expected - sum(ids)` — это работает за `O(n)` времени и `O(1)` памяти.",
      en: "Return `expected - sum(ids)` for an `O(n)` time, `O(1)` space solution.",
    },
  ],
  "longest-upward-streak": [
    {
      uz: "Qism massiv uzluksiz va qat'iy o'suvchi (`temps[i] > temps[i - 1]`) bo'lishi kerak.",
      ru: "Отрезок должен быть непрерывным и строго возрастающим (`temps[i] > temps[i - 1]`).",
      en: "The run must be contiguous and strictly increasing (`temps[i] > temps[i - 1]`).",
    },
    {
      uz: "Joriy uzunlik `cur` va rekord `best` ni `1` dan boshlab (bo'sh ro'yxatda `0` qaytaring) yangilab boring.",
      ru: "Ведите текущую длину `cur` и максимум `best`, начав с `1` (для пустого списка верните `0`).",
      en: "Return `0` if empty; otherwise track `cur = best = 1` as you scan from index `1`.",
    },
    {
      uz: "Agar `temps[i] > temps[i - 1]` bo'lsa `cur += 1`, aks holda `cur = 1`; har qadamda `best = max(best, cur)` qiling.",
      ru: "Если `temps[i] > temps[i - 1]`, делайте `cur += 1`, иначе `cur = 1`; на каждом шаге обновляйте `best`.",
      en: "If `temps[i] > temps[i - 1]`, increment `cur`; else reset `cur = 1`. Update `best = max(best, cur)` each step.",
    },
  ],
  "product-except-station": [
    {
      uz: "Bo'lish amalidan foydalanish taqiqlangan, buning ustiga ro'yxatda `0` lar ham bo'lishi mumkin.",
      ru: "Деление запрещено, к тому же в списке могут встречаться нули.",
      en: "Division is disallowed, and zeros in `factors` would make division fail anyway.",
    },
    {
      uz: "Har bir `i` uchun javob chap tarafdagi barcha elementlar ko'paytmasi bilan o'ng tarafdagi barcha elementlar ko'paytmasining natijasidir.",
      ru: "Ответ для индекса `i` равен произведению всех элементов слева, умноженному на произведение всех элементов справа.",
      en: "Output at index `i` is simply `(product of elements left of i) * (product of elements right of i)`.",
    },
    {
      uz: "Birinchi o'tishda `out[i]` ga chap prefiks ko'paytmani yozing, teskari o'tishda o'ng suffiks ko'paytmaga ko'paytirib chiqing.",
      ru: "На первом проходе заполните `out[i]` левым произведением, на обратном домножьте на накопленное правое.",
      en: "Store running left products in `out[i]` on a forward pass, then multiply by running right products on a backward pass.",
    },
  ],
  "spiral-matrix-scan": [
    {
      uz: "To'rtta harakatlanuvchi chegara: `top`, `bottom`, `left`, `right` ni e'lon qiling.",
      ru: "Заведите четыре границы обхода: `top`, `bottom`, `left`, `right`.",
      en: "Maintain four shrinking boundaries: `top`, `bottom`, `left`, and `right`.",
    },
    {
      uz: "Yuqori qatorni va o'ng ustunni o'qib chegaralarni siljitgach, `top <= bottom` va `left <= right` shartlari hali ham o'rinli ekanini tekshiring.",
      ru: "После прохода верха и правого края обязательно перепроверьте `top <= bottom` и `left <= right`.",
      en: "After sweeping the top row and right column, re-check `top <= bottom` and `left <= right` before sweeping bottom and left.",
    },
    {
      uz: "Bo'sh matritsa (`[]` yoki `[[]]`) ni boshida tekshirib, `[]` qaytaring.",
      ru: "Сначала обработайте пустые матрицы (`[]` и `[[]]`), возвращая `[]`.",
      en: "Guard empty matrices (`[]` or `[[]]`) at the top and return `[]`.",
    },
  ],
  "min-jump-platforms": [
    {
      uz: "Har bir sakrashni qatlam (BFS qatlami) deb tasavvur qiling: joriy qatlam `end` indeksida tugaydi.",
      ru: "Представьте каждый прыжок как уровень BFS: текущий уровень заканчивается на индексе `end`.",
      en: "View each jump as a BFS layer whose reachable range ends at index `end`.",
    },
    {
      uz: "Qatlam ichida yurish davomida `farthest = max(farthest, i + steps[i])` ni yangilab boring.",
      ru: "Пока идёте внутри текущего слоя, обновляйте `farthest = max(farthest, i + steps[i])`.",
      en: "While scanning inside the current layer, track `farthest = max(farthest, i + steps[i])`.",
    },
    {
      uz: "`i == end` ga yetganda agar `farthest == i` bo'lsa oldinga yo'l yo'q (`-1`); aks holda `jumps += 1` va `end = farthest`.",
      ru: "Когда `i == end`: если `farthest == i`, дальше пути нет (`-1`); иначе `jumps += 1` и `end = farthest`.",
      en: "When `i == end`, if `farthest == i` return `-1` (stuck); else increment `jumps` and set `end = farthest`.",
    },
  ],
  "first-missing-ticket": [
    {
      uz: "Uzunligi `n` bo'lgan ro'yxat uchun javob har doim `1..n + 1` oralig'ida bo'ladi — bundan katta yoki manfiy sonlar javobga ta'sir qilmaydi.",
      ru: "Для списка длины `n` ответ всегда находится в `1..n + 1` — отрицательные числа и числа больше `n` можно игнорировать.",
      en: "For length `n`, the answer is always in `1..n + 1`; negatives, zeros, and values `> n` cannot fill any slot.",
    },
    {
      uz: "Har bir `1 <= val <= n` qiymatni o'zining uyiga (`tickets[val - 1]`) almashtirib joylashtiring.",
      ru: "Поместите каждое значение `1 <= val <= n` на его целевую позицию `tickets[val - 1]`.",
      en: "Swap every value `1 <= val <= n` into its home slot at index `val - 1`.",
    },
    {
      uz: "Dublikatlarda cheksiz sikl bo'lmasligi uchun faqat `tickets[val - 1] != val` bo'lganda almashtiring, keyin birinchi `tickets[i] != i + 1` indeksni qaytaring.",
      ru: "Меняйте местами только при `tickets[val - 1] != val` (защита от дубликатов), затем найдите первый `tickets[i] != i + 1`.",
      en: "Guard swaps with `tickets[val - 1] != val` to avoid infinite loops on duplicates, then return the first `i + 1` mismatch (or `n + 1`).",
    },
  ],
  "run-length-badge-encode": [
    {
      uz: "Umumiy chastotani emas, faqat ketma-ket bir xil kelgan belgilar guruhini sanash kerak (`\"ABA\"` -> `\"A1B1A1\"`).",
      ru: "Нужно считать именно подряд идущие одинаковые символы, а не общую частоту (`\"ABA\"` -> `\"A1B1A1\"`).",
      en: "Count consecutive runs only, not global character frequencies (`\"ABA\"` -> `\"A1B1A1\"`).",
    },
    {
      uz: "`cur` va `count` o'zgaruvchilari bilan satrni bir marta aylanib chiqing va bo'laklarni ro'yxatga qo'shing.",
      ru: "Пройдите строку один раз с переменными `cur` и `count`, складывая блоки в список.",
      en: "Scan once with `cur` and `count`, pushing encoded chunks into a list for `\"\".join(...)`.",
    },
    {
      uz: "Sikl tugagandan keyin oxirgi guruhni ro'yxatga qo'shishni unutmang (va bo'sh satrga `\"\"` qaytaring).",
      ru: "Не забудьте добавить последнюю серию после цикла и вернуть `\"\"` для пустой строки.",
      en: "Remember to append the final run after the loop finishes (and return `\"\"` for empty input).",
    },
  ],
  "check-rotation-password": [
    {
      uz: "Avval `len(a) == len(b)` ekanini tekshiring — har xil uzunlikdagi satrlar siklik siljish bo'la olmaydi.",
      ru: "Сначала проверьте `len(a) == len(b)` — строки разной длины не могут быть сдвигами друг друга.",
      en: "First check `len(a) == len(b)` — strings of different lengths can never be rotations.",
    },
    {
      uz: "`a` satrini o'ziga ulasangiz (`a + a`), unda `a` ning barcha siklik siljishlari uzluksiz qism satr bo'lib uchraydi.",
      ru: "В удвоенной строке `a + a` содержатся все возможные циклические сдвиги строки `a`.",
      en: "Concatenating `a + a` contains every possible cyclic shift of `a` as a contiguous substring.",
    },
    {
      uz: "Natijani `len(a) == len(b) and b in (a + a)` ko'rinishida qaytaring (bu `(\"\", \"\")` holatini ham `True` qiladi).",
      ru: "Верните `len(a) == len(b) and b in (a + a)` (корректно обрабатывает и `(\"\", \"\")`).",
      en: "Return `len(a) == len(b) and b in (a + a)`, which also handles `(\"\", \"\") -> True`.",
    },
  ],
  "longest-shared-prefix": [
    {
      uz: "Bo'sh ro'yxat `[]` bo'lsa darhol `\"\"` qaytaring.",
      ru: "Если список пуст (`[]`), сразу верните `\"\"`.",
      en: "Return `\"\"` immediately if `routes` is empty.",
    },
    {
      uz: "Birinchi satrni namuna sifatida olib, har bir `i` ustundagi belgini qolgan barcha satrlar bilan solishtiring.",
      ru: "Возьмите первую строку как образец и сравнивайте `i`-й символ со всеми остальными строками.",
      en: "Use the first string as a reference and compare column `i` across every other string.",
    },
    {
      uz: "`i >= len(word) or word[i] != ch` bo'lgan birinchi zahotiyoq `first[:i]` ni qaytaring.",
      ru: "Как только встретится `i >= len(word) or word[i] != ch`, сразу верните `first[:i]`.",
      en: "Return `first[:i]` at the first string where `i >= len(word)` or `word[i] != ch`.",
    },
  ],
  "decode-nested-repeat": [
    {
      uz: "Ko'p xonali raqamlar (`12[x]`) bo'lishi mumkin, shuning uchun `num = num * 10 + int(ch)` bilan to'liq sonni yig'ing.",
      ru: "Множитель может быть многозначным (`12[x]`), поэтому собирайте его через `num = num * 10 + int(ch)`.",
      en: "Counts may have multiple digits (`12[x]`), so build the full integer via `num = num * 10 + int(ch)`.",
    },
    {
      uz: "Ichma-ich qavslarni yechish uchun `(oldingi_belgilar, takror_soni)` juftligini stekda saqlang.",
      ru: "Для вложенных скобок храните пары `(предыдущий_текст, множитель)` в стеке.",
      en: "Use a stack storing `(previous_chars, repeat_count)` whenever you encounter `[`.",
    },
    {
      uz: "`[` kelganda stekga joylab `curr = []`, `num = 0` qiling; `]` kelganda `prev, k = stack.pop()` qilib `curr = prev + curr * k` yangilang.",
      ru: "На `[` сохраняйте и сбрасывайте `curr = []`, `num = 0`; на `]` извлекайте `prev, k` и обновляйте `curr = prev + curr * k`.",
      en: "On `[`, push and reset `curr = []`, `num = 0`; on `]`, pop `(prev, k)` and set `curr = prev + curr * k`.",
    },
  ],
  "format-message-lines": [
    {
      uz: "Avval `words = text.split()` orqali barcha ortiqcha bo'shliqlarni olib tashlang; bo'sh bo'lsa `[]` qaytaring.",
      ru: "Сначала уберите лишние пробелы через `words = text.split()`; если слов нет, верните `[]`.",
      en: "Split with `text.split()` to discard extra spaces; return `[]` if no words remain.",
    },
    {
      uz: "Joriy qatorga yangi so'z qo'shilganda orasidagi bitta bo'shliqni ham hisoblang (`cur_len + 1 + len(w) <= width`).",
      ru: "Учитывайте один пробел между словами при проверке лимита (`cur_len + 1 + len(w) <= width`).",
      en: "Include the separating space in the width check: `cur_len + 1 + len(w) <= width`.",
    },
    {
      uz: "Agar sig'masa joriy qatorni natijaga yozib, yangi qatorni `w` so'zidan boshlang (`w` ning o'zi `width` dan uzun bo'lsa ham alohida qatorga tushadi).",
      ru: "Если слово не помещается, закройте текущую строку и начните новую со слова `w` (длинное слово останется на своей строке).",
      en: "If it overflows, flush the current line and start the next line with `w` (naturally keeping overlong words intact on their own line).",
    },
  ],
  "second-largest-distinct": [
    {
      uz: "Takrorlangan maksimal ballar (`[35, 35, 34]`) ikkinchi eng katta ballni ham `35` qilib yubormasligi kerak.",
      ru: "Дубликаты максимума (`[35, 35, 34]`) не должны считаться вторым по величине результатом.",
      en: "Duplicate maximums (`[35, 35, 34]`) must not be counted as the second largest distinct score.",
    },
    {
      uz: "Ikkita o'zgaruvchi (`first`, `second`, boshida `None`) yordamida ro'yxatni saralamasdan `O(n)` da topish mumkin.",
      ru: "Поддерживайте две переменные `first` и `second` (изначально `None`) для решения за `O(n)` без сортировки.",
      en: "Track `first = None` and `second = None` in one pass instead of sorting.",
    },
    {
      uz: "`x > first` bo'lsa `second = first; first = x`, aks holda `x != first` va `(second is None or x > second)` bo'lsa `second = x`.",
      ru: "Если `x > first`, обновите `second = first; first = x`; иначе при `x != first` и `x > second` обновите `second = x`.",
      en: "If `first is None or x > first`, shift `second = first; first = x`; else if `x != first` and `(second is None or x > second)`, set `second = x`.",
    },
  ],
  "majority-vote-candidate": [
    {
      uz: "Har xil ikki ovozni o'zaro bekor qilsak ham, yarmidan ko'p uchraydigan nomzod oxirida baribir omon qoladi.",
      ru: "Если попарно сокращать разные голоса, кандидат с большинством всегда останется последним.",
      en: "Canceling pairs of distinct votes leaves the strict-majority candidate standing at the end.",
    },
    {
      uz: "Boyer-Moore algoritmida `candidate` va `count = 0` o'zgaruvchilarini ushlab turing.",
      ru: "Используйте алгоритм Бойера-Мура с переменными `candidate` и `count = 0`.",
      en: "Maintain a `candidate` and a running `count = 0` (Boyer-Moore majority vote).",
    },
    {
      uz: "`count == 0` bo'lsa `candidate = x` deb belgilang; so'ng `count += 1 if x == candidate else -1`.",
      ru: "Когда `count == 0`, задайте `candidate = x`; затем обновите `count += 1 if x == candidate else -1`.",
      en: "Whenever `count == 0`, adopt `candidate = x`; then update `count += 1 if x == candidate else -1`.",
    },
  ],
  "max-single-trade-profit": [
    {
      uz: "Sotish kuni har doim sotib olish kunidan keyin bo'lishi kerak — shuning uchun chapdan o'ngga yurishda shu kungacha bo'lgan minimal narxni bilish kifoya.",
      ru: "Продажа возможна только после покупки, поэтому достаточно знать минимальную цену до текущего дня.",
      en: "You must buy before you sell, so at each day you only need the lowest price seen so far.",
    },
    {
      uz: "`min_price` va `best_profit = 0` ni saqlang.",
      ru: "Поддерживайте `min_price` и `best_profit = 0`.",
      en: "Track `min_price` and `best_profit = 0` in a single pass.",
    },
    {
      uz: "Har bir `price` uchun avval `best_profit = max(best_profit, price - min_price)`, keyin `min_price = min(min_price, price)` ni yangilang.",
      ru: "Для каждой цены обновляйте `best_profit = max(best_profit, price - min_price)` и `min_price = min(min_price, price)`.",
      en: "For each price, update `best_profit = max(best_profit, price - min_price)` and `min_price = min(min_price, price)`.",
    },
  ],
  "merge-sorted-ledgers": [
    {
      uz: "Ikkala ro'yxat allaqachon saralangan, shuning uchun `sorted(a + b)` o'rniga ikki ko'rsatkich bilan `O(n + m)` da birlashtirish mumkin.",
      ru: "Оба списка уже отсортированы — используйте два указателя для слияния за `O(n + m)` вместо полной сортировки.",
      en: "Since both lists are sorted, two pointers merge them in `O(n + m)` without calling `sorted`.",
    },
    {
      uz: "`i = j = 0` dan boshlab `a[i]` va `b[j]` dan kichigini natijaga qo'shing va tegishli ko'rsatkichni oshiring.",
      ru: "С индексами `i = j = 0` добавляйте меньший из `a[i]` и `b[j]` и сдвигайте нужный указатель.",
      en: "Compare `a[i]` and `b[j]`, append the smaller one, and advance that pointer.",
    },
    {
      uz: "Sikl tugagach qolgan elementlarni `out.extend(a[i:])` va `out.extend(b[j:])` bilan qo'shing.",
      ru: "После цикла допишите остатки через `out.extend(a[i:])` и `out.extend(b[j:])`.",
      en: "After the loop finishes, extend the result with `a[i:]` and `b[j:]`.",
    },
  ],
  "rotate-grid-clockwise": [
    {
      uz: "Soat strelkasi bo'ylab `90°` burish ikkita sodda amalga bo'linadi: transponirlash va qatorlarni teskari qilish.",
      ru: "Поворот на `90°` по часовой стрелке равен транспонированию матрицы с последующим разворотом каждой строки.",
      en: "A `90°` clockwise rotation decomposes into two steps: transpose, then reverse each row.",
    },
    {
      uz: "Transponirlashda `matrix[r][c]` element `matrix[c][r]` ga o'tadi.",
      ru: "При транспонировании элемент `matrix[r][c]` переходит в `matrix[c][r]`.",
      en: "Transposing swaps row and column positions: `(r, c) -> (c, r)`.",
    },
    {
      uz: "Har bir qatorni `row[::-1]` (yoki `row.reverse()`) bilan teskari qiling; bo'sh matritsaga `[]` qaytaring.",
      ru: "Разверните каждую строку через `row[::-1]`; для пустой матрицы верните `[]`.",
      en: "Reverse each transposed row; return `[]` if `matrix` is empty.",
    },
  ],
  "next-lex-arrangement": [
    {
      uz: "O'ngdan chapga yurib, `nums[i] < nums[i + 1]` bo'lgan birinchi pasayish nuqtasini (`pivot`) toping.",
      ru: "Идите справа налево и найдите первую точку убывания `nums[i] < nums[i + 1]` (`pivot`).",
      en: "Scan from the right to find the first pivot index `i` where `nums[i] < nums[i + 1]`.",
    },
    {
      uz: "Agar bunday indeks topilmasa, ro'yxat eng katta tartibda — uni to'liq teskari aylantiring.",
      ru: "Если такого индекса нет, массив уже максимален — просто разверните его целиком.",
      en: "If no pivot exists, the entire list is descending; reverse it and return.",
    },
    {
      uz: "O'ng tomondan `nums[i]` dan katta eng kichik elementni topib `nums[i]` bilan almashtiring, keyin `i + 1` dan oxirigacha teskari aylantiring.",
      ru: "Справа найдите элемент, чуть больший `nums[i]`, поменяйте местами, затем разверните суффикс `i + 1..`.",
      en: "Swap `nums[i]` with the rightmost element strictly greater than it, then reverse the suffix starting at `i + 1`.",
    },
  ],
  "insert-maintenance-window": [
    {
      uz: "Natijani uch bosqichda yig'ish juda oson: yangi oraliqdan oldin tugaydiganlar, kesishuvchilar va undan keyin boshlanadiganlar.",
      ru: "Проще всего разделить процесс на три части: интервалы до нового, пересекающиеся и интервалы после.",
      en: "Split the single scan into three clean phases: strictly before, overlapping, and strictly after `new_interval`.",
    },
    {
      uz: "`end < ns` bo'lsa o'zgartirmay qo'shing; `start > ne` bo'lsa yangi oraliqni qo'yib qolganini qo'shing.",
      ru: "Если `end < ns`, добавьте как есть; при `start > ne` вставьте объединённый интервал и допишите хвост.",
      en: "While `end < ns`, append directly; while `start <= ne`, expand `ns = min(ns, start)` and `ne = max(ne, end)`.",
    },
    {
      uz: "Sikl oxirida `[ns, ne]` ni qo'shib, qolgan kesishmaydigan oraliqlarni `extend` qiling.",
      ru: "После слияния добавьте `[ns, ne]` и оставшиеся интервалы справа.",
      en: "Append the merged `[ns, ne]` and then append all remaining intervals.",
    },
  ],
  "minimum-platform-peaks": [
    {
      uz: "Qaysi poyezd qaysi jo'nashga tegishli ekani muhim emas — faqat bir vaqtning o'zida stansiyada turgan poyezdlar soni muhim.",
      ru: "Неважно, какое отправление к какому поезду относится — важно лишь максимальное число поездов одновременно.",
      en: "Train identities don't matter — only the peak count of simultaneously occupied platforms matters.",
    },
    {
      uz: "`arrivals` va `departures` ro'yxatlarini alohida saralab, ikkita ko'rsatkich (`i`, `j`) bilan yurib chiqing.",
      ru: "Отсортируйте `arrivals` и `departures` по отдельности и обойдите их двумя указателями `i` и `j`.",
      en: "Sort `arrivals` and `departures` independently and sweep with two pointers `i` and `j`.",
    },
    {
      uz: "`arr[i] <= dep[j]` bo'lsa platforma band qilinadi (`cur += 1; i += 1`), aks holda bittasi bo'shaydi (`cur -= 1; j += 1`).",
      ru: "При `arr[i] <= dep[j]` нужна новая платформа (`cur += 1; i += 1`), иначе одна освобождается (`cur -= 1; j += 1`).",
      en: "If `arr[i] <= dep[j]`, increment `cur` and `i` (ties need separate platforms); else decrement `cur` and increment `j`.",
    },
  ],
  "max-circular-gain": [
    {
      uz: "Eng katta doiraviy qism massiv yoki odatiy chiziqli qism massiv bo'ladi, yoki `total - eng_kichik_ichki_qism_massiv` ga teng.",
      ru: "Максимум либо лежит внутри обычного массива, либо равен `total - минимальный_внутренний_подмассив`.",
      en: "The best circular subarray is either a standard max subarray or `total - min_subarray` (wrapping around).",
    },
    {
      uz: "Bitta o'tishda Kadane algoritmini ham `max_sum`, ham `min_sum` uchun parallel hisoblang.",
      ru: "За один проход вычислите алгоритм Кадане одновременно для `max_sum` и `min_sum`.",
      en: "Run Kadane's algorithm for both `max_sum` and `min_sum` in a single pass alongside `total`.",
    },
    {
      uz: "Barcha sonlar manfiy bo'lsa (`max_sum < 0`), `total - min_sum` `0` (bo'sh qism) berib qo'yadi — bunday holatda `max_sum` ni qaytaring!",
      ru: "Если все числа отрицательны (`max_sum < 0`), `total - min_sum` даст пустой подмассив (`0`) — верните `max_sum`!",
      en: "When all numbers are negative (`max_sum < 0`), `total - min_sum` would pick an empty subarray (`0`); return `max_sum` instead.",
    },
  ],
  "check-subsequence-code": [
    {
      uz: "Belgilar ketma-ket bo'lishi shart emas, faqat tartibi saqlanishi kerak.",
      ru: "Символы не обязаны идти подряд, но должны сохранять исходный порядок.",
      en: "Characters need not be adjacent, only in the same relative order.",
    },
    {
      uz: "`small` uchun `i = 0` ko'rsatkichini ushlab, `full` bo'ylab yurishda mos kelganda `i` ni `1` ga oshiring.",
      ru: "Ведите индекс `i = 0` по строке `small` и продвигайте его при каждом совпадении во время обхода `full`.",
      en: "Maintain pointer `i = 0` into `small` and advance `i` whenever the current character of `full` matches `small[i]`.",
    },
    {
      uz: "`i == len(small)` ga yetgan zahoti `True` qaytaring; sikl tugaganda `i == len(small)` natijasini qaytaring.",
      ru: "Верните `True`, как только `i == len(small)`; после цикла проверьте `i == len(small)`.",
      en: "Return `True` early once `i == len(small)`; otherwise check `i == len(small)` at the end.",
    },
  ],
  "isomorphic-cipher-check": [
    {
      uz: "Faqat `a -> b` xaritasini tekshirish yetarli emas (`\"ab\"` va `\"aa\"` da ikkala belgi `'a'` ga bog'lanib qoladi).",
      ru: "Проверки только `a -> b` недостаточно (`\"ab\"` и `\"aa\"` ошибочно совпадут).",
      en: "Checking only `a -> b` allows two different characters in `a` to collide on the same character in `b`.",
    },
    {
      uz: "Ikkala yo'nalishda ham lug'at (`ab_map` va `ba_map`) saqlang va avval `len(a) == len(b)` ekanini tekshiring.",
      ru: "Поддерживайте два словаря (`ab_map` и `ba_map`), предварительно проверив `len(a) == len(b)`.",
      en: "Verify `len(a) == len(b)` and maintain two maps (`ab_map` and `ba_map`) to enforce a bijection.",
    },
    {
      uz: "Agar `x in ab_map` bo'lsa `ab_map[x] == y`, agar `y in ba_map` bo'lsa `ba_map[y] == x` shartlarini tekshiring.",
      ru: "При повторе проверяйте оба направления: `ab_map[x] == y` и `ba_map[y] == x`.",
      en: "If `x` or `y` was seen before, assert `ab_map.get(x) == y` and `ba_map.get(y) == x`.",
    },
  ],
  "count-palindromic-slices": [
    {
      uz: "Har bir palindrom o'z markaziga ega: toq uzunlikda bitta belgi `(i, i)`, juft uzunlikda ikkita qo'shni belgi `(i, i + 1)`.",
      ru: "У каждого палиндрома есть центр: один символ `(i, i)` для нечётной длины или пара `(i, i + 1)` для чётной.",
      en: "Every palindrome expands from a center: `(i, i)` for odd length or `(i, i + 1)` for even length.",
    },
    {
      uz: "`left >= 0 and right < len(s) and s[left] == s[right]` bo'lguncha kengaytirib, har qadamda hisoblagichni `1` ga oshiring.",
      ru: "Расширяйте границы, пока `left >= 0 and right < len(s) and s[left] == s[right]`, увеличивая счётчик на каждом шаге.",
      en: "Expand outward while `left >= 0 and right < len(s) and s[left] == s[right]`, adding `1` per expansion.",
    },
    {
      uz: "Har bir `i` uchun toq va juft markazlar natijalarini jamlang — bu `O(n^2)` vaqt va `O(1)` xotirada ishlaydi.",
      ru: "Суммируйте результаты нечётного и чётного центров для каждого `i` (`O(n^2)` времени, `O(1)` памяти).",
      en: "Sum odd and even expansions for every index `i` (`O(n^2)` time, `O(1)` space).",
    },
  ],
  "compare-version-tags": [
    {
      uz: "Satr sifatida solishtirish (`\"1.10\" < \"1.2\"`) xato beradi — bo'laklarni `int` ga aylantirish kerak.",
      ru: "Сравнение строк (`\"1.10\" < \"1.2\"`) неверно — преобразуйте сегменты в числа `int`.",
      en: "Lexicographic string comparison fails (`\"1.10\" < \"1.2\"`); parse each dot-separated part as an `int`.",
    },
    {
      uz: "`a = [int(x) for x in v1.split('.')]` va `b = [int(x) for x in v2.split('.')]` ko'rinishida ajrating.",
      ru: "Разбейте обе версии на списки целых чисел через `.split('.')` и `int(...)`.",
      en: "Split both versions on `'.'` and convert each segment with `int(...)` (automatically stripping leading zeros).",
    },
    {
      uz: "`max(len(a), len(b))` gacha yurib, qisqa ro'yxatning yetishmagan qismini `0` deb oling va birinchi farqda `-1` yoki `1` qaytaring.",
      ru: "Пройдите до `max(len(a), len(b))`, подставляя `0` для отсутствующих сегментов, и верните `-1` или `1` при первом отличии.",
      en: "Iterate up to `max(len(a), len(b))`, defaulting missing entries to `0`, and return `-1` or `1` at the first mismatch.",
    },
  ],
  "smallest-window-covering": [
    {
      uz: "Sirpanuvchi oyna (`left`, `right`) va `needed` belgilari chastotasini saqlaydigan lug'atdan foydalaning.",
      ru: "Используйте скользящее окно (`left`, `right`) и словарь частот нужных символов из `needed`.",
      en: "Use a sliding window `(left, right)` with a frequency map tracking counts required by `needed`.",
    },
    {
      uz: "`formed` o'zgaruvchisi nechta noyob belgi kerakli miqdorda yig'ilganini ko'rsatadi; `formed == len(need)` bo'lganda oyna yaroqli.",
      ru: "Счётчик `formed` отслеживает, сколько уникальных символов набрали нужную частоту; окно валидно при `formed == len(need)`.",
      en: "Track how many distinct required characters have met their target count (`formed == len(need)`).",
    },
    {
      uz: "Oyna yaroqli bo'lganda eng qisqa natijani yangilab, `left` ni o'ngga siljitib oynani imkon qadar qisqartiring.",
      ru: "Пока окно валидно, обновляйте лучший ответ и сужайте окно слева (`left += 1`).",
      en: "While the window is valid, update the shortest span and shrink `left` rightward until validity breaks.",
    },
  ],
  "check-anagram-pair": [
    {
      uz: "Anagramma bo'lishi uchun uzunliklar teng va har bir belgining soni bir xil bo'lishi kerak.",
      ru: "Для анаграмм должны совпадать длины строк и частота каждого символа.",
      en: "Anagrams must have identical length and identical character frequencies.",
    },
    {
      uz: "`set(a) == set(b)` yetarli emas, chunki takrorlanishlar sonini e'tiborsiz qoldiradi.",
      ru: "Сравнение множеств `set(a) == set(b)` теряет количество повторений.",
      en: "Comparing sets alone loses duplicate counts (e.g. `\"aacc\"` vs `\"ccac\"`).",
    },
    {
      uz: "`from collections import Counter` orqali `len(a) == len(b) and Counter(a) == Counter(b)` ni qaytaring.",
      ru: "Используйте `Counter`: верните `len(a) == len(b) and Counter(a) == Counter(b)`.",
      en: "Return `len(a) == len(b) and Counter(a) == Counter(b)` in `O(n)` time.",
    },
  ],
  "has-duplicate-ticket": [
    {
      uz: "Har bir elementni qolganlari bilan solishtirish `O(n^2)` vaqt oladi; `set` bilan qidiruv `O(1)`.",
      ru: "Попарное сравнение работает за `O(n^2)`; поиск во множестве `set` занимает `O(1)`.",
      en: "Comparing all pairs is `O(n^2)`; checking membership in a `set` is `O(1)`.",
    },
    {
      uz: "Bo'sh `seen = set()` ochib, ro'yxat bo'ylab bitta sikl bilan yuring.",
      ru: "Создайте пустое множество `seen = set()` и пройдитесь по списку один раз.",
      en: "Initialize `seen = set()` and scan through `tickets` once.",
    },
    {
      uz: "Agar `x in seen` bo'lsa darhol `True` qaytaring; aks holda `seen.add(x)`. Sikl tugasa `False`.",
      ru: "Если `x in seen`, сразу верните `True`; иначе `seen.add(x)`. После цикла верните `False`.",
      en: "Return `True` immediately when `x in seen`; else call `seen.add(x)`. Return `False` at the end.",
    },
  ],
  "shared-unique-elements": [
    {
      uz: "Har bir ro'yxatdagi dublikatlar natijada faqat bir marta ko'rinishi kerak.",
      ru: "Повторяющиеся элементы должны встречаться в ответе только один раз.",
      en: "Each shared value should appear only once in the output.",
    },
    {
      uz: "Ikkala ro'yxatni `set(a)` va `set(b)` ga aylantirib, kesishmani (`&`) oling.",
      ru: "Преобразуйте списки во множества `set(a)` и `set(b)` и возьмите пересечение `&`.",
      en: "Convert both lists to sets and compute their intersection `set(a) & set(b)`.",
    },
    {
      uz: "Natija o'sish tartibida bo'lishi uchun `sorted(set(a) & set(b))` ni qaytaring.",
      ru: "Для сортировки по возрастанию верните `sorted(set(a) & set(b))`.",
      en: "Return `sorted(set(a) & set(b))` for ascending deterministic order.",
    },
  ],
  "single-unpaired-badge": [
    {
      uz: "Har bir ID chastotasini lug'atda sanash (`Counter`) masalani `O(n)` vaqtda hal qiladi.",
      ru: "Подсчёт частот через `Counter` решает задачу за `O(n)` времени.",
      en: "Counting occurrences in a hash map (`Counter`) solves this in `O(n)` time.",
    },
    {
      uz: "`O(1)` xotira uchun XOR xossasini ishlating: `x ^ x == 0` va `x ^ 0 == x`.",
      ru: "Для `O(1)` памяти используйте свойство XOR: `x ^ x == 0` и `x ^ 0 == x`.",
      en: "For `O(1)` extra space, use XOR cancellation: `x ^ x == 0` and `x ^ 0 == x`.",
    },
    {
      uz: "`acc = 0` dan boshlab barcha elementlarni `acc ^= x` bilan birlashtiring va `acc` ni qaytaring.",
      ru: "Начните с `acc = 0`, применяйте `acc ^= x` ко всем элементам и верните `acc`.",
      en: "Fold `acc ^= x` over all badges starting at `0`, then return `acc`.",
    },
  ],
  "longest-consecutive-run": [
    {
      uz: "Sonlarni saralash `O(n log n)` oladi; `set` bilan esa zanjirlarni `O(n)` da topish mumkin.",
      ru: "Сортировка даёт `O(n log n)`; с помощью `set` можно уложиться в `O(n)`.",
      en: "Sorting takes `O(n log n)`; a hash set lets you reach `O(n)` time.",
    },
    {
      uz: "Har bir `x in num_set` uchun faqat `x - 1 not in num_set` bo'lgandagina sanoqni boshlang (bu zanjirning haqiqiy boshi).",
      ru: "Начинайте отсчёт только когда `x - 1 not in num_set` (это начало цепочки).",
      en: "Only start expanding upward from `x` when `x - 1 not in num_set` (a true sequence start).",
    },
    {
      uz: "`while y in num_set: y += 1` siklidan so'ng `best = max(best, y - x)` ni yangilang.",
      ru: "После `while y in num_set: y += 1` обновите `best = max(best, y - x)`.",
      en: "Walk `y += 1` while `y in num_set`, then update `best = max(best, y - x)`.",
    },
  ],
  "longest-balanced-binary": [
    {
      uz: "`0` larni `-1`, `1` larni `+1` deb almashtirsangiz, muvozanatli qism massiv yig'indisi `0` ga teng bo'ladi.",
      ru: "Замените `0` на `-1` и `1` на `+1`: сбалансированный отрезок имеет сумму `0`.",
      en: "Treat `0` as `-1` and `1` as `+1`; a balanced subarray has net balance `0`.",
    },
    {
      uz: "Har bir balans qiymatining birinchi uchragan indeksini `first` lug'atida saqlang (`first = {0: -1}`).",
      ru: "Сохраняйте первый индекс каждого значения баланса в словаре `first = {0: -1}`.",
      en: "Store only the earliest index seen for each balance in `first = {0: -1}`.",
    },
    {
      uz: "Agar `bal in first` bo'lsa `best = max(best, i - first[bal])`, aks holda `first[bal] = i` yozing.",
      ru: "Если `bal in first`, обновите `best = max(best, i - first[bal])`, иначе запишите `first[bal] = i`.",
      en: "If `bal in first`, update `best = max(best, i - first[bal])`; else store `first[bal] = i`.",
    },
  ],
  "group-anagram-counts": [
    {
      uz: "Anagramma so'zlarni bitta guruhga tushirish uchun ulardan umumiy kanonik kalit yasang.",
      ru: "Постройте общий канонический ключ, одинаковый для всех слов-анаграмм.",
      en: "Map every word to a canonical key shared by all of its anagrams.",
    },
    {
      uz: "Eng qulay kalit — `\"\".join(sorted(w))` yoki 26 talik harf chastotasi korteji `tuple(counts)`.",
      ru: "Удобный ключ — `\"\".join(sorted(w))` либо кортеж из 26 частот `tuple(counts)`.",
      en: "Use either `\"\".join(sorted(w))` or an immutable 26-letter frequency `tuple(counts)`.",
    },
    {
      uz: "Bo'sh ro'yxatda `0` qaytaring; aks holda har bir kalit sonini lug'atda sanab `max(groups.values())` ni qaytaring.",
      ru: "Для пустого списка верните `0`; иначе подсчитайте размеры групп и верните `max(groups.values())`.",
      en: "Return `0` if empty; otherwise count words per key and return `max(groups.values())`.",
    },
  ],
  "count-k-diff-pairs": [
    {
      uz: "`k < 0` bo'lganda shart bo'yicha javob har doim `0`.",
      ru: "Если `k < 0`, по условию ответ всегда `0`.",
      en: "When `k < 0`, return `0` immediately.",
    },
    {
      uz: "`freq = Counter(nums)` bilan har bir noyob qiymatni faqat bir marta ko'ring.",
      ru: "Посчитайте частоты в `freq = Counter(nums)` и переберите уникальные ключи.",
      en: "Count frequencies in `freq = Counter(nums)` and inspect each unique value once.",
    },
    {
      uz: "`k == 0` bo'lsa `freq[x] >= 2` ni, `k > 0` bo'lsa `x + k in freq` ni sanang.",
      ru: "При `k == 0` считайте ключи с `freq[x] >= 2`, при `k > 0` — с `x + k in freq`.",
      en: "For `k == 0`, count keys with `cnt >= 2`; for `k > 0`, count keys where `x + k in freq`.",
    },
  ],
  "count-zero-sum-quads": [
    {
      uz: "To'rtta sikl `O(n^4)` bo'ladi; ro'yxatlarni `(a, b)` va `(c, d)` juftliklariga bo'lib yeching.",
      ru: "Четыре цикла дают `O(n^4)`; разбейте списки на две пары `(a, b)` и `(c, d)`.",
      en: "Four loops are `O(n^4)`; split the lists into two pairs: `(a, b)` and `(c, d)`.",
    },
    {
      uz: "Barcha `x + y` (`a` va `b` dan) yig'indilarining chastotasini `ab_sums = Counter(...)` da saqlang (nuqsonli `set` ishlatmang!).",
      ru: "Сохраните частоты всех сумм `x + y` из `a` и `b` в `ab_sums = Counter(...)`.",
      en: "Store frequencies of every `x + y` pair sum from `a` and `b` in a `Counter` (not a `set`).",
    },
    {
      uz: "Har bir `z in c`, `w in d` uchun `total += ab_sums.get(-(z + w), 0)` qo'shing.",
      ru: "Для каждой пары `z in c`, `w in d` прибавляйте `ab_sums.get(-(z + w), 0)`.",
      en: "For each `z in c` and `w in d`, add `ab_sums.get(-(z + w), 0)` to `total`.",
    },
  ],
  "sorted-pair-target": [
    { uz: "Ro'yxat saralangan bo'lgani uchun chap va o'ng uchdan boshlang (`left = 0`, `right = len(nums) - 1`).", ru: "Так как список отсортирован, начните с концов: `left = 0`, `right = len(nums) - 1`.", en: "Since `nums` is sorted, start at both ends (`left = 0`, `right = len(nums) - 1`)." },
    { uz: "Agar `nums[left] + nums[right] < target` bo'lsa `left` ni oshiring; katta bo'lsa `right` ni kamaytiring.", ru: "Если сумма меньше `target`, сдвигайте `left += 1`; если больше — `right -= 1`.", en: "If the sum is smaller than `target`, increment `left`; if larger, decrement `right`." },
    { uz: "Teng bo'lganda `[left, right]` ni qaytaring; `left < right` tugasa `[]` qaytaring.", ru: "При равенстве верните `[left, right]`; иначе после цикла верните `[]`.", en: "Return `[left, right]` on match, or `[]` when the pointers meet." },
  ],
  "deduplicate-sorted-length": [
    { uz: "Saralangan massivda bir xil qiymatlar doim yonma-yon turadi.", ru: "В отсортированном списке дубликаты всегда стоят рядом.", en: "Equal elements are always adjacent in a sorted list." },
    { uz: "Bo'sh ro'yxatda `0` qaytaring; aks holda `write = 0` deb boshlang.", ru: "Для пустого списка верните `0`; иначе начните с `write = 0`.", en: "Return `0` if empty; otherwise start with `write = 0`." },
    { uz: "`read` indeks `1..n-1` oralig'ida yurib, `nums[read] != nums[read - 1]` bo'lganda `write += 1` qiling; javob `write + 1`.", ru: "При `nums[read] != nums[read - 1]` увеличивайте `write`; ответ равен `write + 1`.", en: "Increment `write` whenever `nums[read] != nums[read - 1]`, and return `write + 1`." },
  ],
  "sorted-squares-array": [
    { uz: "Eng katta kvadrat har doim chap (`left`) yoki o'ng (`right`) uchda bo'ladi.", ru: "Наибольший квадрат всегда находится на одном из краёв.", en: "The largest square is always at either `left` or `right`." },
    { uz: "`out = [0] * len(nums)` ochib, `pos = n - 1` dan orqaga qarab to'ldiring.", ru: "Создайте `out = [0] * len(nums)` и заполняйте с конца (`pos = n - 1`).", en: "Allocate `out = [0] * len(nums)` and fill backwards from `pos = n - 1`." },
    { uz: "`left <= right` sharti bilan kattaroq kvadratni joylab tegishli ko'rsatkichni suring.", ru: "Пока `left <= right`, ставьте больший квадрат и сдвигайте его указатель.", en: "While `left <= right`, place the larger square at `out[pos]` and step that pointer inward." },
  ],
  "max-water-basin": [
    { uz: "Maydonni ikki ustundan pastrog'i cheklaydi: `min(heights[left], heights[right]) * (right - left)`.", ru: "Площадь ограничена меньшей стенкой: `min(heights[left], heights[right]) * (right - left)`.", en: "Area is limited by the shorter wall: `min(heights[left], heights[right]) * (right - left)`." },
    { uz: "Kenglik kamayganda natija faqat pastroq devorni ichkariga surganda oshishi mumkin.", ru: "Улучшить площадь можно, только сдвинув более низкую границу.", en: "Only moving the shorter wall inward can potentially improve the area." },
    { uz: "Har qadamda `best` ni yangilab, `heights[left] < heights[right]` bo'lsa `left += 1`, aks holda `right -= 1`.", ru: "Обновляйте `best` и двигайте более низкий край к центру.", en: "Update `best`, then move `left += 1` if `heights[left] < heights[right]`, else `right -= 1`." },
  ],
  "partition-three-colors": [
    { uz: "Uchta ko'rsatkich saqlang: `low` (`0` lar chegarasi), `mid` (joriy), `high` (`2` lar chegarasi).", ru: "Заведите три указателя: `low` (граница нулей), `mid` (текущий), `high` (граница двоек).", en: "Keep three pointers: `low` (0s boundary), `mid` (current), `high` (2s boundary)." },
    { uz: "`arr[mid] == 0` bo'lsa `low` bilan almashtirib ikkalasini oshiring; `1` bo'lsa faqat `mid += 1`.", ru: "Для `0` меняйте с `low` и сдвигайте оба; для `1` сдвигайте только `mid`.", en: "On `0`, swap with `low` and advance both; on `1`, advance `mid`." },
    { uz: "`arr[mid] == 2` bo'lsa `high` bilan almashtirib faqat `high -= 1` qiling (kelgan elementni qayta tekshiring!).", ru: "Для `2` меняйте с `high` и сдвигайте только `high -= 1`.", en: "On `2`, swap with `high` and decrement only `high` so the swapped-in item is inspected." },
  ],
  "count-unique-triplets-zero": [
    { uz: "Avval ro'yxatni saralang va `i` indeksdagi birinchi elementni qotiring (`arr[i] > 0` da to'xtang).", ru: "Сначала отсортируйте массив и фиксируйте `arr[i]` (остановитесь при `arr[i] > 0`).", en: "Sort `nums` first and fix `arr[i]` (break early once `arr[i] > 0`)." },
    { uz: "`left = i + 1`, `right = n - 1` bilan `arr[i] + arr[left] + arr[right] == 0` juftliklarini qidiring.", ru: "Запустите два указателя `left = i + 1`, `right = n - 1`.", en: "Sweep `left = i + 1` and `right = n - 1` targeting zero sum." },
    { uz: "Takrorlanmas uchliklar uchun `i`, `left` va `right` dagi bir xil qo'shni qiymatlarni o'tkazib yuboring.", ru: "Пропускайте повторяющиеся значения для `i`, `left` и `right`.", en: "Skip duplicate adjacent values for `i`, `left`, and `right`." },
  ],
  "rainwater-trapped-units": [
    { uz: "Har bir ustun ustidagi suv chap va o'ng maksimumlarning kichigiga bog'liq.", ru: "Вода над столбцом ограничена минимумом левого и правого максимумов.", en: "Water above any bar is bounded by `min(left_max, right_max) - height`." },
    { uz: "Chap va o'ng uchdan `lmax`, `rmax` ni saqlab yurish `O(1)` xotira beradi.", ru: "Поддерживайте `lmax` и `rmax` с двух концов для `O(1)` памяти.", en: "Track `lmax` and `rmax` from both ends for `O(1)` space." },
    { uz: "`heights[left] <= heights[right]` bo'lganda chap ustunni qayta ishlab `left += 1`, aks holda o'ngni.", ru: "Обрабатывайте сторону с меньшей высотой стены и сдвигайте её к центру.", en: "Process whichever side has the smaller bar height and advance that pointer." },
  ],
  "closest-triplet-sum": [
    { uz: "Ro'yxatni saralab `best = arr[0] + arr[1] + arr[2]` deb boshlang.", ru: "Отсортируйте список и задайте `best = arr[0] + arr[1] + arr[2]`.", en: "Sort `nums` and initialize `best = arr[0] + arr[1] + arr[2]`." },
    { uz: "Har bir `i` uchun ikki ko'rsatkich bilan `s` ni `target` ga yaqinlashtiring.", ru: "Для каждого `i` двумя указателями приближайте сумму `s` к `target`.", en: "For each `i`, sweep two pointers moving `s` closer to `target`." },
    { uz: "Teng masofada kichikroq yig'indini tanlash uchun `(abs(s - target), s) < (abs(best - target), best)` dan foydalaning.", ru: "Сравнивайте кортежи `(abs(s - target), s)` для выбора меньшей суммы при равенстве.", en: "Compare `(abs(s - target), s)` tuples to enforce the smaller-sum tie-break." },
  ],
  "max-window-sum-k": [
    { uz: "`k <= 0` yoki `k > len(nums)` bo'lganda `0` qaytaring.", ru: "При `k <= 0` или `k > len(nums)` верните `0`.", en: "Return `0` if `k <= 0` or `k > len(nums)`." },
    { uz: "Birinchi oyna yig'indisini `cur = best = sum(nums[:k])` deb hisoblang.", ru: "Начните с `cur = best = sum(nums[:k])`.", en: "Start with `cur = best = sum(nums[:k])`." },
    { uz: "Har qadamda `cur += nums[i] - nums[i - k]` qilib `best` ni yangilang.", ru: "На каждом шаге обновляйте `cur += nums[i] - nums[i - k]` и `best`.", en: "Slide via `cur += nums[i] - nums[i - k]` and update `best`." },
  ],
  "count-threshold-windows": [
    { uz: "Kasr bo'lish o'rniga `target = threshold * k` butun sonli chegaradan foydalaning.", ru: "Вместо деления используйте целочисленный порог `target = threshold * k`.", en: "Avoid floats by comparing the window sum directly to `target = threshold * k`." },
    { uz: "Birinchi oynani ham tekshirib `count` ni `1` yoki `0` dan boshlang.", ru: "Обязательно проверьте первое окно `[0..k-1]`.", en: "Initialize `count` based on whether the first window meets `target`." },
    { uz: "Oynani `cur += nums[i] - nums[i - k]` bilan siljitib `cur >= target` larni sanang.", ru: "Сдвигайте окно `cur += nums[i] - nums[i - k]` и считайте `cur >= target`.", en: "Slide `cur += nums[i] - nums[i - k]` and count windows with `cur >= target`." },
  ],
  "max-vowels-in-window": [
    { uz: "Unli harflarni katta va kichik registr bilan `set(\"aeiouAEIOU\")` da saqlang.", ru: "Храните гласные обоих регистров в `set(\"aeiouAEIOU\")`.", en: "Store both cases in `set(\"aeiouAEIOU\")` for `O(1)` checks." },
    { uz: "Oynaga kirgan belgi unli bo'lsa `+1`, chiqqan belgi unli bo'lsa `-1` qiling.", ru: "Добавляйте `1` за входящую гласную и вычитайте `1` за выходящую.", en: "Add `1` if the entering character is a vowel; subtract `1` if the leaving one is." },
    { uz: "`best == k` ga yetganda darhol qaytarishingiz mumkin.", ru: "При достижении `best == k` можно вернуть ответ досрочно.", en: "Exit early as soon as `best == k`." },
  ],
  "min-subarray-sum-ge": [
    { uz: "Barcha sonlar musbat bo'lgani uchun oynani o'ngga kengaytirish yig'indini oshiradi.", ru: "Из-за положительных чисел сумма растёт при расширении вправо.", en: "Positive numbers guarantee monotonic sums as the window expands or shrinks." },
    { uz: "`cur >= target` bo'lganda `while` siklida eng qisqa uzunlikni yangilab `left` ni o'ngga siljiting.", ru: "Пока `cur >= target`, обновляйте минимум и двигайте `left` вправо.", en: "While `cur >= target`, update `best` and shrink `left` rightward." },
    { uz: "Agar birorta mos oyna topilmasa `0` qaytaring.", ru: "Если ни одно окно не подошло, верните `0`.", en: "Return `0` if no window ever reached `target`." },
  ],
  "max-consecutive-ones-flips": [
    { uz: "Ko'pi bilan `k` ta `0` ni o'z ichiga oladigan eng uzun oynani topish yetarli.", ru: "Найдите самое длинное окно, содержащее не более `k` нулей.", en: "Find the longest contiguous window containing at most `k` zeros." },
    { uz: "`zeros > k` bo'lganda `while` sikli bilan `left` ni surib `zeros` ni kamaytiring.", ru: "Пока `zeros > k`, сдвигайте `left` и уменьшайте `zeros` на уходящих нулях.", en: "While `zeros > k`, decrement `zeros` if `bits[left] == 0` and advance `left`." },
    { uz: "Har qadamda `best = max(best, right - left + 1)` ni yangilang.", ru: "Обновляйте `best = max(best, right - left + 1)` на каждом шаге.", en: "Update `best = max(best, right - left + 1)` at each `right`." },
  ],
  "longest-k-distinct-chars": [
    { uz: "Oynadagi belgilar chastotasini `freq` lug'atida saqlang (`k <= 0` -> `0`).", ru: "Храните частоты символов окна в словаре `freq` (`k <= 0` -> `0`).", en: "Keep window character counts in `freq` (return `0` if `k <= 0`)." },
    { uz: "`len(freq) > k` bo'lganda `freq[s[left]]` ni kamaytirib, `0` bo'lsa kalitni `del` qiling.", ru: "Пока `len(freq) > k`, уменьшайте частоту `s[left]` и удаляйте ключ при `0`.", en: "While `len(freq) > k`, decrement `s[left]` and delete the key if its count hits `0`." },
    { uz: "Yaroqli oynaning `right - left + 1` uzunligidan maksimumini oling.", ru: "Обновляйте максимум по `right - left + 1`.", en: "Update `best` with `right - left + 1` after restoring validity." },
  ],
  "has-anagram-window": [
    { uz: "`len(pattern) == 0` -> `True`, `len(pattern) > len(text)` -> `False`.", ru: "Пустой `pattern` -> `True`, шаблон длиннее текста -> `False`.", en: "Return `True` for empty `pattern`, `False` when `len(pattern) > len(text)`." },
    { uz: "`26` talik `need` va `win` chastota massivlarini `pattern` uzunligidagi oynada yuriting.", ru: "Ведите два массива на `26` частот для окна длины `len(pattern)`.", en: "Maintain 26-bucket `need` and `win` frequency arrays across a window of size `len(pattern)`." },
    { uz: "Har qadamda kiruvchi harfni `+1`, chiquvchini `-1` qilib `need == win` ni tekshiring.", ru: "При сдвиге обновляйте входящую и выходящую буквы и сравнивайте `need == win`.", en: "Increment the entering letter, decrement the leaving letter, and check `need == win`." },
  ],
  "sliding-window-maximums": [
    { uz: "`collections.deque` ichida qiymatlarni emas, indekslarni kamayuvchi tartibda saqlang.", ru: "Храните в `collections.deque` индексы элементов в порядке убывания значений.", en: "Store indices (not values) in a decreasing `collections.deque`." },
    { uz: "Oldindan oynadan chiqqan indekslarni (`dq[0] <= i - k`), orqadan `<= nums[i]` bo'lganlarni o'chiring.", ru: "Спереди удаляйте устаревшие (`dq[0] <= i - k`), сзади — меньшие или равные `nums[i]`.", en: "Pop expired front indices (`dq[0] <= i - k`) and back indices with value `<= nums[i]`." },
    { uz: "`i >= k - 1` bo'lganda har qadamda `nums[dq[0]]` ni natijaga qo'shing.", ru: "При `i >= k - 1` добавляйте `nums[dq[0]]` в результат.", en: "Once `i >= k - 1`, append `nums[dq[0]]` for each window." },
  ],
  "subarrays-exactly-k-distinct": [
    { uz: "Aynan `k` ni `at_most(k) - at_most(k - 1)` ayirmasi bilan hisoblang.", ru: "Сведите задачу к разности `at_most(k) - at_most(k - 1)`.", en: "Decompose exact `k` into `at_most(k) - at_most(k - 1)`." },
    { uz: "`at_most(limit)` da `len(freq) > limit` bo'lguncha oynani chapdan qisqartiring.", ru: "В `at_most(limit)` сужайте окно слева, пока `len(freq) > limit`.", en: "Inside `at_most(limit)`, shrink `left` while `len(freq) > limit` (delete zero keys)." },
    { uz: "Har bir `right` pozitsiyada `total += right - left + 1` qo'shing.", ru: "На каждой позиции `right` прибавляйте `right - left + 1`.", en: "Add `right - left + 1` valid subarrays ending at each `right`." },
  ],
};

export function getProblemHints(slug: string): LocalizedText[] {
  return PROBLEM_HINTS[slug] ?? [];
}
