import type { LocalizedText } from "@/lib/practice/types";

export const HEAPS_HINTS: Record<string, LocalizedText[]> = {
  "last-stone-survivor": [
    {
      "uz": "Har qadamda eng og'ir ikkita toshni `O(log n)` da olish uchun maksimum uyum (max-heap) kerak.",
      "ru": "Для быстрого извлечения двух самых тяжёлых камней за `O(log n)` нужна макс-куча.",
      "en": "Use a max-heap so extracting the two heaviest stones takes `O(log n)` per collision."
    },
    {
      "uz": "Python `heapq` faqat min-uyum beradi: barcha qiymatlarni manfiy qilib (`[-s for s in stones]`) `heapq.heapify` chaqiring.",
      "ru": "В Python `heapq` — мин-куча; сохраняйте отрицательные веса `[-s for s in stones]`.",
      "en": "Python's `heapq` is a min-heap; negate weights (`[-s for s in stones]`) and call `heapq.heapify`."
    },
    {
      "uz": "`y != x` bo'lsa `-(y - x)` ni qayta uyumga qo'shing; sikl tugagach uyum bo'sh bo'lsa `0`, aks holda `-heap[0]` qaytaring.",
      "ru": "Если `y != x`, верните `-(y - x)` в кучу; в конце верните `-heap[0]` или `0`.",
      "en": "If `y > x`, push `-(y - x)` back; when fewer than two stones remain, return `-heap[0]` or `0`."
    }
  ],
  "kth-largest-in-stream": [
    {
      "uz": "Bizga faqat eng katta `k` ta element kerak; ularning eng kichigi aynan `k`-chi eng katta son bo'ladi.",
      "ru": "Достаточно хранить только `k` наибольших элементов — минимум среди них и есть ответ.",
      "en": "Keep only the `k` largest elements seen so far; the smallest among them is the `k`-th largest overall."
    },
    {
      "uz": "O'lchami `k` dan oshganda `heapq.heappop(heap)` qilib eng kichik ortiqcha elementni chiqarib tashlang.",
      "ru": "Если размер мин-кучи превышает `k`, удаляйте минимум через `heapq.heappop(heap)`.",
      "en": "Whenever `len(heap) > k`, call `heapq.heappop(heap)` to evict the smallest element."
    },
    {
      "uz": "Har bir `x` qo'shilgach `heap[0]` ni javoblar ro'yxatiga qo'shing.",
      "ru": "После каждого добавления из `adds` записывайте вершину `heap[0]`.",
      "en": "After pushing each stream element and trimming, append `heap[0]` to the output."
    }
  ],
  "kth-largest-element": [
    {
      "uz": "Butun massivni `O(n log n)` da saralash o'rniga o'lchami `k` bo'lgan min-uyumda `O(n log k)` bilan ishlang.",
      "ru": "Вместо полной сортировки поддерживайте мин-кучу размера `k` за `O(n log k)`.",
      "en": "Maintain a min-heap capped at size `k` instead of sorting the entire array."
    },
    {
      "uz": "Har bir `x` ni `heappush` qiling va `len(heap) > k` bo'lsa `heappop` qiling.",
      "ru": "Добавляйте каждый элемент и удаляйте минимум, как только `len(heap) > k`.",
      "en": "Push each `x` into `heap` and pop whenever `len(heap) > k`."
    },
    {
      "uz": "Yakunida uyum boshidagi `heap[0]` aniq `k`-chi eng katta qiymat bo'ladi.",
      "ru": "После прохода вершина `heap[0]` равна `k`-му наибольшему числу.",
      "en": "When the loop finishes, `heap[0]` is the exact `k`-th largest element."
    }
  ],
  "top-k-frequent-items": [
    {
      "uz": "Avval `collections.Counter(nums)` bilan har bir element chastotasini `O(n)` da sanab oling.",
      "ru": "Сначала подсчитайте частоты через `collections.Counter(nums)` за `O(n)`.",
      "en": "Count element frequencies in `O(n)` time using `collections.Counter(nums)`."
    },
    {
      "uz": "`(freq, val)` juftliklarini o'lchami `k` bo'lgan min-uyumga qo'shing (`len(heap) > k` bo'lsa eng kam uchraganini chiqaring).",
      "ru": "Кладите пары `(freq, val)` в мин-кучу размера `k`, вытесняя минимальную частоту.",
      "en": "Push `(freq, val)` into a min-heap capped at size `k`, evicting the lowest frequency whenever size exceeds `k`."
    },
    {
      "uz": "Uyumdagi qiymatlarni olib, determinism uchun `sorted([val for _, val in heap])` qaytaring.",
      "ru": "Извлеките значения из кучи и верните их отсортированными по возрастанию.",
      "en": "Extract the values from the heap and return them sorted ascending."
    }
  ],
  "k-closest-origin-points": [
    {
      "uz": "Masofalarni taqqoslash uchun `sqrt` shart emas — kvadrat masofa `d2 = x*x + y*y` tartibni to'liq saqlaydi.",
      "ru": "Квадратный корень не нужен: `d2 = x*x + y*y` полностью сохраняет порядок близости.",
      "en": "Skip `sqrt`: squared distance `d2 = x*x + y*y` preserves exact distance ordering using integers."
    },
    {
      "uz": "Eng uzoq nuqtani chiqarib yuborish uchun `(-d2, -x, -y)` kalitli o'lchami `k` max-uyum ishlating.",
      "ru": "Храните `(-d2, -x, -y, x, y)` в мин-куче размера `k`, чтобы вытеснять самую дальнюю точку.",
      "en": "Use a max-heap of size `k` keyed by `(-d2, -x, -y)` so ties evict the lexicographically larger point."
    },
    {
      "uz": "`k == 0` da `[]` qaytaring; yakunida qolgan nuqtalarni `(x*x + y*y, x, y)` bo'yicha saralang.",
      "ru": "При `k == 0` верните `[]`; итоговый список отсортируйте по `(x*x + y*y, x, y)`.",
      "en": "Return `[]` when `k == 0`; sort surviving points by `(x*x + y*y, x, y)`."
    }
  ],
  "task-cooldown-scheduler": [
    {
      "uz": "Har bir vaqt birligida tanaffusda bo'lmagan vazifalar ichidan eng ko'p qolganini tanlash optimal (ochko'z max-heap).",
      "ru": "На каждом такте выгоднее запускать доступную задачу с наибольшим остатком (макс-куча).",
      "en": "At each time unit, greedily execute the available task with the largest remaining count using a max-heap."
    },
    {
      "uz": "Bajarilgan vazifaning qolgan soni `> 0` bo'lsa, uni `(rem, time + cooldown)` ko'rinishida FIFO `cooldown` navbatiga qo'ying.",
      "ru": "Если остаток задачи `> 0`, отправьте пару `(rem, time + cooldown)` в очередь охлаждения `deque`.",
      "en": "If remaining count > 0, place `(rem, time + cooldown)` into a FIFO cooldown `deque`."
    },
    {
      "uz": "Har bir `time += 1` qadamda navbat boshidagi `ready_time == time` bo'lgan vazifani yana max-uyumga qaytaring.",
      "ru": "Когда `queue[0]` достигает времени готовности `time`, верните задачу обратно в кучу.",
      "en": "When the front of the cooldown queue becomes ready (`ready_time == time`), push it back into the heap."
    }
  ],
  "running-stream-medians": [
    {
      "uz": "Kichik yarmini max-uyum (`low`, manfiy qiymatlar), katta yarmini min-uyum (`high`) da saqlang.",
      "ru": "Храните меньшую половину в макс-куче (`low`), а большую — в мин-куче (`high`).",
      "en": "Split the stream into a lower-half max-heap (`low`) and an upper-half min-heap (`high`)."
    },
    {
      "uz": "Har bir yangi `x` ni avval `low` ga, `low` ning kattasini `high` ga o'tkazing; agar `len(high) > len(low)` bo'lsa `high` dan bittasini `low` ga qaytaring.",
      "ru": "Кладите `x` в `low`, переносите максимум `low` в `high`, и при `len(high) > len(low)` возвращайте минимум обратно в `low`.",
      "en": "Push `x` to `low`, move `low`'s max to `high`, then move `high`'s min back to `low` whenever `len(high) > len(low)`."
    },
    {
      "uz": "`len(low) > len(high)` da `float(-low[0])`, teng bo'lganda `(-low[0] + high[0]) / 2.0` qo'shing.",
      "ru": "Если `len(low) > len(high)`, медиана `float(-low[0])`; при равенстве — среднее `(-low[0] + high[0]) / 2.0`.",
      "en": "Emit `float(-low[0])` when `len(low) > len(high)`, or `(-low[0] + high[0]) / 2.0` when balanced."
    }
  ],
  "ipo-max-capital": [
    {
      "uz": "Loyihalarni talab qilinadigan kapital `capital[i]` bo'yicha o'sish tartibida saralab, bitta indeks `idx` bilan oldinga yuring.",
      "ru": "Отсортируйте проекты по требуемому капиталу и открывайте доступные одним указателем `idx`.",
      "en": "Sort projects by required capital ascending and unlock newly affordable ones with a single forward pointer."
    },
    {
      "uz": "`capital <= cap` bo'lgan barcha loyihalar foydasini max-uyumga (`-profit`) qo'shing.",
      "ru": "Все доступные проекты (`req <= cap`) добавляйте в макс-кучу прибылей.",
      "en": "Push the negated profit of every project with `req <= cap` into a max-heap."
    },
    {
      "uz": "Har `k` qadamda uyum bo'sh bo'lsa to'xtang, aks holda eng katta foydani chiqarib `cap` ga qo'shing.",
      "ru": "На каждом из `k` шагов извлекайте максимальную прибыль; если куча пуста — останавливайтесь.",
      "en": "Repeat up to `k` times: stop if the heap is empty, otherwise pop the highest profit and add it to `cap`."
    }
  ]
};
