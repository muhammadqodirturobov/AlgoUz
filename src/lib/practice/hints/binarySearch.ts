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
  ]
};
