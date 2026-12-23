import type { LocalizedText } from "@/lib/practice/types";

export const SLIDING_WINDOW_HINTS: Record<string, LocalizedText[]> = {
  "longest-unique-substring": [
    {
      "uz": "Qism satrda takroriy belgi paydo bo'lganda, oynaning chap chegarasini takrorlangan belgining oldingi o'rnidan keyinga surish kifoya.",
      "ru": "Когда в текущем окне появляется повторяющийся символ, достаточно сдвинуть левую границу сразу за его предыдущее вхождение.",
      "en": "When a duplicate character enters your current substring, you only need to move the left boundary past its previous index."
    },
    {
      "uz": "Sirpanuvchi oyna (`Sliding Window`) va har bir belgining oxirgi indeksini saqlovchi xesh-jadval (`last_seen = {}`) dan foydalaning.",
      "ru": "Используйте скользящее окно (`Sliding Window`) и словарь `last_seen = {}` для хранения последнего индекса каждого символа.",
      "en": "Combine a Sliding Window (`left`, `right`) with a dictionary `last_seen` tracking each character's most recent index."
    },
    {
      "uz": "Agar `ch in last_seen` va `last_seen[ch] >= left` bo'lsa, `left = last_seen[ch] + 1` qiling, so'ng maksimal uzunlikni `right - left + 1` bilan yangilang.",
      "ru": "Если `ch in last_seen` и `last_seen[ch] >= left`, установите `left = last_seen[ch] + 1`, затем обновите максимум длиной `right - left + 1`.",
      "en": "If `ch in last_seen` and `last_seen[ch] >= left`, jump `left = last_seen[ch] + 1`; update `best = max(best, right - left + 1)`."
    }
  ],
  "max-window-sum-k": [
    {
      "uz": "`k <= 0` yoki `k > len(nums)` bo'lganda `0` qaytaring.",
      "ru": "При `k <= 0` или `k > len(nums)` верните `0`.",
      "en": "Return `0` if `k <= 0` or `k > len(nums)`."
    },
    {
      "uz": "Birinchi oyna yig'indisini `cur = best = sum(nums[:k])` deb hisoblang.",
      "ru": "Начните с `cur = best = sum(nums[:k])`.",
      "en": "Start with `cur = best = sum(nums[:k])`."
    },
    {
      "uz": "Har qadamda `cur += nums[i] - nums[i - k]` qilib `best` ni yangilang.",
      "ru": "На каждом шаге обновляйте `cur += nums[i] - nums[i - k]` и `best`.",
      "en": "Slide via `cur += nums[i] - nums[i - k]` and update `best`."
    }
  ],
  "count-threshold-windows": [
    {
      "uz": "Kasr bo'lish o'rniga `target = threshold * k` butun sonli chegaradan foydalaning.",
      "ru": "Вместо деления используйте целочисленный порог `target = threshold * k`.",
      "en": "Avoid floats by comparing the window sum directly to `target = threshold * k`."
    },
    {
      "uz": "Birinchi oynani ham tekshirib `count` ni `1` yoki `0` dan boshlang.",
      "ru": "Обязательно проверьте первое окно `[0..k-1]`.",
      "en": "Initialize `count` based on whether the first window meets `target`."
    },
    {
      "uz": "Oynani `cur += nums[i] - nums[i - k]` bilan siljitib `cur >= target` larni sanang.",
      "ru": "Сдвигайте окно `cur += nums[i] - nums[i - k]` и считайте `cur >= target`.",
      "en": "Slide `cur += nums[i] - nums[i - k]` and count windows with `cur >= target`."
    }
  ],
  "max-vowels-in-window": [
    {
      "uz": "Unli harflarni katta va kichik registr bilan `set(\"aeiouAEIOU\")` da saqlang.",
      "ru": "Храните гласные обоих регистров в `set(\"aeiouAEIOU\")`.",
      "en": "Store both cases in `set(\"aeiouAEIOU\")` for `O(1)` checks."
    },
    {
      "uz": "Oynaga kirgan belgi unli bo'lsa `+1`, chiqqan belgi unli bo'lsa `-1` qiling.",
      "ru": "Добавляйте `1` за входящую гласную и вычитайте `1` за выходящую.",
      "en": "Add `1` if the entering character is a vowel; subtract `1` if the leaving one is."
    },
    {
      "uz": "`best == k` ga yetganda darhol qaytarishingiz mumkin.",
      "ru": "При достижении `best == k` можно вернуть ответ досрочно.",
      "en": "Exit early as soon as `best == k`."
    }
  ],
  "min-subarray-sum-ge": [
    {
      "uz": "Barcha sonlar musbat bo'lgani uchun oynani o'ngga kengaytirish yig'indini oshiradi.",
      "ru": "Из-за положительных чисел сумма растёт при расширении вправо.",
      "en": "Positive numbers guarantee monotonic sums as the window expands or shrinks."
    },
    {
      "uz": "`cur >= target` bo'lganda `while` siklida eng qisqa uzunlikni yangilab `left` ni o'ngga siljiting.",
      "ru": "Пока `cur >= target`, обновляйте минимум и двигайте `left` вправо.",
      "en": "While `cur >= target`, update `best` and shrink `left` rightward."
    },
    {
      "uz": "Agar birorta mos oyna topilmasa `0` qaytaring.",
      "ru": "Если ни одно окно не подошло, верните `0`.",
      "en": "Return `0` if no window ever reached `target`."
    }
  ],
  "max-consecutive-ones-flips": [
    {
      "uz": "Ko'pi bilan `k` ta `0` ni o'z ichiga oladigan eng uzun oynani topish yetarli.",
      "ru": "Найдите самое длинное окно, содержащее не более `k` нулей.",
      "en": "Find the longest contiguous window containing at most `k` zeros."
    },
    {
      "uz": "`zeros > k` bo'lganda `while` sikli bilan `left` ni surib `zeros` ni kamaytiring.",
      "ru": "Пока `zeros > k`, сдвигайте `left` и уменьшайте `zeros` на уходящих нулях.",
      "en": "While `zeros > k`, decrement `zeros` if `bits[left] == 0` and advance `left`."
    },
    {
      "uz": "Har qadamda `best = max(best, right - left + 1)` ni yangilang.",
      "ru": "Обновляйте `best = max(best, right - left + 1)` на каждом шаге.",
      "en": "Update `best = max(best, right - left + 1)` at each `right`."
    }
  ],
  "longest-k-distinct-chars": [
    {
      "uz": "Oynadagi belgilar chastotasini `freq` lug'atida saqlang (`k <= 0` -> `0`).",
      "ru": "Храните частоты символов окна в словаре `freq` (`k <= 0` -> `0`).",
      "en": "Keep window character counts in `freq` (return `0` if `k <= 0`)."
    },
    {
      "uz": "`len(freq) > k` bo'lganda `freq[s[left]]` ni kamaytirib, `0` bo'lsa kalitni `del` qiling.",
      "ru": "Пока `len(freq) > k`, уменьшайте частоту `s[left]` и удаляйте ключ при `0`.",
      "en": "While `len(freq) > k`, decrement `s[left]` and delete the key if its count hits `0`."
    },
    {
      "uz": "Yaroqli oynaning `right - left + 1` uzunligidan maksimumini oling.",
      "ru": "Обновляйте максимум по `right - left + 1`.",
      "en": "Update `best` with `right - left + 1` after restoring validity."
    }
  ],
  "has-anagram-window": [
    {
      "uz": "`len(pattern) == 0` -> `True`, `len(pattern) > len(text)` -> `False`.",
      "ru": "Пустой `pattern` -> `True`, шаблон длиннее текста -> `False`.",
      "en": "Return `True` for empty `pattern`, `False` when `len(pattern) > len(text)`."
    },
    {
      "uz": "`26` talik `need` va `win` chastota massivlarini `pattern` uzunligidagi oynada yuriting.",
      "ru": "Ведите два массива на `26` частот для окна длины `len(pattern)`.",
      "en": "Maintain 26-bucket `need` and `win` frequency arrays across a window of size `len(pattern)`."
    },
    {
      "uz": "Har qadamda kiruvchi harfni `+1`, chiquvchini `-1` qilib `need == win` ni tekshiring.",
      "ru": "При сдвиге обновляйте входящую и выходящую буквы и сравнивайте `need == win`.",
      "en": "Increment the entering letter, decrement the leaving letter, and check `need == win`."
    }
  ],
  "sliding-window-maximums": [
    {
      "uz": "`collections.deque` ichida qiymatlarni emas, indekslarni kamayuvchi tartibda saqlang.",
      "ru": "Храните в `collections.deque` индексы элементов в порядке убывания значений.",
      "en": "Store indices (not values) in a decreasing `collections.deque`."
    },
    {
      "uz": "Oldindan oynadan chiqqan indekslarni (`dq[0] <= i - k`), orqadan `<= nums[i]` bo'lganlarni o'chiring.",
      "ru": "Спереди удаляйте устаревшие (`dq[0] <= i - k`), сзади — меньшие или равные `nums[i]`.",
      "en": "Pop expired front indices (`dq[0] <= i - k`) and back indices with value `<= nums[i]`."
    },
    {
      "uz": "`i >= k - 1` bo'lganda har qadamda `nums[dq[0]]` ni natijaga qo'shing.",
      "ru": "При `i >= k - 1` добавляйте `nums[dq[0]]` в результат.",
      "en": "Once `i >= k - 1`, append `nums[dq[0]]` for each window."
    }
  ],
  "subarrays-exactly-k-distinct": [
    {
      "uz": "Aynan `k` ni `at_most(k) - at_most(k - 1)` ayirmasi bilan hisoblang.",
      "ru": "Сведите задачу к разности `at_most(k) - at_most(k - 1)`.",
      "en": "Decompose exact `k` into `at_most(k) - at_most(k - 1)`."
    },
    {
      "uz": "`at_most(limit)` da `len(freq) > limit` bo'lguncha oynani chapdan qisqartiring.",
      "ru": "В `at_most(limit)` сужайте окно слева, пока `len(freq) > limit`.",
      "en": "Inside `at_most(limit)`, shrink `left` while `len(freq) > limit` (delete zero keys)."
    },
    {
      "uz": "Har bir `right` pozitsiyada `total += right - left + 1` qo'shing.",
      "ru": "На каждой позиции `right` прибавляйте `right - left + 1`.",
      "en": "Add `right - left + 1` valid subarrays ending at each `right`."
    }
  ]
};
