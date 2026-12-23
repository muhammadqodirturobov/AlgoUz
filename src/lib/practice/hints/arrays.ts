import type { LocalizedText } from "@/lib/practice/types";

export const ARRAYS_HINTS: Record<string, LocalizedText[]> = {
  "sum-of-positives": [
    {
      "uz": "Ro'yxatdagi har bir sonni tekshirib, faqat `0` dan katta (`x > 0`) elementlarni ajratib olishingiz kerak.",
      "ru": "Нужно проверить каждый элемент списка и учитывать только числа строго больше `0` (`x > 0`).",
      "en": "Inspect each number in the list and include only values strictly greater than `0` (`x > 0`)."
    },
    {
      "uz": "Bitta `for` sikli va yig'indini saqlaydigan akkumulyator o'zgaruvchisi (`total = 0`) yetarli — qo'shimcha xotira kerak emas.",
      "ru": "Достаточно одного цикла `for` и переменной-накопителя (`total = 0`) без дополнительной памяти.",
      "en": "A single `for` loop with an accumulator variable (`total = 0`) solves this in `O(n)` time and `O(1)` space."
    },
    {
      "uz": "Agar ro'yxat bo'sh bo'lsa yoki barcha sonlar manfiy/nol bo'lsa, `total` boshlang'ich `0` qiymatida qoladi va aynan `0` qaytadi.",
      "ru": "Если список пуст или все числа неположительные, `total` останется равным `0` и функция корректно вернёт `0`.",
      "en": "If the list is empty or contains no positive numbers, `total` stays at `0`, handling edge cases automatically."
    }
  ],
  "merge-overlapping-intervals": [
    {
      "uz": "Agar intervallar boshlanish nuqtasi bo'yicha tartiblanmasa, kesishuvchi intervallar yonma-yon kelmasligi mumkin.",
      "ru": "Без сортировки по началу интервала перекрывающиеся интервалы не будут находиться рядом.",
      "en": "If intervals aren't sorted by their start value first, overlapping intervals may be scattered across the list."
    },
    {
      "uz": "Avval `intervals.sort(key=lambda x: x[0])` bilan saralang, so'ng birinchi intervalni natija ro'yxatiga qo'shing.",
      "ru": "Сначала отсортируйте интервалы через `intervals.sort(key=lambda x: x[0])`, затем поместите первый интервал в результат.",
      "en": "Sort the intervals by `start` (`intervals.sort(key=lambda x: x[0])`) and initialize `merged` with the first interval."
    },
    {
      "uz": "Keyingi `[s, e]` interval uchun agar `s <= merged[-1][1]` bo'lsa, `merged[-1][1] = max(merged[-1][1], e)` qilib birlashtiring; aks holda yangi interval qo'shing.",
      "ru": "Для следующего `[s, e]`, если `s <= merged[-1][1]`, объедините их через `merged[-1][1] = max(merged[-1][1], e)`, иначе добавьте новый.",
      "en": "For each `[s, e]`, if `s <= merged[-1][1]`, extend `merged[-1][1] = max(merged[-1][1], e)`; otherwise append `[s, e]`."
    }
  ],
  "equilibrium-district-index": [
    {
      "uz": "Har bir indeks uchun chap va o'ng qismlarni qayta-qayta qo'shish `O(n^2)` vaqt oladi; umumiy yig'indini bir marta hisoblab qo'yish yaxshiroq.",
      "ru": "Повторно суммировать левую и правую части для каждого индекса долго (`O(n^2)`); лучше вычислить общую сумму один раз.",
      "en": "Re-summing both sides for every index is `O(n^2)`; compute the total sum once up front."
    },
    {
      "uz": "Chap tomon yig'indisi `left` ni yurish davomida saqlasangiz, o'ng tomon yig'indisi `total - left - loads[i]` ga teng bo'ladi.",
      "ru": "Если поддерживать сумму слева `left`, то сумма справа всегда равна `total - left - loads[i]`.",
      "en": "If you track the running `left` sum, the right sum at index `i` is always `total - left - loads[i]`."
    },
    {
      "uz": "Avval `left == total - left - x` shartini tekshiring va shundan keyingina `left += x` qiling.",
      "ru": "Сначала проверьте `left == total - left - x`, и только потом добавьте `left += x`.",
      "en": "Check `left == total - left - x` before adding `left += x`, so the pivot itself is excluded."
    }
  ],
  "daily-temp-peaks": [
    {
      "uz": "Birinchi (`0`) va oxirgi (`n - 1`) elementlarning ikkita qo'shnisi yo'q, shuning uchun ularni tekshirmang.",
      "ru": "У первого (`0`) и последнего (`n - 1`) элементов нет двух соседей — проверяйте только внутренние индексы.",
      "en": "The first and last positions lack two neighbors, so only inspect interior indices `1..n-2`."
    },
    {
      "uz": "Shart qat'iy tengsizlikni talab qiladi: teng qo'shnilar (masalan `[10, 20, 20, 10]`) cho'qqi hisoblanmaydi.",
      "ru": "Условие строгое: равные соседи (например `[10, 20, 20, 10]`) пиками не являются.",
      "en": "The comparison must be strict (`>`): plateaus like `[10, 20, 20, 10]` count as `0` peaks."
    },
    {
      "uz": "`for i in range(1, len(temps) - 1):` ichida `temps[i] > temps[i - 1] and temps[i] > temps[i + 1]` shartini sanang.",
      "ru": "Внутри `for i in range(1, len(temps) - 1):` считайте позиции, где `temps[i] > temps[i - 1] and temps[i] > temps[i + 1]`.",
      "en": "Count indices inside `range(1, len(temps) - 1)` where `temps[i] > temps[i - 1] and temps[i] > temps[i + 1]`."
    }
  ],
  "rotate-shelf-codes": [
    {
      "uz": "Ro'yxatni `len(codes)` marta aylantirish hech narsani o'zgartirmaydi — `k` juda katta bo'lishi mumkin.",
      "ru": "Сдвиг на `len(codes)` возвращает исходный список — значение `k` может быть огромным.",
      "en": "Rotating by `len(codes)` leaves the list unchanged, and `k` can be much larger than `len(codes)`."
    },
    {
      "uz": "Bo'sh ro'yxatni avval tekshirib, `shift = k % len(codes)` qoldig'ini hisoblang.",
      "ru": "Сначала проверьте пустой список, затем вычислите эффективный сдвиг `shift = k % len(codes)`.",
      "en": "Guard the empty list first, then reduce the rotation to `shift = k % len(codes)`."
    },
    {
      "uz": "`shift == 0` bo'lsa nusxa qaytaring; aks holda `codes[-shift:] + codes[:-shift]` oxirgi `shift` ta elementni boshiga o'tkazadi.",
      "ru": "Если `shift == 0`, верните копию списка; иначе `codes[-shift:] + codes[:-shift]` перенесёт хвост в начало.",
      "en": "If `shift == 0`, return a copy; otherwise return `codes[-shift:] + codes[:-shift]`."
    }
  ],
  "missing-parcel-id": [
    {
      "uz": "Faqat bitta son yetishmayapti: `0` dan `n = len(ids)` gacha bo'lgan barcha sonlarning aniq yig'indisini hisoblash mumkin.",
      "ru": "Пропущено ровно одно число, поэтому известна точная сумма всех чисел от `0` до `n = len(ids)`.",
      "en": "Only one number is missing, and the exact sum of `0..n` (where `n = len(ids)`) is known in closed form."
    },
    {
      "uz": "Kutilgan yig'indi `n * (n + 1) // 2` ga teng (butun bo'lish `//` dan foydalaning).",
      "ru": "Ожидаемая сумма равна `n * (n + 1) // 2` (используйте целочисленное деление `//`).",
      "en": "The expected sum is `n * (n + 1) // 2` (use integer division `//`, not `/`)."
    },
    {
      "uz": "Natija `expected - sum(ids)` ga teng — bu `O(n)` vaqt va `O(1)` xotirada ishlaydi.",
      "ru": "Ответ равен `expected - sum(ids)` — это работает за `O(n)` времени и `O(1)` памяти.",
      "en": "Return `expected - sum(ids)` for an `O(n)` time, `O(1)` space solution."
    }
  ],
  "longest-upward-streak": [
    {
      "uz": "Qism massiv uzluksiz va qat'iy o'suvchi (`temps[i] > temps[i - 1]`) bo'lishi kerak.",
      "ru": "Отрезок должен быть непрерывным и строго возрастающим (`temps[i] > temps[i - 1]`).",
      "en": "The run must be contiguous and strictly increasing (`temps[i] > temps[i - 1]`)."
    },
    {
      "uz": "Joriy uzunlik `cur` va rekord `best` ni `1` dan boshlab (bo'sh ro'yxatda `0` qaytaring) yangilab boring.",
      "ru": "Ведите текущую длину `cur` и максимум `best`, начав с `1` (для пустого списка верните `0`).",
      "en": "Return `0` if empty; otherwise track `cur = best = 1` as you scan from index `1`."
    },
    {
      "uz": "Agar `temps[i] > temps[i - 1]` bo'lsa `cur += 1`, aks holda `cur = 1`; har qadamda `best = max(best, cur)` qiling.",
      "ru": "Если `temps[i] > temps[i - 1]`, делайте `cur += 1`, иначе `cur = 1`; на каждом шаге обновляйте `best`.",
      "en": "If `temps[i] > temps[i - 1]`, increment `cur`; else reset `cur = 1`. Update `best = max(best, cur)` each step."
    }
  ],
  "product-except-station": [
    {
      "uz": "Bo'lish amalidan foydalanish taqiqlangan, buning ustiga ro'yxatda `0` lar ham bo'lishi mumkin.",
      "ru": "Деление запрещено, к тому же в списке могут встречаться нули.",
      "en": "Division is disallowed, and zeros in `factors` would make division fail anyway."
    },
    {
      "uz": "Har bir `i` uchun javob chap tarafdagi barcha elementlar ko'paytmasi bilan o'ng tarafdagi barcha elementlar ko'paytmasining natijasidir.",
      "ru": "Ответ для индекса `i` равен произведению всех элементов слева, умноженному на произведение всех элементов справа.",
      "en": "Output at index `i` is simply `(product of elements left of i) * (product of elements right of i)`."
    },
    {
      "uz": "Birinchi o'tishda `out[i]` ga chap prefiks ko'paytmani yozing, teskari o'tishda o'ng suffiks ko'paytmaga ko'paytirib chiqing.",
      "ru": "На первом проходе заполните `out[i]` левым произведением, на обратном домножьте на накопленное правое.",
      "en": "Store running left products in `out[i]` on a forward pass, then multiply by running right products on a backward pass."
    }
  ],
  "spiral-matrix-scan": [
    {
      "uz": "To'rtta harakatlanuvchi chegara: `top`, `bottom`, `left`, `right` ni e'lon qiling.",
      "ru": "Заведите четыре границы обхода: `top`, `bottom`, `left`, `right`.",
      "en": "Maintain four shrinking boundaries: `top`, `bottom`, `left`, and `right`."
    },
    {
      "uz": "Yuqori qatorni va o'ng ustunni o'qib chegaralarni siljitgach, `top <= bottom` va `left <= right` shartlari hali ham o'rinli ekanini tekshiring.",
      "ru": "После прохода верха и правого края обязательно перепроверьте `top <= bottom` и `left <= right`.",
      "en": "After sweeping the top row and right column, re-check `top <= bottom` and `left <= right` before sweeping bottom and left."
    },
    {
      "uz": "Bo'sh matritsa (`[]` yoki `[[]]`) ni boshida tekshirib, `[]` qaytaring.",
      "ru": "Сначала обработайте пустые матрицы (`[]` и `[[]]`), возвращая `[]`.",
      "en": "Guard empty matrices (`[]` or `[[]]`) at the top and return `[]`."
    }
  ],
  "min-jump-platforms": [
    {
      "uz": "Har bir sakrashni qatlam (BFS qatlami) deb tasavvur qiling: joriy qatlam `end` indeksida tugaydi.",
      "ru": "Представьте каждый прыжок как уровень BFS: текущий уровень заканчивается на индексе `end`.",
      "en": "View each jump as a BFS layer whose reachable range ends at index `end`."
    },
    {
      "uz": "Qatlam ichida yurish davomida `farthest = max(farthest, i + steps[i])` ni yangilab boring.",
      "ru": "Пока идёте внутри текущего слоя, обновляйте `farthest = max(farthest, i + steps[i])`.",
      "en": "While scanning inside the current layer, track `farthest = max(farthest, i + steps[i])`."
    },
    {
      "uz": "`i == end` ga yetganda agar `farthest == i` bo'lsa oldinga yo'l yo'q (`-1`); aks holda `jumps += 1` va `end = farthest`.",
      "ru": "Когда `i == end`: если `farthest == i`, дальше пути нет (`-1`); иначе `jumps += 1` и `end = farthest`.",
      "en": "When `i == end`, if `farthest == i` return `-1` (stuck); else increment `jumps` and set `end = farthest`."
    }
  ],
  "first-missing-ticket": [
    {
      "uz": "Uzunligi `n` bo'lgan ro'yxat uchun javob har doim `1..n + 1` oralig'ida bo'ladi — bundan katta yoki manfiy sonlar javobga ta'sir qilmaydi.",
      "ru": "Для списка длины `n` ответ всегда находится в `1..n + 1` — отрицательные числа и числа больше `n` можно игнорировать.",
      "en": "For length `n`, the answer is always in `1..n + 1`; negatives, zeros, and values `> n` cannot fill any slot."
    },
    {
      "uz": "Har bir `1 <= val <= n` qiymatni o'zining uyiga (`tickets[val - 1]`) almashtirib joylashtiring.",
      "ru": "Поместите каждое значение `1 <= val <= n` на его целевую позицию `tickets[val - 1]`.",
      "en": "Swap every value `1 <= val <= n` into its home slot at index `val - 1`."
    },
    {
      "uz": "Dublikatlarda cheksiz sikl bo'lmasligi uchun faqat `tickets[val - 1] != val` bo'lganda almashtiring, keyin birinchi `tickets[i] != i + 1` indeksni qaytaring.",
      "ru": "Меняйте местами только при `tickets[val - 1] != val` (защита от дубликатов), затем найдите первый `tickets[i] != i + 1`.",
      "en": "Guard swaps with `tickets[val - 1] != val` to avoid infinite loops on duplicates, then return the first `i + 1` mismatch (or `n + 1`)."
    }
  ],
  "second-largest-distinct": [
    {
      "uz": "Takrorlangan maksimal ballar (`[35, 35, 34]`) ikkinchi eng katta ballni ham `35` qilib yubormasligi kerak.",
      "ru": "Дубликаты максимума (`[35, 35, 34]`) не должны считаться вторым по величине результатом.",
      "en": "Duplicate maximums (`[35, 35, 34]`) must not be counted as the second largest distinct score."
    },
    {
      "uz": "Ikkita o'zgaruvchi (`first`, `second`, boshida `None`) yordamida ro'yxatni saralamasdan `O(n)` da topish mumkin.",
      "ru": "Поддерживайте две переменные `first` и `second` (изначально `None`) для решения за `O(n)` без сортировки.",
      "en": "Track `first = None` and `second = None` in one pass instead of sorting."
    },
    {
      "uz": "`x > first` bo'lsa `second = first; first = x`, aks holda `x != first` va `(second is None or x > second)` bo'lsa `second = x`.",
      "ru": "Если `x > first`, обновите `second = first; first = x`; иначе при `x != first` и `x > second` обновите `second = x`.",
      "en": "If `first is None or x > first`, shift `second = first; first = x`; else if `x != first` and `(second is None or x > second)`, set `second = x`."
    }
  ],
  "majority-vote-candidate": [
    {
      "uz": "Har xil ikki ovozni o'zaro bekor qilsak ham, yarmidan ko'p uchraydigan nomzod oxirida baribir omon qoladi.",
      "ru": "Если попарно сокращать разные голоса, кандидат с большинством всегда останется последним.",
      "en": "Canceling pairs of distinct votes leaves the strict-majority candidate standing at the end."
    },
    {
      "uz": "Boyer-Moore algoritmida `candidate` va `count = 0` o'zgaruvchilarini ushlab turing.",
      "ru": "Используйте алгоритм Бойера-Мура с переменными `candidate` и `count = 0`.",
      "en": "Maintain a `candidate` and a running `count = 0` (Boyer-Moore majority vote)."
    },
    {
      "uz": "`count == 0` bo'lsa `candidate = x` deb belgilang; so'ng `count += 1 if x == candidate else -1`.",
      "ru": "Когда `count == 0`, задайте `candidate = x`; затем обновите `count += 1 if x == candidate else -1`.",
      "en": "Whenever `count == 0`, adopt `candidate = x`; then update `count += 1 if x == candidate else -1`."
    }
  ],
  "max-single-trade-profit": [
    {
      "uz": "Sotish kuni har doim sotib olish kunidan keyin bo'lishi kerak — shuning uchun chapdan o'ngga yurishda shu kungacha bo'lgan minimal narxni bilish kifoya.",
      "ru": "Продажа возможна только после покупки, поэтому достаточно знать минимальную цену до текущего дня.",
      "en": "You must buy before you sell, so at each day you only need the lowest price seen so far."
    },
    {
      "uz": "`min_price` va `best_profit = 0` ni saqlang.",
      "ru": "Поддерживайте `min_price` и `best_profit = 0`.",
      "en": "Track `min_price` and `best_profit = 0` in a single pass."
    },
    {
      "uz": "Har bir `price` uchun avval `best_profit = max(best_profit, price - min_price)`, keyin `min_price = min(min_price, price)` ni yangilang.",
      "ru": "Для каждой цены обновляйте `best_profit = max(best_profit, price - min_price)` и `min_price = min(min_price, price)`.",
      "en": "For each price, update `best_profit = max(best_profit, price - min_price)` and `min_price = min(min_price, price)`."
    }
  ],
  "merge-sorted-ledgers": [
    {
      "uz": "Ikkala ro'yxat allaqachon saralangan, shuning uchun `sorted(a + b)` o'rniga ikki ko'rsatkich bilan `O(n + m)` da birlashtirish mumkin.",
      "ru": "Оба списка уже отсортированы — используйте два указателя для слияния за `O(n + m)` вместо полной сортировки.",
      "en": "Since both lists are sorted, two pointers merge them in `O(n + m)` without calling `sorted`."
    },
    {
      "uz": "`i = j = 0` dan boshlab `a[i]` va `b[j]` dan kichigini natijaga qo'shing va tegishli ko'rsatkichni oshiring.",
      "ru": "С индексами `i = j = 0` добавляйте меньший из `a[i]` и `b[j]` и сдвигайте нужный указатель.",
      "en": "Compare `a[i]` and `b[j]`, append the smaller one, and advance that pointer."
    },
    {
      "uz": "Sikl tugagach qolgan elementlarni `out.extend(a[i:])` va `out.extend(b[j:])` bilan qo'shing.",
      "ru": "После цикла допишите остатки через `out.extend(a[i:])` и `out.extend(b[j:])`.",
      "en": "After the loop finishes, extend the result with `a[i:]` and `b[j:]`."
    }
  ],
  "rotate-grid-clockwise": [
    {
      "uz": "Soat strelkasi bo'ylab `90°` burish ikkita sodda amalga bo'linadi: transponirlash va qatorlarni teskari qilish.",
      "ru": "Поворот на `90°` по часовой стрелке равен транспонированию матрицы с последующим разворотом каждой строки.",
      "en": "A `90°` clockwise rotation decomposes into two steps: transpose, then reverse each row."
    },
    {
      "uz": "Transponirlashda `matrix[r][c]` element `matrix[c][r]` ga o'tadi.",
      "ru": "При транспонировании элемент `matrix[r][c]` переходит в `matrix[c][r]`.",
      "en": "Transposing swaps row and column positions: `(r, c) -> (c, r)`."
    },
    {
      "uz": "Har bir qatorni `row[::-1]` (yoki `row.reverse()`) bilan teskari qiling; bo'sh matritsaga `[]` qaytaring.",
      "ru": "Разверните каждую строку через `row[::-1]`; для пустой матрицы верните `[]`.",
      "en": "Reverse each transposed row; return `[]` if `matrix` is empty."
    }
  ],
  "next-lex-arrangement": [
    {
      "uz": "O'ngdan chapga yurib, `nums[i] < nums[i + 1]` bo'lgan birinchi pasayish nuqtasini (`pivot`) toping.",
      "ru": "Идите справа налево и найдите первую точку убывания `nums[i] < nums[i + 1]` (`pivot`).",
      "en": "Scan from the right to find the first pivot index `i` where `nums[i] < nums[i + 1]`."
    },
    {
      "uz": "Agar bunday indeks topilmasa, ro'yxat eng katta tartibda — uni to'liq teskari aylantiring.",
      "ru": "Если такого индекса нет, массив уже максимален — просто разверните его целиком.",
      "en": "If no pivot exists, the entire list is descending; reverse it and return."
    },
    {
      "uz": "O'ng tomondan `nums[i]` dan katta eng kichik elementni topib `nums[i]` bilan almashtiring, keyin `i + 1` dan oxirigacha teskari aylantiring.",
      "ru": "Справа найдите элемент, чуть больший `nums[i]`, поменяйте местами, затем разверните суффикс `i + 1..`.",
      "en": "Swap `nums[i]` with the rightmost element strictly greater than it, then reverse the suffix starting at `i + 1`."
    }
  ],
  "insert-maintenance-window": [
    {
      "uz": "Natijani uch bosqichda yig'ish juda oson: yangi oraliqdan oldin tugaydiganlar, kesishuvchilar va undan keyin boshlanadiganlar.",
      "ru": "Проще всего разделить процесс на три части: интервалы до нового, пересекающиеся и интервалы после.",
      "en": "Split the single scan into three clean phases: strictly before, overlapping, and strictly after `new_interval`."
    },
    {
      "uz": "`end < ns` bo'lsa o'zgartirmay qo'shing; `start > ne` bo'lsa yangi oraliqni qo'yib qolganini qo'shing.",
      "ru": "Если `end < ns`, добавьте как есть; при `start > ne` вставьте объединённый интервал и допишите хвост.",
      "en": "While `end < ns`, append directly; while `start <= ne`, expand `ns = min(ns, start)` and `ne = max(ne, end)`."
    },
    {
      "uz": "Sikl oxirida `[ns, ne]` ni qo'shib, qolgan kesishmaydigan oraliqlarni `extend` qiling.",
      "ru": "После слияния добавьте `[ns, ne]` и оставшиеся интервалы справа.",
      "en": "Append the merged `[ns, ne]` and then append all remaining intervals."
    }
  ],
  "minimum-platform-peaks": [
    {
      "uz": "Qaysi poyezd qaysi jo'nashga tegishli ekani muhim emas — faqat bir vaqtning o'zida stansiyada turgan poyezdlar soni muhim.",
      "ru": "Неважно, какое отправление к какому поезду относится — важно лишь максимальное число поездов одновременно.",
      "en": "Train identities don't matter — only the peak count of simultaneously occupied platforms matters."
    },
    {
      "uz": "`arrivals` va `departures` ro'yxatlarini alohida saralab, ikkita ko'rsatkich (`i`, `j`) bilan yurib chiqing.",
      "ru": "Отсортируйте `arrivals` и `departures` по отдельности и обойдите их двумя указателями `i` и `j`.",
      "en": "Sort `arrivals` and `departures` independently and sweep with two pointers `i` and `j`."
    },
    {
      "uz": "`arr[i] <= dep[j]` bo'lsa platforma band qilinadi (`cur += 1; i += 1`), aks holda bittasi bo'shaydi (`cur -= 1; j += 1`).",
      "ru": "При `arr[i] <= dep[j]` нужна новая платформа (`cur += 1; i += 1`), иначе одна освобождается (`cur -= 1; j += 1`).",
      "en": "If `arr[i] <= dep[j]`, increment `cur` and `i` (ties need separate platforms); else decrement `cur` and increment `j`."
    }
  ],
  "max-circular-gain": [
    {
      "uz": "Eng katta doiraviy qism massiv yoki odatiy chiziqli qism massiv bo'ladi, yoki `total - eng_kichik_ichki_qism_massiv` ga teng.",
      "ru": "Максимум либо лежит внутри обычного массива, либо равен `total - минимальный_внутренний_подмассив`.",
      "en": "The best circular subarray is either a standard max subarray or `total - min_subarray` (wrapping around)."
    },
    {
      "uz": "Bitta o'tishda Kadane algoritmini ham `max_sum`, ham `min_sum` uchun parallel hisoblang.",
      "ru": "За один проход вычислите алгоритм Кадане одновременно для `max_sum` и `min_sum`.",
      "en": "Run Kadane's algorithm for both `max_sum` and `min_sum` in a single pass alongside `total`."
    },
    {
      "uz": "Barcha sonlar manfiy bo'lsa (`max_sum < 0`), `total - min_sum` `0` (bo'sh qism) berib qo'yadi — bunday holatda `max_sum` ni qaytaring!",
      "ru": "Если все числа отрицательны (`max_sum < 0`), `total - min_sum` даст пустой подмассив (`0`) — верните `max_sum`!",
      "en": "When all numbers are negative (`max_sum < 0`), `total - min_sum` would pick an empty subarray (`0`); return `max_sum` instead."
    }
  ]
};
