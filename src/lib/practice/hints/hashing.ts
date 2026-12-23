import type { LocalizedText } from "@/lib/practice/types";

export const HASHING_HINTS: Record<string, LocalizedText[]> = {
  "first-unique-char": [
    {
      "uz": "Biror belgi takrorlanmas ekanini bilish uchun avval satrdagi har bir belgi necha marta uchrashini sanab chiqish kerak.",
      "ru": "Чтобы узнать, уникален ли символ, сначала нужно подсчитать частоту каждого символа во всей строке.",
      "en": "To know whether a character is unique, you first need the frequency count of every character in `s`."
    },
    {
      "uz": "Belgilar chastotasini xesh-jadval (`dict` yoki `collections.Counter`) da saqlang — bu `O(n)` vaqt oladi.",
      "ru": "Сохраните частоты символов в хеш-таблице (`dict` или `collections.Counter`) — это займёт `O(n)` времени.",
      "en": "Build a frequency map (`dict` or `collections.Counter`) in a first pass over `s` (`O(n)` time)."
    },
    {
      "uz": "Ikkinchi marta `enumerate(s)` bilan yurib, chastotasi `1` ga teng bo'lgan birinchi indeksni qaytaring; topilmasa `-1` qaytaring.",
      "ru": "Во втором проходе через `enumerate(s)` верните первый индекс с частотой `1`; если такого нет, верните `-1`.",
      "en": "Make a second pass with `enumerate(s)` and return the first index whose frequency is `1`, or `-1` if none exists."
    }
  ],
  "two-sum-indices": [
    {
      "uz": "Agar joriy son `num` bo'lsa, juftlik hosil qilish uchun oldingi elementlar orasida `target - num` qiymati bor-yo'qligini bilish kifoya.",
      "ru": "Для текущего числа `num` достаточно проверить, встречалось ли ранее значение `target - num`.",
      "en": "For each `num`, you only need to know whether `target - num` has already appeared earlier in the list."
    },
    {
      "uz": "Ko'rilgan sonlarni qiymat -> indeks ko'rinishida xesh-jadvalda (`seen = {}`) saqlab, qidiruvni `O(n)` dan `O(1)` ga tushiring.",
      "ru": "Сохраняйте просмотренные числа в словаре `seen = {}` (значение -> индекс), чтобы искать пару за `O(1)`.",
      "en": "Store previously seen numbers in a hash map (`seen = {}`) mapping value to index for `O(1)` lookup."
    },
    {
      "uz": "Avval `need = target - num` ning `seen` da borligini tekshiring, shundan keyingina `seen[num] = i` ni yozing (bitta elementni ikki marta ishlatmaslik uchun).",
      "ru": "Сначала проверьте наличие `need = target - num` в `seen`, и только потом записывайте `seen[num] = i`, чтобы не использовать один элемент дважды.",
      "en": "Check if `need = target - num` is in `seen` before inserting `seen[num] = i` so an element is never paired with itself."
    }
  ],
  "subarray-sum-equals-k": [
    {
      "uz": "Ro'yxatda manfiy sonlar ham bo'lishi mumkin, shuning uchun sirpanuvchi oyna (`Sliding Window`) ishlamaydi — prefiks yig'indilar xossasidan foydalanish kerak.",
      "ru": "В массиве могут быть отрицательные числа, поэтому скользящее окно не подходит — используйте свойство префиксных сумм.",
      "en": "Because `nums` may contain negative numbers, a sliding window cannot shrink reliably; use prefix sums instead."
    },
    {
      "uz": "Agar joriy prefiks yig'indisi `prefix` bo'lsa va oldin `prefix - k` ga teng prefiks yig'indisi uchragan bo'lsa, ular orasidagi qism massiv yig'indisi `k` ga teng bo'ladi.",
      "ru": "Если текущая префиксная сумма равна `prefix`, а ранее встречалась сумма `prefix - k`, то подмассив между ними имеет сумму `k`.",
      "en": "Any earlier prefix sum equal to `prefix - k` forms a contiguous subarray ending here with sum `k`."
    },
    {
      "uz": "`counts = {0: 1}` lug'atida prefiks yig'indilar sonini saqlang; har qadamda `ans += counts.get(prefix - k, 0)` qo'shib, `counts[prefix]` ni yangilang.",
      "ru": "Храните количество префиксных сумм в словаре `counts = {0: 1}`; прибавляйте `counts.get(prefix - k, 0)` и затем обновляйте `counts[prefix]`.",
      "en": "Track prefix sum frequencies in `counts = {0: 1}`, add `counts.get(prefix - k, 0)` to your answer, then increment `counts[prefix]`."
    }
  ],
  "check-anagram-pair": [
    {
      "uz": "Anagramma bo'lishi uchun uzunliklar teng va har bir belgining soni bir xil bo'lishi kerak.",
      "ru": "Для анаграмм должны совпадать длины строк и частота каждого символа.",
      "en": "Anagrams must have identical length and identical character frequencies."
    },
    {
      "uz": "`set(a) == set(b)` yetarli emas, chunki takrorlanishlar sonini e'tiborsiz qoldiradi.",
      "ru": "Сравнение множеств `set(a) == set(b)` теряет количество повторений.",
      "en": "Comparing sets alone loses duplicate counts (e.g. `\"aacc\"` vs `\"ccac\"`)."
    },
    {
      "uz": "`from collections import Counter` orqali `len(a) == len(b) and Counter(a) == Counter(b)` ni qaytaring.",
      "ru": "Используйте `Counter`: верните `len(a) == len(b) and Counter(a) == Counter(b)`.",
      "en": "Return `len(a) == len(b) and Counter(a) == Counter(b)` in `O(n)` time."
    }
  ],
  "has-duplicate-ticket": [
    {
      "uz": "Har bir elementni qolganlari bilan solishtirish `O(n^2)` vaqt oladi; `set` bilan qidiruv `O(1)`.",
      "ru": "Попарное сравнение работает за `O(n^2)`; поиск во множестве `set` занимает `O(1)`.",
      "en": "Comparing all pairs is `O(n^2)`; checking membership in a `set` is `O(1)`."
    },
    {
      "uz": "Bo'sh `seen = set()` ochib, ro'yxat bo'ylab bitta sikl bilan yuring.",
      "ru": "Создайте пустое множество `seen = set()` и пройдитесь по списку один раз.",
      "en": "Initialize `seen = set()` and scan through `tickets` once."
    },
    {
      "uz": "Agar `x in seen` bo'lsa darhol `True` qaytaring; aks holda `seen.add(x)`. Sikl tugasa `False`.",
      "ru": "Если `x in seen`, сразу верните `True`; иначе `seen.add(x)`. После цикла верните `False`.",
      "en": "Return `True` immediately when `x in seen`; else call `seen.add(x)`. Return `False` at the end."
    }
  ],
  "shared-unique-elements": [
    {
      "uz": "Har bir ro'yxatdagi dublikatlar natijada faqat bir marta ko'rinishi kerak.",
      "ru": "Повторяющиеся элементы должны встречаться в ответе только один раз.",
      "en": "Each shared value should appear only once in the output."
    },
    {
      "uz": "Ikkala ro'yxatni `set(a)` va `set(b)` ga aylantirib, kesishmani (`&`) oling.",
      "ru": "Преобразуйте списки во множества `set(a)` и `set(b)` и возьмите пересечение `&`.",
      "en": "Convert both lists to sets and compute their intersection `set(a) & set(b)`."
    },
    {
      "uz": "Natija o'sish tartibida bo'lishi uchun `sorted(set(a) & set(b))` ni qaytaring.",
      "ru": "Для сортировки по возрастанию верните `sorted(set(a) & set(b))`.",
      "en": "Return `sorted(set(a) & set(b))` for ascending deterministic order."
    }
  ],
  "single-unpaired-badge": [
    {
      "uz": "Har bir ID chastotasini lug'atda sanash (`Counter`) masalani `O(n)` vaqtda hal qiladi.",
      "ru": "Подсчёт частот через `Counter` решает задачу за `O(n)` времени.",
      "en": "Counting occurrences in a hash map (`Counter`) solves this in `O(n)` time."
    },
    {
      "uz": "`O(1)` xotira uchun XOR xossasini ishlating: `x ^ x == 0` va `x ^ 0 == x`.",
      "ru": "Для `O(1)` памяти используйте свойство XOR: `x ^ x == 0` и `x ^ 0 == x`.",
      "en": "For `O(1)` extra space, use XOR cancellation: `x ^ x == 0` and `x ^ 0 == x`."
    },
    {
      "uz": "`acc = 0` dan boshlab barcha elementlarni `acc ^= x` bilan birlashtiring va `acc` ni qaytaring.",
      "ru": "Начните с `acc = 0`, применяйте `acc ^= x` ко всем элементам и верните `acc`.",
      "en": "Fold `acc ^= x` over all badges starting at `0`, then return `acc`."
    }
  ],
  "longest-consecutive-run": [
    {
      "uz": "Sonlarni saralash `O(n log n)` oladi; `set` bilan esa zanjirlarni `O(n)` da topish mumkin.",
      "ru": "Сортировка даёт `O(n log n)`; с помощью `set` можно уложиться в `O(n)`.",
      "en": "Sorting takes `O(n log n)`; a hash set lets you reach `O(n)` time."
    },
    {
      "uz": "Har bir `x in num_set` uchun faqat `x - 1 not in num_set` bo'lgandagina sanoqni boshlang (bu zanjirning haqiqiy boshi).",
      "ru": "Начинайте отсчёт только когда `x - 1 not in num_set` (это начало цепочки).",
      "en": "Only start expanding upward from `x` when `x - 1 not in num_set` (a true sequence start)."
    },
    {
      "uz": "`while y in num_set: y += 1` siklidan so'ng `best = max(best, y - x)` ni yangilang.",
      "ru": "После `while y in num_set: y += 1` обновите `best = max(best, y - x)`.",
      "en": "Walk `y += 1` while `y in num_set`, then update `best = max(best, y - x)`."
    }
  ],
  "longest-balanced-binary": [
    {
      "uz": "`0` larni `-1`, `1` larni `+1` deb almashtirsangiz, muvozanatli qism massiv yig'indisi `0` ga teng bo'ladi.",
      "ru": "Замените `0` на `-1` и `1` на `+1`: сбалансированный отрезок имеет сумму `0`.",
      "en": "Treat `0` as `-1` and `1` as `+1`; a balanced subarray has net balance `0`."
    },
    {
      "uz": "Har bir balans qiymatining birinchi uchragan indeksini `first` lug'atida saqlang (`first = {0: -1}`).",
      "ru": "Сохраняйте первый индекс каждого значения баланса в словаре `first = {0: -1}`.",
      "en": "Store only the earliest index seen for each balance in `first = {0: -1}`."
    },
    {
      "uz": "Agar `bal in first` bo'lsa `best = max(best, i - first[bal])`, aks holda `first[bal] = i` yozing.",
      "ru": "Если `bal in first`, обновите `best = max(best, i - first[bal])`, иначе запишите `first[bal] = i`.",
      "en": "If `bal in first`, update `best = max(best, i - first[bal])`; else store `first[bal] = i`."
    }
  ],
  "group-anagram-counts": [
    {
      "uz": "Anagramma so'zlarni bitta guruhga tushirish uchun ulardan umumiy kanonik kalit yasang.",
      "ru": "Постройте общий канонический ключ, одинаковый для всех слов-анаграмм.",
      "en": "Map every word to a canonical key shared by all of its anagrams."
    },
    {
      "uz": "Eng qulay kalit — `\"\".join(sorted(w))` yoki 26 talik harf chastotasi korteji `tuple(counts)`.",
      "ru": "Удобный ключ — `\"\".join(sorted(w))` либо кортеж из 26 частот `tuple(counts)`.",
      "en": "Use either `\"\".join(sorted(w))` or an immutable 26-letter frequency `tuple(counts)`."
    },
    {
      "uz": "Bo'sh ro'yxatda `0` qaytaring; aks holda har bir kalit sonini lug'atda sanab `max(groups.values())` ni qaytaring.",
      "ru": "Для пустого списка верните `0`; иначе подсчитайте размеры групп и верните `max(groups.values())`.",
      "en": "Return `0` if empty; otherwise count words per key and return `max(groups.values())`."
    }
  ],
  "count-k-diff-pairs": [
    {
      "uz": "`k < 0` bo'lganda shart bo'yicha javob har doim `0`.",
      "ru": "Если `k < 0`, по условию ответ всегда `0`.",
      "en": "When `k < 0`, return `0` immediately."
    },
    {
      "uz": "`freq = Counter(nums)` bilan har bir noyob qiymatni faqat bir marta ko'ring.",
      "ru": "Посчитайте частоты в `freq = Counter(nums)` и переберите уникальные ключи.",
      "en": "Count frequencies in `freq = Counter(nums)` and inspect each unique value once."
    },
    {
      "uz": "`k == 0` bo'lsa `freq[x] >= 2` ni, `k > 0` bo'lsa `x + k in freq` ni sanang.",
      "ru": "При `k == 0` считайте ключи с `freq[x] >= 2`, при `k > 0` — с `x + k in freq`.",
      "en": "For `k == 0`, count keys with `cnt >= 2`; for `k > 0`, count keys where `x + k in freq`."
    }
  ],
  "count-zero-sum-quads": [
    {
      "uz": "To'rtta sikl `O(n^4)` bo'ladi; ro'yxatlarni `(a, b)` va `(c, d)` juftliklariga bo'lib yeching.",
      "ru": "Четыре цикла дают `O(n^4)`; разбейте списки на две пары `(a, b)` и `(c, d)`.",
      "en": "Four loops are `O(n^4)`; split the lists into two pairs: `(a, b)` and `(c, d)`."
    },
    {
      "uz": "Barcha `x + y` (`a` va `b` dan) yig'indilarining chastotasini `ab_sums = Counter(...)` da saqlang (nuqsonli `set` ishlatmang!).",
      "ru": "Сохраните частоты всех сумм `x + y` из `a` и `b` в `ab_sums = Counter(...)`.",
      "en": "Store frequencies of every `x + y` pair sum from `a` and `b` in a `Counter` (not a `set`)."
    },
    {
      "uz": "Har bir `z in c`, `w in d` uchun `total += ab_sums.get(-(z + w), 0)` qo'shing.",
      "ru": "Для каждой пары `z in c`, `w in d` прибавляйте `ab_sums.get(-(z + w), 0)`.",
      "en": "For each `z in c` and `w in d`, add `ab_sums.get(-(z + w), 0)` to `total`."
    }
  ]
};
