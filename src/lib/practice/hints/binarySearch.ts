import type { LocalizedText } from "@/lib/practice/types";

export const BINARY_SEARCH_HINTS: Record<string, LocalizedText[]> = {
  "binary-search-index": [
    {
      "uz": "Massiv o'sish tartibida saralangan, shuningdek har bir qadamda qidiruv oralig'ini teng yarmiga qisqartirish mumkin.",
      "ru": "Массив отсортирован по возрастанию, поэтому на каждом шаге можно отбрасывать половину диапазона.",
      "en": "Because `nums` is sorted in ascending order, comparing the middle element lets you discard half of the search space each step."
    },
    {
      "uz": "`lo = 0` va `hi = len(nums) - 1` chegaralari bilan ikkilik qidiruv (`Binary Search`) qo'llang.",
      "ru": "Примените бинарный поиск с границами `lo = 0` и `hi = len(nums) - 1`.",
      "en": "Use iterative Binary Search with boundaries `lo = 0` and `hi = len(nums) - 1` (`while lo <= hi`)."
    },
    {
      "uz": "`mid = (lo + hi) // 2` ni tekshiring: `nums[mid] < target` bo'lsa `lo = mid + 1`, katta bo'lsa `hi = mid - 1`; sikl tugasa `-1` qaytaring.",
      "ru": "Проверяйте `mid = (lo + hi) // 2`: если `nums[mid] < target`, сдвигайте `lo = mid + 1`, иначе `hi = mid - 1`; если не найдено, верните `-1`.",
      "en": "Compute `mid = (lo + hi) // 2`: move `lo = mid + 1` if `nums[mid] < target`, else `hi = mid - 1`; return `-1` if the loop ends."
    }
  ],
  "lower-bound-insert": [
    {
      "uz": "Agar `target` topilmasa, uni tartib buzilmasdan qo'yish mumkin bo'lgan joy — `nums` dagi `>= target` bo'lgan birinchi element indeksidir.",
      "ru": "Если `target` не найден, позиция для вставки без нарушения порядка — это первый индекс, где `nums[i] >= target`.",
      "en": "If `target` is absent, its insertion index is the first position where `nums[i] >= target` (the lower bound)."
    },
    {
      "uz": "`O(log N)` vaqt talabi uchun `lo = 0` va `hi = len(nums) - 1` chegarali ikkilik qidiruvdan foydalaning.",
      "ru": "Для времени `O(log N)` используйте бинарный поиск с границами `lo = 0` и `hi = len(nums) - 1`.",
      "en": "Use Binary Search with `lo = 0` and `hi = len(nums) - 1` (`while lo <= hi`) to meet the `O(log N)` requirement."
    },
    {
      "uz": "`nums[mid] == target` bo'lsa `mid` ni qaytaring; sikl tugaganda `lo` aynan to'g'ri qo'shilish indeksini ko'rsatib turadi.",
      "ru": "Если `nums[mid] == target`, верните `mid`; после завершения цикла `lo` автоматически указывает на нужный индекс вставки.",
      "en": "Return `mid` on an exact match; when the loop ends without finding `target`, `lo` holds the exact insertion index."
    }
  ],
  "first-last-target-span": [
    {
      "uz": "Oddiy ikkilik qidiruv ixtiyoriy mos indeksda to'xtaydi; bizga esa chap va o'ng chegaralarni alohida topish kerak.",
      "ru": "Обычный бинарный поиск останавливается на любом совпадении; здесь нужны отдельно левая и правая границы.",
      "en": "Standard binary search stops at any matching index; run two boundary searches to locate the leftmost and rightmost occurrences."
    },
    {
      "uz": "`bisect_left` bilan birinchi `>= target` indeksini, `bisect_right` bilan birinchi `> target` indeksini toping.",
      "ru": "Найдите первый индекс `>= target` и первый индекс `> target` двумя бинарными поисками.",
      "en": "Find the first index `>= target` (left bound) and the first index `> target` (right bound)."
    },
    {
      "uz": "Agar `left == len(nums)` yoki `nums[left] != target` bo'lsa `[-1, -1]`, aks holda `[left, right - 1]` qaytaring.",
      "ru": "Если `left == len(nums)` или `nums[left] != target`, верните `[-1, -1]`, иначе `[left, right - 1]`.",
      "en": "If `left == len(nums)` or `nums[left] != target`, return `[-1, -1]`; otherwise return `[left, right - 1]`."
    }
  ],
  "integer-floor-sqrt": [
    {
      "uz": "`x * x <= n` sharti monoton: biror `x` mos kelsa, undan kichik barcha sonlar ham mos keladi.",
      "ru": "Условие `x * x <= n` монотонно: если `x` подходит, то и все меньшие значения тоже подходят.",
      "en": "The predicate `x * x <= n` is monotonic over `[0, n]`, so binary search finds the maximum valid `x` in `O(log n)`."
    },
    {
      "uz": "Qidiruv oralig'ini `lo = 0, hi = n` (yoki `n >= 2` da `n // 2`) qilib oling va `mid * mid` ni `n` bilan solishtiring.",
      "ru": "Ищите на отрезке `lo = 0, hi = n`, сравнивая точное целое произведение `mid * mid` с `n`.",
      "en": "Search `[0, n]` comparing exact integer `mid * mid` against `n` to avoid floating-point rounding."
    },
    {
      "uz": "`mid * mid <= n` bo'lsa `ans = mid` saqlab `lo = mid + 1`, aks holda `hi = mid - 1` siljiting.",
      "ru": "Если `mid * mid <= n`, сохраняйте `ans = mid` и двигайте `lo = mid + 1`, иначе `hi = mid - 1`.",
      "en": "When `mid * mid <= n`, record `ans = mid` and advance `lo = mid + 1`; otherwise shrink `hi = mid - 1`."
    }
  ],
  "smallest-char-above": [
    {
      "uz": "Maqsad `target` ga teng emas, undan qat'iy katta (`ch > target`) birinchi harfni topishdir.",
      "ru": "Нужно найти первую букву строго больше `target` (`ch > target`).",
      "en": "You need the upper bound: the first index where `letters[i] > target` strictly."
    },
    {
      "uz": "`lo = 0, hi = len(letters)` oralig'ida `letters[mid] <= target` bo'lsa `lo = mid + 1`, aks holda `hi = mid` qiling.",
      "ru": "На диапазоне `lo = 0, hi = len(letters)`: если `letters[mid] <= target`, то `lo = mid + 1`, иначе `hi = mid`.",
      "en": "Run binary search on `[0, len(letters)]`: move `lo = mid + 1` when `letters[mid] <= target`, else `hi = mid`."
    },
    {
      "uz": "Sikl tugaganda `letters[lo % len(letters)]` aylanish (wraparound) holatini avtomatik bajaradi.",
      "ru": "После цикла `letters[lo % len(letters)]` автоматически обрабатывает переход к началу списка.",
      "en": "Returning `letters[lo % len(letters)]` cleanly handles wraparound when `lo == len(letters)`."
    }
  ],
  "rotated-array-search": [
    {
      "uz": "Aylantirilgan massivda har qanday `mid` nuqtada `[lo..mid]` yoki `[mid..hi]` yarimdan kamida bittasi albatta saralangan bo'ladi.",
      "ru": "В сдвинутом массиве при любом `mid` хотя бы одна половина (`[lo..mid]` или `[mid..hi]`) строго отсортирована.",
      "en": "At every `mid`, at least one half (`[lo..mid]` or `[mid..hi]`) is guaranteed to remain sorted."
    },
    {
      "uz": "`nums[lo] <= nums[mid]` bo'lsa chap yarim saralangan; `nums[lo] <= target < nums[mid]` ni tekshirib yo'nalish tanlang.",
      "ru": "Если `nums[lo] <= nums[mid]`, отсортирована левая половина — проверьте `nums[lo] <= target < nums[mid]`.",
      "en": "Check if the left half is sorted (`nums[lo] <= nums[mid]`); then test whether `target` lies inside `[nums[lo], nums[mid])`."
    },
    {
      "uz": "Aks holda o'ng yarim saralangan: `nums[mid] < target <= nums[hi]` bo'lsa `lo = mid + 1`, bo'lmasa `hi = mid - 1`.",
      "ru": "Иначе отсортирована правая половина: если `nums[mid] < target <= nums[hi]`, сдвигайте `lo = mid + 1`, иначе `hi = mid - 1`.",
      "en": "Otherwise the right half is sorted: keep `[mid + 1, hi]` if `nums[mid] < target <= nums[hi]`, else `[lo, mid - 1]`."
    }
  ],
  "mountain-ridge-peak": [
    {
      "uz": "Cho'qqigacha qo'shni juftliklarda `heights[i] < heights[i + 1]`, cho'qqidan keyin esa `heights[i] > heights[i + 1]` bajariladi.",
      "ru": "До вершины выполняется `heights[i] < heights[i + 1]`, а после неё — `heights[i] > heights[i + 1]`.",
      "en": "The slope changes exactly once: rising before the peak (`h[i] < h[i + 1]`) and falling after it."
    },
    {
      "uz": "`lo = 0, hi = len(heights) - 1` (`while lo < hi`) oralig'ida `heights[mid]` ni `heights[mid + 1]` bilan solishtiring.",
      "ru": "В цикле `while lo < hi` сравнивайте `heights[mid]` с `heights[mid + 1]`.",
      "en": "Loop while `lo < hi`, comparing `heights[mid]` against `heights[mid + 1]`."
    },
    {
      "uz": "Agar `heights[mid] < heights[mid + 1]` bo'lsa cho'qqi o'ngda (`lo = mid + 1`), aks holda `mid` yoki chapda (`hi = mid`).",
      "ru": "Если `heights[mid] < heights[mid + 1]`, вершина справа (`lo = mid + 1`), иначе `hi = mid`.",
      "en": "If rising (`heights[mid] < heights[mid + 1]`), move `lo = mid + 1`; otherwise move `hi = mid`."
    }
  ],
  "min-shipping-capacity": [
    {
      "uz": "Sig'im qanchalik katta bo'lsa, kerakli kunlar soni shunchalik kam bo'ladi — bu monoton javob oralig'i.",
      "ru": "Чем больше грузоподъёмность, тем меньше требуется дней — это монотонная функция по ответу.",
      "en": "Larger capacity never needs more days, making feasibility monotonic for binary search on the answer."
    },
    {
      "uz": "Minimal mumkin sig'im `max(weights)`, maksimali `sum(weights)`. Berilgan `cap` uchun ochko'z simulyatsiya `O(n)` oladi.",
      "ru": "Диапазон поиска: `[max(weights), sum(weights)]`. Проверка вместимости `cap` жадным проходом занимает `O(n)`.",
      "en": "Search `[max(weights), sum(weights)]` and write a greedy `O(n)` helper counting how many days `cap` requires."
    },
    {
      "uz": "Agar `needed_days(mid) <= days` bo'lsa `hi = mid` (kichikroq sig'im qidiramiz), aks holda `lo = mid + 1`.",
      "ru": "Если `needed_days(mid) <= days`, сдвигаем `hi = mid`, иначе `lo = mid + 1`.",
      "en": "If `needed_days(mid) <= days`, try smaller capacity (`hi = mid`); otherwise raise `lo = mid + 1`."
    }
  ],
  "kth-smallest-matrix-val": [
    {
      "uz": "Matritsadagi qiymatlar `[matrix[0][0], matrix[-1][-1]]` oralig'ida joylashgan; `count_le(mid)` funksiyasini ikkilik qidiruvda ishlating.",
      "ru": "Значения лежат в `[matrix[0][0], matrix[-1][-1]]`; используйте бинарный поиск по значению с подсчётом `count_le(mid)`.",
      "en": "Binary search over the value range `[matrix[0][0], matrix[-1][-1]]` using a helper `count_le(mid)`."
    },
    {
      "uz": "Pastki chap burchak `(n - 1, 0)` dan boshlab: `matrix[r][c] <= mid` bo'lsa `r + 1` ta element qo'shib o'ngga (`c += 1`), aks holda tepaga (`r -= 1`) yuring.",
      "ru": "Идите из левого нижнего угла `(n - 1, 0)`: если `<= mid`, прибавьте `r + 1` и `c += 1`, иначе `r -= 1`.",
      "en": "Walk from the bottom-left corner `(n - 1, 0)`: if `matrix[r][c] <= mid`, add `r + 1` and move right; else move up."
    },
    {
      "uz": "`count_le(mid) >= k` bo'lsa `hi = mid`, aks holda `lo = mid + 1`; yakuniy `lo` har doim matritsa ichidagi haqiqiy element bo'ladi.",
      "ru": "Если `count_le(mid) >= k`, ставьте `hi = mid`, иначе `lo = mid + 1`; итоговый `lo` гарантированно присутствует в матрице.",
      "en": "Shrink `hi = mid` when `count_le(mid) >= k`, else `lo = mid + 1`; the converged `lo` is guaranteed to exist in the matrix."
    }
  ],
  "median-two-sorted-arrays": [
    {
      "uz": "Ikki massivni birlashtirmasdan, qisqaroq massiv `a` ni shunday `i` joyda bo'lingki, `j = (m + n + 1) // 2 - i` bilan chap qismda yarim elementlar yig'ilsin.",
      "ru": "Не сливайте массивы: найдите разрез `i` в меньшем массиве `a`, а `j = (m + n + 1) // 2 - i` в `b`.",
      "en": "Swap so `len(a) <= len(b)`, then binary search partition `i` in `a` with `j = (m + n + 1) // 2 - i` in `b`."
    },
    {
      "uz": "To'g'ri bo'linish sharti: `a_left <= b_right` va `b_left <= a_right` (chegaradan chiqqanda `-inf` va `+inf` oling).",
      "ru": "Корректный разрез: `a_left <= b_right` и `b_left <= a_right` (вне границ используйте `-inf` и `+inf`).",
      "en": "A valid partition satisfies `a_left <= b_right` and `b_left <= a_right`, using `-inf`/`+inf` sentinels at boundaries."
    },
    {
      "uz": "Toq umumiy uzunlikda `float(max(a_left, b_left))`, juftda `(max(a_left, b_left) + min(a_right, b_right)) / 2.0` qaytaring.",
      "ru": "При нечётной суммарной длине верните `float(max(a_left, b_left))`, при чётной — среднее с `min(a_right, b_right)`.",
      "en": "Return `float(max(a_left, b_left))` for odd total length, or the average with `min(a_right, b_right)` for even length."
    }
  ]
};
