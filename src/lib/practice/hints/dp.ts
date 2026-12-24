import type { LocalizedText } from "@/lib/practice/types";

export const DP_HINTS: Record<string, LocalizedText[]> = {
  "climbing-stairs-ways": [
    {
      "uz": "`i`-pog'onaga faqat `(i - 1)`-pog'onadan `1` qadam yoki `(i - 2)`-pog'onadan `2` qadam tashlab chiqish mumkin.",
      "ru": "На `i`-ю ступеньку можно попасть только с `(i - 1)`-й за 1 шаг или с `(i - 2)`-й за 2 шага.",
      "en": "To reach step `i`, your last move must come from step `i - 1` (1 step) or step `i - 2` (2 steps)."
    },
    {
      "uz": "Bu Fibonachchi ketma-ketligiga o'xshash dinamik dasturlash (`DP`) masalasi: `ways(i) = ways(i - 1) + ways(i - 2)`.",
      "ru": "Это задача динамического программирования, сводящаяся к числам Фибоначчи: `ways(i) = ways(i - 1) + ways(i - 2)`.",
      "en": "This forms a Fibonacci-style DP recurrence: `ways(i) = ways(i - 1) + ways(i - 2)`."
    },
    {
      "uz": "`n <= 2` holatlarni alohida qaytaring, qolganlari uchun esa faqat oxirgi ikki qiymatni (`prev1`, `prev2`) saqlab `O(1)` xotirada hisoblang.",
      "ru": "Обработайте `n <= 2` как базовый случай, а далее храните только два предыдущих значения (`prev1`, `prev2`) для решения за `O(1)` памяти.",
      "en": "Return `n` directly for `n <= 2`, and iterate from `3` to `n` keeping only two rolling variables (`O(1)` space)."
    }
  ],
  "max-subarray-kadane": [
    {
      "uz": "Agar joriy qism massiv yig'indisi manfiy bo'lib qolsa, uni keyingi elementga qo'shish faqat yig'indini kamaytiradi.",
      "ru": "Если текущая сумма подмассива стала отрицательной, продлевать её дальше невыгодно — лучше начать заново с нового элемента.",
      "en": "If your running subarray sum drops below zero, carrying it forward only hurts future sums—starting fresh is better."
    },
    {
      "uz": "Kadane algoritmidan foydalaning: har bir elementda `curr = max(x, curr + x)` va `best = max(best, curr)` ni yangilang.",
      "ru": "Примените алгоритм Кадане: на каждом шаге обновляйте `curr = max(x, curr + x)` и `best = max(best, curr)`.",
      "en": "Use Kadane's Algorithm: at each number `x`, update `curr = max(x, curr + x)` and `best = max(best, curr)`."
    },
    {
      "uz": "Barcha sonlar manfiy bo'lishi mumkinligi sababli `curr` va `best` ni `0` emas, `nums[0]` dan boshlang.",
      "ru": "Так как все числа могут быть отрицательными, инициализируйте `curr` и `best` значением `nums[0]`, а не `0`.",
      "en": "Initialize both `curr` and `best` to `nums[0]` (not `0`) so arrays with all negative numbers return the largest negative value."
    }
  ],
  "coin-change-min": [
    {
      "uz": "Eng katta tangadan boshlab olish (greedy) har doim ham eng kam tanga bermaydi — barcha kichik summalar uchun optimal javoblarni qurish kerak.",
      "ru": "Жадный выбор самой крупной монеты не всегда даёт минимум монет — нужно вычислять оптимальный ответ для всех промежуточных сумм.",
      "en": "A greedy choice (always picking the largest coin) can fail; instead, build optimal counts for every sub-amount from `1` to `amount`."
    },
    {
      "uz": "Pastdan yuqoriga dinamik dasturlash (`Bottom-Up DP`) jadvali `dp` yarating: `dp[x]` — `x` summani yig'ish uchun eng kam tangalar soni.",
      "ru": "Создайте таблицу восходящего ДП (`dp`), где `dp[x]` — минимальное число монет для суммы `x`.",
      "en": "Use bottom-up 1D DP where `dp[x]` stores the minimum coins needed to form sum `x`."
    },
    {
      "uz": "`dp = [amount + 1] * (amount + 1)` va `dp[0] = 0` deb oling; har bir `x` va `c` tanga uchun `x >= c` bo'lsa `dp[x] = min(dp[x], dp[x - c] + 1)` ni hisoblang.",
      "ru": "Инициализируйте `dp = [amount + 1] * (amount + 1)` и `dp[0] = 0`; для каждой суммы `x` и монеты `c <= x` обновляйте `dp[x] = min(dp[x], dp[x - c] + 1)`.",
      "en": "Initialize `dp = [amount + 1] * (amount + 1)` with `dp[0] = 0`; transition `dp[x] = min(dp[x], dp[x - c] + 1)` and return `-1` if `dp[amount] > amount`."
    }
  ],
  "min-cost-stair-climb": [
    {
      "uz": "`i`-pog'onaga `(i - 1)` yoki `(i - 2)` dan chiqiladi; eng arzon yo'l `min(prev1, prev2) + cost[i]`.",
      "ru": "На ступень `i` можно попасть с `i - 1` или `i - 2`: `dp[i] = cost[i] + min(dp[i-1], dp[i-2])`.",
      "en": "Reaching step `i` costs `cost[i] + min(dp[i - 1], dp[i - 2])`."
    },
    {
      "uz": "Yuqori qatlam (`len(cost)`) ga yetish uchun `prev1` va `prev2` ning kichigini qaytaring.",
      "ru": "Финал находится за последней ступенькой, поэтому ответ равен `min(prev1, prev2)`.",
      "en": "Finish past the last step by returning `min(prev1, prev2)`."
    },
    {
      "uz": "`len(cost) < 2` bo'lsa darhol `0` qaytaring (boshidan 0 yoki 1 dan o'tib ketish mumkin).",
      "ru": "При `len(cost) < 2` сразу возвращайте `0`.",
      "en": "Return `0` immediately when `len(cost) < 2`."
    }
  ],
  "house-robber-max": [
    {
      "uz": "Har bir elementda ikkita tanlov bor: olish (`prev2 + x`) yoki o'tkazib yuborish (`prev1`).",
      "ru": "Для каждого дома два выбора: взять (`prev2 + x`) или пропустить (`prev1`).",
      "en": "At each house choose the best of skipping (`prev1`) or taking (`prev2 + x`)."
    },
    {
      "uz": "Faqat oxirgi ikki DP qiymatini (`prev2 = 0, prev1 = 0`) saqlash `O(1)` xotira beradi.",
      "ru": "Храните только две переменные `prev2, prev1 = 0, 0` для `O(1)` памяти.",
      "en": "Two rolling variables `prev2, prev1 = 0, 0` achieve `O(1)` extra space."
    },
    {
      "uz": "Har qadamda `prev2, prev1 = prev1, max(prev1, prev2 + x)` qilib yangilang.",
      "ru": "Обновляйте `prev2, prev1 = prev1, max(prev1, prev2 + x)`.",
      "en": "Update `prev2, prev1 = prev1, max(prev1, prev2 + x)` on each item."
    }
  ],
  "unique-grid-paths": [
    {
      "uz": "Har bir `(r, c)` katakka tepadan `(r - 1, c)` yoki chapdan `(r, c - 1)` kelish mumkin.",
      "ru": "В клетку `(r, c)` можно прийти только сверху или слева.",
      "en": "Every cell `(r, c)` is entered strictly from `(r - 1, c)` or `(r, c - 1)`."
    },
    {
      "uz": "Birinchi satr va birinchi ustundagi barcha kataklarga faqat `1` xil yo'l bor.",
      "ru": "Первая строка и первый столбец содержат только единицы.",
      "en": "Initialize the top row and left column to `1`."
    },
    {
      "uz": "1D optimallashtirish: `dp = [1] * n` dan boshlab har satrda `dp[c] += dp[c - 1]` bajaring.",
      "ru": "1D оптимизация: начните с `dp = [1] * n` и обновляйте `dp[c] += dp[c - 1]`.",
      "en": "Optimize to 1D space with `dp = [1] * n` and update `dp[c] += dp[c - 1]` for each remaining row."
    }
  ],
  "longest-increasing-subseq": [
    {
      "uz": "Har bir `L` uzunlikdagi o'suvchi qism ketma-ketlikning eng kichik oxirgi qiymatini `tails` massivida saqlang.",
      "ru": "Поддерживайте массив `tails`, где `tails[i]` — минимальный хвост возрастающей подпоследовательности длины `i + 1`.",
      "en": "Maintain `tails` where `tails[i]` is the smallest ending value of any increasing subsequence of length `i + 1`."
    },
    {
      "uz": "`tails` har doim saralangan bo'ladi — `bisect_left(tails, x)` bilan almashtirish indeksini `O(log n)` da toping.",
      "ru": "Массив `tails` отсортирован: ищите позицию через `bisect_left(tails, x)` за `O(log n)`.",
      "en": "Use `bisect_left(tails, x)` (strictly increasing!) to locate the replacement index in `O(log n)`."
    },
    {
      "uz": "`pos == len(tails)` bo'lsa `tails.append(x)`, aks holda `tails[pos] = x`; javob `len(tails)`.",
      "ru": "Если `pos == len(tails)`, добавьте `x`, иначе замените `tails[pos] = x`. Ответ — `len(tails)`.",
      "en": "Append `x` if `pos == len(tails)` else overwrite `tails[pos] = x`; return `len(tails)`."
    }
  ],
  "longest-common-subseq": [
    {
      "uz": "`dp[i][j]` — `a[:i]` va `b[:j]` prefikslarining eng uzun umumiy qism ketma-ketlik uzunligi.",
      "ru": "`dp[i][j]` хранит длину LCS для префиксов `a[:i]` и `b[:j]`.",
      "en": "Let `dp[i][j]` be the LCS length of prefixes `a[:i]` and `b[:j]`."
    },
    {
      "uz": "Agar `a[i - 1] == b[j - 1]` bo'lsa `1 + dp[i - 1][j - 1]`, aks holda `max(dp[i - 1][j], dp[i][j - 1])`.",
      "ru": "При совпадении символов: `1 + dp[i - 1][j - 1]`, иначе `max(dp[i - 1][j], dp[i][j - 1])`.",
      "en": "When `a[i - 1] == b[j - 1]`, take `1 + dp[i - 1][j - 1]`; otherwise take `max(dp[i - 1][j], dp[i][j - 1])`."
    },
    {
      "uz": "`0`-satr va `0`-ustun nolga teng bo'lib bo'sh satr asosini avtomatik qoplaydi.",
      "ru": "Нулевые строка и столбец автоматически обрабатывают пустые префиксы.",
      "en": "Zero-padded row 0 and column 0 handle empty prefixes naturally."
    }
  ],
  "partition-equal-subset": [
    {
      "uz": "Umumiy yig'indi `total` toq bo'lsa teng ikkiga bo'lish mutlaqo mumkin emas (`False`).",
      "ru": "Если общая сумма `total` нечётна, разбиение невозможно (`False`).",
      "en": "If the total sum is odd, equal partitioning is immediately impossible (`False`)."
    },
    {
      "uz": "Masala `target = total // 2` summasini yig'ish mumkinmi degan 0/1 Knapsack (subset sum) savoliga aylanadi.",
      "ru": "Задача сводится к проверке, можно ли набрать сумму `total // 2`.",
      "en": "Reduce the problem to 0/1 subset sum asking whether `target = total // 2` is reachable."
    },
    {
      "uz": "`dp` bool massivida har bir `x` uchun `target` dan `x` gacha TESKARI yuring (`dp[s] = dp[s] or dp[s - x]`).",
      "ru": "Обновляйте `dp[s]` в обратном порядке от `target` до `x`, чтобы не использовать число дважды.",
      "en": "Iterate `s` backward from `target` down to `x` so each element is used at most once."
    }
  ],
  "knapsack-max-value": [
    {
      "uz": "`dp[c]` — sig'imi `c` bo'lganda olinishi mumkin bo'lgan maksimal qiymat.",
      "ru": "`dp[c]` — максимальная ценность при вместимости `c`.",
      "en": "Let `dp[c]` track the maximum value achievable within weight capacity `c`."
    },
    {
      "uz": "Har bir buyumni faqat BIR MARTA ishlatish uchun `c` ni `cap` dan `w` gacha TESKARI tartibda yuriting!",
      "ru": "Итерируйте вместимость в обратном порядке `range(cap, w - 1, -1)`, чтобы не взять предмет повторно.",
      "en": "Loop `c` downward (`range(cap, w - 1, -1)`) so each item contributes at most once."
    },
    {
      "uz": "O'tish formulasi: `dp[c] = max(dp[c], dp[c - w] + val)`; yakunda `dp[cap]` ni qaytaring.",
      "ru": "Переход: `dp[c] = max(dp[c], dp[c - w] + val)`; ответ — `dp[cap]`.",
      "en": "Transition `dp[c] = max(dp[c], dp[c - w] + val)` and return `dp[cap]`."
    }
  ]
};
