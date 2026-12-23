import type { LocalizedText } from "@/lib/practice/types";

export const TWO_POINTERS_HINTS: Record<string, LocalizedText[]> = {
  "is-palindrome-clean": [
    {
      "uz": "Tekshiruvdan oldin tinish belgilari va bo'sh joylarni e'tiborsiz qoldirish hamda katta-kichik harflarni tenglashtirish kerak.",
      "ru": "Перед проверкой нужно игнорировать знаки препинания и пробелы, а также не учитывать регистр букв.",
      "en": "Non-alphanumeric characters must be skipped and letter casing ignored before comparing characters."
    },
    {
      "uz": "Ikki ko'rsatkich (`left = 0`, `right = len(s) - 1`) usuli bilan satrni qo'shimcha nusxa yaratmasdan `O(1)` xotirada tekshirish mumkin.",
      "ru": "Метод двух указателей (`left = 0`, `right = len(s) - 1`) позволяет проверить палиндром за `O(1)` дополнительной памяти.",
      "en": "Use two pointers (`left = 0`, `right = len(s) - 1`) moving inward to verify the palindrome in `O(1)` extra space."
    },
    {
      "uz": "Har bir qadamda `s[left].isalnum()` va `s[right].isalnum()` bo'lguncha ko'rsatkichlarni siljiting, so'ng `s[left].lower() != s[right].lower()` bo'lsa `False` qaytaring.",
      "ru": "Сдвигайте указатели, пока `s[left].isalnum()` и `s[right].isalnum()` не станут истинными, затем сравните `s[left].lower()` и `s[right].lower()`.",
      "en": "Advance `left` and `right` past non-alphanumeric characters using `.isalnum()`, then compare `.lower()` values."
    }
  ],
  "move-zeros-end": [
    {
      "uz": "Noldan farqli elementlarning nisbiy tartibi o'zgarmasligi kerak — faqat `0` lar oxirga o'tishi lozim.",
      "ru": "Относительный порядок ненулевых элементов должен сохраниться — в конец сдвигаются только нули.",
      "en": "The relative order of non-zero elements must be preserved while all `0`s shift to the end."
    },
    {
      "uz": "Ikki ko'rsatkich usulidan foydalaning: `write` ko'rsatkichi keyingi nol bo'lmagan element yoziladigan joyni ko'rsatadi.",
      "ru": "Используйте два указателя: указатель `write` отслеживает позицию для следующего ненулевого элемента.",
      "en": "Use a `write` pointer to track where the next non-zero value should be placed as you scan the list."
    },
    {
      "uz": "`nums[read] != 0` bo'lganda `nums[write]` va `nums[read]` ni almashtiring (`swap`) va `write` ni `1` ga oshiring.",
      "ru": "Когда `nums[read] != 0`, поменяйте местами `nums[write]` и `nums[read]` и увеличьте `write` на `1`.",
      "en": "Whenever `nums[read] != 0`, swap `nums[write]` with `nums[read]` and increment `write`."
    }
  ],
  "sorted-pair-target": [
    {
      "uz": "Ro'yxat saralangan bo'lgani uchun chap va o'ng uchdan boshlang (`left = 0`, `right = len(nums) - 1`).",
      "ru": "Так как список отсортирован, начните с концов: `left = 0`, `right = len(nums) - 1`.",
      "en": "Since `nums` is sorted, start at both ends (`left = 0`, `right = len(nums) - 1`)."
    },
    {
      "uz": "Agar `nums[left] + nums[right] < target` bo'lsa `left` ni oshiring; katta bo'lsa `right` ni kamaytiring.",
      "ru": "Если сумма меньше `target`, сдвигайте `left += 1`; если больше — `right -= 1`.",
      "en": "If the sum is smaller than `target`, increment `left`; if larger, decrement `right`."
    },
    {
      "uz": "Teng bo'lganda `[left, right]` ni qaytaring; `left < right` tugasa `[]` qaytaring.",
      "ru": "При равенстве верните `[left, right]`; иначе после цикла верните `[]`.",
      "en": "Return `[left, right]` on match, or `[]` when the pointers meet."
    }
  ],
  "deduplicate-sorted-length": [
    {
      "uz": "Saralangan massivda bir xil qiymatlar doim yonma-yon turadi.",
      "ru": "В отсортированном списке дубликаты всегда стоят рядом.",
      "en": "Equal elements are always adjacent in a sorted list."
    },
    {
      "uz": "Bo'sh ro'yxatda `0` qaytaring; aks holda `write = 0` deb boshlang.",
      "ru": "Для пустого списка верните `0`; иначе начните с `write = 0`.",
      "en": "Return `0` if empty; otherwise start with `write = 0`."
    },
    {
      "uz": "`read` indeks `1..n-1` oralig'ida yurib, `nums[read] != nums[read - 1]` bo'lganda `write += 1` qiling; javob `write + 1`.",
      "ru": "При `nums[read] != nums[read - 1]` увеличивайте `write`; ответ равен `write + 1`.",
      "en": "Increment `write` whenever `nums[read] != nums[read - 1]`, and return `write + 1`."
    }
  ],
  "sorted-squares-array": [
    {
      "uz": "Eng katta kvadrat har doim chap (`left`) yoki o'ng (`right`) uchda bo'ladi.",
      "ru": "Наибольший квадрат всегда находится на одном из краёв.",
      "en": "The largest square is always at either `left` or `right`."
    },
    {
      "uz": "`out = [0] * len(nums)` ochib, `pos = n - 1` dan orqaga qarab to'ldiring.",
      "ru": "Создайте `out = [0] * len(nums)` и заполняйте с конца (`pos = n - 1`).",
      "en": "Allocate `out = [0] * len(nums)` and fill backwards from `pos = n - 1`."
    },
    {
      "uz": "`left <= right` sharti bilan kattaroq kvadratni joylab tegishli ko'rsatkichni suring.",
      "ru": "Пока `left <= right`, ставьте больший квадрат и сдвигайте его указатель.",
      "en": "While `left <= right`, place the larger square at `out[pos]` and step that pointer inward."
    }
  ],
  "max-water-basin": [
    {
      "uz": "Maydonni ikki ustundan pastrog'i cheklaydi: `min(heights[left], heights[right]) * (right - left)`.",
      "ru": "Площадь ограничена меньшей стенкой: `min(heights[left], heights[right]) * (right - left)`.",
      "en": "Area is limited by the shorter wall: `min(heights[left], heights[right]) * (right - left)`."
    },
    {
      "uz": "Kenglik kamayganda natija faqat pastroq devorni ichkariga surganda oshishi mumkin.",
      "ru": "Улучшить площадь можно, только сдвинув более низкую границу.",
      "en": "Only moving the shorter wall inward can potentially improve the area."
    },
    {
      "uz": "Har qadamda `best` ni yangilab, `heights[left] < heights[right]` bo'lsa `left += 1`, aks holda `right -= 1`.",
      "ru": "Обновляйте `best` и двигайте более низкий край к центру.",
      "en": "Update `best`, then move `left += 1` if `heights[left] < heights[right]`, else `right -= 1`."
    }
  ],
  "partition-three-colors": [
    {
      "uz": "Uchta ko'rsatkich saqlang: `low` (`0` lar chegarasi), `mid` (joriy), `high` (`2` lar chegarasi).",
      "ru": "Заведите три указателя: `low` (граница нулей), `mid` (текущий), `high` (граница двоек).",
      "en": "Keep three pointers: `low` (0s boundary), `mid` (current), `high` (2s boundary)."
    },
    {
      "uz": "`arr[mid] == 0` bo'lsa `low` bilan almashtirib ikkalasini oshiring; `1` bo'lsa faqat `mid += 1`.",
      "ru": "Для `0` меняйте с `low` и сдвигайте оба; для `1` сдвигайте только `mid`.",
      "en": "On `0`, swap with `low` and advance both; on `1`, advance `mid`."
    },
    {
      "uz": "`arr[mid] == 2` bo'lsa `high` bilan almashtirib faqat `high -= 1` qiling (kelgan elementni qayta tekshiring!).",
      "ru": "Для `2` меняйте с `high` и сдвигайте только `high -= 1`.",
      "en": "On `2`, swap with `high` and decrement only `high` so the swapped-in item is inspected."
    }
  ],
  "count-unique-triplets-zero": [
    {
      "uz": "Avval ro'yxatni saralang va `i` indeksdagi birinchi elementni qotiring (`arr[i] > 0` da to'xtang).",
      "ru": "Сначала отсортируйте массив и фиксируйте `arr[i]` (остановитесь при `arr[i] > 0`).",
      "en": "Sort `nums` first and fix `arr[i]` (break early once `arr[i] > 0`)."
    },
    {
      "uz": "`left = i + 1`, `right = n - 1` bilan `arr[i] + arr[left] + arr[right] == 0` juftliklarini qidiring.",
      "ru": "Запустите два указателя `left = i + 1`, `right = n - 1`.",
      "en": "Sweep `left = i + 1` and `right = n - 1` targeting zero sum."
    },
    {
      "uz": "Takrorlanmas uchliklar uchun `i`, `left` va `right` dagi bir xil qo'shni qiymatlarni o'tkazib yuboring.",
      "ru": "Пропускайте повторяющиеся значения для `i`, `left` и `right`.",
      "en": "Skip duplicate adjacent values for `i`, `left`, and `right`."
    }
  ],
  "rainwater-trapped-units": [
    {
      "uz": "Har bir ustun ustidagi suv chap va o'ng maksimumlarning kichigiga bog'liq.",
      "ru": "Вода над столбцом ограничена минимумом левого и правого максимумов.",
      "en": "Water above any bar is bounded by `min(left_max, right_max) - height`."
    },
    {
      "uz": "Chap va o'ng uchdan `lmax`, `rmax` ni saqlab yurish `O(1)` xotira beradi.",
      "ru": "Поддерживайте `lmax` и `rmax` с двух концов для `O(1)` памяти.",
      "en": "Track `lmax` and `rmax` from both ends for `O(1)` space."
    },
    {
      "uz": "`heights[left] <= heights[right]` bo'lganda chap ustunni qayta ishlab `left += 1`, aks holda o'ngni.",
      "ru": "Обрабатывайте сторону с меньшей высотой стены и сдвигайте её к центру.",
      "en": "Process whichever side has the smaller bar height and advance that pointer."
    }
  ],
  "closest-triplet-sum": [
    {
      "uz": "Ro'yxatni saralab `best = arr[0] + arr[1] + arr[2]` deb boshlang.",
      "ru": "Отсортируйте список и задайте `best = arr[0] + arr[1] + arr[2]`.",
      "en": "Sort `nums` and initialize `best = arr[0] + arr[1] + arr[2]`."
    },
    {
      "uz": "Har bir `i` uchun ikki ko'rsatkich bilan `s` ni `target` ga yaqinlashtiring.",
      "ru": "Для каждого `i` двумя указателями приближайте сумму `s` к `target`.",
      "en": "For each `i`, sweep two pointers moving `s` closer to `target`."
    },
    {
      "uz": "Teng masofada kichikroq yig'indini tanlash uchun `(abs(s - target), s) < (abs(best - target), best)` dan foydalaning.",
      "ru": "Сравнивайте кортежи `(abs(s - target), s)` для выбора меньшей суммы при равенстве.",
      "en": "Compare `(abs(s - target), s)` tuples to enforce the smaller-sum tie-break."
    }
  ]
};
