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
  ]
};
