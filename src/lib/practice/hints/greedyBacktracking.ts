import type { LocalizedText } from "@/lib/practice/types";

export const GREEDY_BACKTRACKING_HINTS: Record<string, LocalizedText[]> = {
  "assign-cookies-greedy": [
    {
      "uz": "Eng kam talabli bolaga unga yetadigan eng kichik pechenyeni berish kattaroq pechenyelarni qolgan bolalarga saqlaydi.",
      "ru": "Давайте самому нетребовательному ребёнку наименьшее подходящее печенье.",
      "en": "Satisfy the least greedy child with the smallest cookie that fits, saving bigger cookies for greedier children."
    },
    {
      "uz": "Ikkala ro'yxatni ham o'sish tartibida saralab, ikki ko'rsatkich (`i`, `j`) bilan yuriting.",
      "ru": "Отсортируйте оба списка по возрастанию и пройдите двумя указателями `i` и `j`.",
      "en": "Sort both lists ascending and advance two pointers `i` (children) and `j` (cookies)."
    },
    {
      "uz": "`cookies[j] >= greed[i]` bo'lsa `i += 1`, har doim `j += 1`; yakunida `i` ni qaytaring.",
      "ru": "При `cookies[j] >= greed[i]` сдвигайте `i += 1`; `j` увеличивается всегда. Ответ — `i`.",
      "en": "Advance `i` only when `cookies[j] >= greed[i]`, always advance `j`, and return `i`."
    }
  ],
  "lemonade-change-check": [
    {
      "uz": "`20` kupurasi hech qachon qaytim sifatida berilmaydi — faqat `5` va `10` sonini sanash kifoya.",
      "ru": "Купюра `20` никогда не используется для сдачи — храните только счётчики `5` и `10`.",
      "en": "Bills of `20` can never be returned as change, so only track counts of `5` and `10`."
    },
    {
      "uz": "`20` kelganda uchta `5` berishdan ko'ra `10 + 5` berish afzalroq, chunki `5` hamma joyda kerak.",
      "ru": "При оплате `20` сначала пытайтесь выдать `10 + 5`, чтобы сберечь пятёрки.",
      "en": "For a `20` bill, greedily give `10 + 5` before falling back to three `5`s."
    },
    {
      "uz": "Istalgan paytda `fives < 0` bo'lib qolsa darhol `False` qaytaring.",
      "ru": "Если в любой момент `fives < 0`, верните `False`.",
      "en": "Return `False` immediately whenever you cannot make exact change."
    }
  ],
  "max-nonoverlap-intervals": [
    {
      "uz": "Eng erta tugaydigan uchrashuvni tanlash keyingi uchrashuvlar uchun maksimal bo'sh vaqt qoldiradi.",
      "ru": "Выбор интервала с самым ранним концом оставляет максимум времени для остальных.",
      "en": "Always picking the interval that finishes earliest maximizes remaining room."
    },
    {
      "uz": "`intervals` ni tugash vaqti `x[1]` bo'yicha o'sish tartibida saralang.",
      "ru": "Отсортируйте интервалы по концу `x[1]`.",
      "en": "Sort intervals by end time ascending (`key=lambda x: x[1]`)."
    },
    {
      "uz": "`start >= last_end` bo'lsa hisoblagichni `+1` oshirib `last_end = end` qiling.",
      "ru": "Если `start >= last_end`, прибавляйте `1` и обновляйте `last_end = end`.",
      "en": "Whenever `start >= last_end`, accept the interval and update `last_end = end`."
    }
  ],
  "jump-game-min-steps": [
    {
      "uz": "Har bir sakrashni BFS qatlami kabi ko'ring: `[0..cur_end]` oralig'idan yetish mumkin bo'lgan eng uzoq nuqta `farthest`.",
      "ru": "Рассматривайте прыжки как уровни BFS: `cur_end` — конец текущего прыжка, `farthest` — максимум следующего.",
      "en": "Treat each jump as a BFS layer covering indices up to `cur_end`, tracking the `farthest` reachable next index."
    },
    {
      "uz": "`i == cur_end` ga yetganda yangi sakrash qo'shing (`jumps += 1`, `cur_end = farthest`).",
      "ru": "Достигнув `i == cur_end`, увеличивайте `jumps` и сдвигайте `cur_end = farthest`.",
      "en": "When `i` reaches `cur_end`, increment `jumps` and advance `cur_end = farthest`."
    },
    {
      "uz": "Agar `cur_end <= i` qolib ketsa (`farthest <= i`), oxirigacha yetib bo'lmaydi (`-1`).",
      "ru": "Если `farthest <= i`, продвинуться дальше невозможно — верните `-1`.",
      "en": "If `farthest <= i` before reaching the end, return `-1`."
    }
  ],
  "gas-station-circuit": [
    {
      "uz": "Agar `sum(gas) < sum(cost)` bo'lsa hech qaysi stansiyadan aylanib chiqib bo'lmaydi (`-1`).",
      "ru": "Если `sum(gas) < sum(cost)`, решения точно нет (`-1`).",
      "en": "If total gas is less than total cost, no starting station can succeed (`-1`)."
    },
    {
      "uz": "`start` dan `i` ga borib yoqilg'i `< 0` bo'lsa, `start..i` orasidagi birorta stansiya ham ishlamaydi.",
      "ru": "Если бак ушёл в минус на `i`, ни одна станция от `start` до `i` не подойдёт.",
      "en": "If the tank goes negative at `i`, every station in `start..i` is disqualified."
    },
    {
      "uz": "Shunda `start = i + 1` va `tank = 0` ga tiklang; yakunda `total >= 0` bo'lsa `start` ni qaytaring.",
      "ru": "Сбрасывайте `start = i + 1` и `tank = 0`; в конце верните `start` при `total >= 0`.",
      "en": "Reset `start = i + 1` and `tank = 0`; return `start` if `total >= 0` else `-1`."
    }
  ],
  "generate-unique-subsets": [
    {
      "uz": "Chiqish leksikografik tartibda bo'lishi uchun avval `arr = sorted(nums)` qilib oling.",
      "ru": "Сначала отсортируйте входной список `arr = sorted(nums)`.",
      "en": "Sort `nums` first so every generated subset and the overall order stay deterministic."
    },
    {
      "uz": "Har bir `dfs(idx)` chaqiruvida joriy `path[:]` nusxasini natijaga qo'shing.",
      "ru": "На каждом входе в `dfs(idx)` добавляйте копию `path[:]` в результат.",
      "en": "Record `path[:]` at each recursion call before exploring further choices."
    },
    {
      "uz": "`for i in range(idx, len(arr)):` siklida `path.append(arr[i])`, `dfs(i + 1)`, `path.pop()` bajaring.",
      "ru": "В цикле `for i in range(idx, len(arr)):` добавляйте элемент, вызывайте `dfs(i + 1)` и откатывайте `pop()`.",
      "en": "Loop `i` from `idx` to end: push `arr[i]`, recurse with `i + 1`, then pop to backtrack."
    }
  ],
  "combination-sum-targets": [
    {
      "uz": "`candidates` ni saralab oling: agar `c > rem` bo'lsa qolgan barcha nomzodlarni `break` bilan kesib tashlang.",
      "ru": "Отсортируйте `candidates`, чтобы при `c > rem` сразу завершать цикл (`break`).",
      "en": "Sort `candidates` so you can prune the entire loop via `break` once `cand > remaining`."
    },
    {
      "uz": "Bir sonni qayta ishlatish mumkinligi uchun rekursiyada `i + 1` emas, `i` uzating!",
      "ru": "Поскольку числа можно повторять, передавайте в рекурсию индекс `i`, а не `i + 1`.",
      "en": "Because candidates are reusable, recurse with index `i` (not `i + 1`) to avoid duplicates while allowing reuse."
    },
    {
      "uz": "`rem == 0` bo'lganda `path[:]` nusxasini saqlang.",
      "ru": "При `rem == 0` сохраняйте копию `path[:]`.",
      "en": "When `remaining == 0`, append a copy `path[:]` to results."
    }
  ],
  "n-queens-count": [
    {
      "uz": "Har bir satrga aynan bitta malika qo'yiladi — faqat ustun va ikkala diagonalni `set` da tekshiring.",
      "ru": "Ставим по одному ферзю в строку; занятые столбцы и диагонали отслеживаем в множествах `set`.",
      "en": "Place one queen per row and track occupied columns and both diagonals in sets for `O(1)` checks."
    },
    {
      "uz": "Bosh diagonalda `r - c`, yon diagonalda `r + c` qiymati o'zgarmas (invariant) bo'ladi.",
      "ru": "Главная диагональ задаётся `r - c`, побочная — `r + c`.",
      "en": "All squares on the same main diagonal share `r - c`; anti-diagonals share `r + c`."
    },
    {
      "uz": "Qaytganda (backtrack) ustun va ikki diagonalni to'plamlardan olib tashlashni unutmang.",
      "ru": "Не забудьте удалять столбец и обе диагонали при откате.",
      "en": "Remove `c`, `r - c`, and `r + c` from the sets right after the recursive call returns."
    }
  ]
};
