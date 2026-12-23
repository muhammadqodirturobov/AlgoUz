import type { LocalizedText } from "@/lib/practice/types";

export const STRINGS_HINTS: Record<string, LocalizedText[]> = {
  "count-vowels": [
    {
      "uz": "Unli harflar katta yoki kichik bo'lishi mumkin (`A` ham, `a` ham unli), shuning uchun harflarni bir xil registrga keltirish qulay.",
      "ru": "Гласные могут быть как заглавными, так и строчными (`A` и `a`), поэтому удобно привести символы к одному регистру.",
      "en": "Vowels can be uppercase or lowercase (`A` and `a`), so normalizing character case first simplifies checks."
    },
    {
      "uz": "Unli harflar to'plamini (`set(\"aeiou\")`) tuzib, satr bo'ylab har bir belgini `O(1)` vaqtda tekshiring.",
      "ru": "Создайте множество гласных (`set(\"aeiou\")`) и проверяйте каждый символ строки за `O(1)`.",
      "en": "Store the five lowercase vowels in a `set` (`{\"a\", \"e\", \"i\", \"o\", \"u\"}`) for `O(1)` membership lookup."
    },
    {
      "uz": "`s.lower()` bo'ylab yurib, belgi unlilar to'plamida bo'lsa hisoblagichni `1` ga oshiring.",
      "ru": "Пройдитесь по `s.lower()` и увеличивайте счётчик на `1`, если символ входит во множество гласных.",
      "en": "Iterate over `s.lower()` and increment a counter whenever the character is in your vowel set."
    }
  ],
  "reverse-words-order": [
    {
      "uz": "So'zlar orasida bir nechta bo'sh joy va satr boshida/oxirida ortiqcha bo'shliqlar bo'lishi mumkin.",
      "ru": "Между словами может быть несколько пробелов, а также лишние пробелы в начале и конце строки.",
      "en": "There can be leading, trailing, or multiple consecutive spaces between words that must not appear in the output."
    },
    {
      "uz": "Python'da argumentlarsiz `s.split()` barcha ortiqcha bo'shliqlarni avtomatik olib tashlab, faqat so'zlar ro'yxatini beradi.",
      "ru": "В Python вызов `s.split()` без аргументов автоматически убирает лишние пробелы и возвращает список слов.",
      "en": "In Python, calling `s.split()` with no arguments splits on any whitespace and discards empty tokens."
    },
    {
      "uz": "Olingan so'zlar ro'yxatini teskari aylantirib (`words[::-1]`), ularni bitta bo'sh joy bilan `\" \".join(...)` orqali birlashtiring.",
      "ru": "Разверните список слов (`words[::-1]`) и объедините их одним пробелом через `\" \".join(...)`.",
      "en": "Reverse the resulting word list (`words[::-1]`) and join the words with a single space using `\" \".join(...)`."
    }
  ],
  "run-length-badge-encode": [
    {
      "uz": "Umumiy chastotani emas, faqat ketma-ket bir xil kelgan belgilar guruhini sanash kerak (`\"ABA\"` -> `\"A1B1A1\"`).",
      "ru": "Нужно считать именно подряд идущие одинаковые символы, а не общую частоту (`\"ABA\"` -> `\"A1B1A1\"`).",
      "en": "Count consecutive runs only, not global character frequencies (`\"ABA\"` -> `\"A1B1A1\"`)."
    },
    {
      "uz": "`cur` va `count` o'zgaruvchilari bilan satrni bir marta aylanib chiqing va bo'laklarni ro'yxatga qo'shing.",
      "ru": "Пройдите строку один раз с переменными `cur` и `count`, складывая блоки в список.",
      "en": "Scan once with `cur` and `count`, pushing encoded chunks into a list for `\"\".join(...)`."
    },
    {
      "uz": "Sikl tugagandan keyin oxirgi guruhni ro'yxatga qo'shishni unutmang (va bo'sh satrga `\"\"` qaytaring).",
      "ru": "Не забудьте добавить последнюю серию после цикла и вернуть `\"\"` для пустой строки.",
      "en": "Remember to append the final run after the loop finishes (and return `\"\"` for empty input)."
    }
  ],
  "check-rotation-password": [
    {
      "uz": "Avval `len(a) == len(b)` ekanini tekshiring — har xil uzunlikdagi satrlar siklik siljish bo'la olmaydi.",
      "ru": "Сначала проверьте `len(a) == len(b)` — строки разной длины не могут быть сдвигами друг друга.",
      "en": "First check `len(a) == len(b)` — strings of different lengths can never be rotations."
    },
    {
      "uz": "`a` satrini o'ziga ulasangiz (`a + a`), unda `a` ning barcha siklik siljishlari uzluksiz qism satr bo'lib uchraydi.",
      "ru": "В удвоенной строке `a + a` содержатся все возможные циклические сдвиги строки `a`.",
      "en": "Concatenating `a + a` contains every possible cyclic shift of `a` as a contiguous substring."
    },
    {
      "uz": "Natijani `len(a) == len(b) and b in (a + a)` ko'rinishida qaytaring (bu `(\"\", \"\")` holatini ham `True` qiladi).",
      "ru": "Верните `len(a) == len(b) and b in (a + a)` (корректно обрабатывает и `(\"\", \"\")`).",
      "en": "Return `len(a) == len(b) and b in (a + a)`, which also handles `(\"\", \"\") -> True`."
    }
  ],
  "longest-shared-prefix": [
    {
      "uz": "Bo'sh ro'yxat `[]` bo'lsa darhol `\"\"` qaytaring.",
      "ru": "Если список пуст (`[]`), сразу верните `\"\"`.",
      "en": "Return `\"\"` immediately if `routes` is empty."
    },
    {
      "uz": "Birinchi satrni namuna sifatida olib, har bir `i` ustundagi belgini qolgan barcha satrlar bilan solishtiring.",
      "ru": "Возьмите первую строку как образец и сравнивайте `i`-й символ со всеми остальными строками.",
      "en": "Use the first string as a reference and compare column `i` across every other string."
    },
    {
      "uz": "`i >= len(word) or word[i] != ch` bo'lgan birinchi zahotiyoq `first[:i]` ni qaytaring.",
      "ru": "Как только встретится `i >= len(word) or word[i] != ch`, сразу верните `first[:i]`.",
      "en": "Return `first[:i]` at the first string where `i >= len(word)` or `word[i] != ch`."
    }
  ],
  "decode-nested-repeat": [
    {
      "uz": "Ko'p xonali raqamlar (`12[x]`) bo'lishi mumkin, shuning uchun `num = num * 10 + int(ch)` bilan to'liq sonni yig'ing.",
      "ru": "Множитель может быть многозначным (`12[x]`), поэтому собирайте его через `num = num * 10 + int(ch)`.",
      "en": "Counts may have multiple digits (`12[x]`), so build the full integer via `num = num * 10 + int(ch)`."
    },
    {
      "uz": "Ichma-ich qavslarni yechish uchun `(oldingi_belgilar, takror_soni)` juftligini stekda saqlang.",
      "ru": "Для вложенных скобок храните пары `(предыдущий_текст, множитель)` в стеке.",
      "en": "Use a stack storing `(previous_chars, repeat_count)` whenever you encounter `[`."
    },
    {
      "uz": "`[` kelganda stekga joylab `curr = []`, `num = 0` qiling; `]` kelganda `prev, k = stack.pop()` qilib `curr = prev + curr * k` yangilang.",
      "ru": "На `[` сохраняйте и сбрасывайте `curr = []`, `num = 0`; на `]` извлекайте `prev, k` и обновляйте `curr = prev + curr * k`.",
      "en": "On `[`, push and reset `curr = []`, `num = 0`; on `]`, pop `(prev, k)` and set `curr = prev + curr * k`."
    }
  ],
  "format-message-lines": [
    {
      "uz": "Avval `words = text.split()` orqali barcha ortiqcha bo'shliqlarni olib tashlang; bo'sh bo'lsa `[]` qaytaring.",
      "ru": "Сначала уберите лишние пробелы через `words = text.split()`; если слов нет, верните `[]`.",
      "en": "Split with `text.split()` to discard extra spaces; return `[]` if no words remain."
    },
    {
      "uz": "Joriy qatorga yangi so'z qo'shilganda orasidagi bitta bo'shliqni ham hisoblang (`cur_len + 1 + len(w) <= width`).",
      "ru": "Учитывайте один пробел между словами при проверке лимита (`cur_len + 1 + len(w) <= width`).",
      "en": "Include the separating space in the width check: `cur_len + 1 + len(w) <= width`."
    },
    {
      "uz": "Agar sig'masa joriy qatorni natijaga yozib, yangi qatorni `w` so'zidan boshlang (`w` ning o'zi `width` dan uzun bo'lsa ham alohida qatorga tushadi).",
      "ru": "Если слово не помещается, закройте текущую строку и начните новую со слова `w` (длинное слово останется на своей строке).",
      "en": "If it overflows, flush the current line and start the next line with `w` (naturally keeping overlong words intact on their own line)."
    }
  ],
  "check-subsequence-code": [
    {
      "uz": "Belgilar ketma-ket bo'lishi shart emas, faqat tartibi saqlanishi kerak.",
      "ru": "Символы не обязаны идти подряд, но должны сохранять исходный порядок.",
      "en": "Characters need not be adjacent, only in the same relative order."
    },
    {
      "uz": "`small` uchun `i = 0` ko'rsatkichini ushlab, `full` bo'ylab yurishda mos kelganda `i` ni `1` ga oshiring.",
      "ru": "Ведите индекс `i = 0` по строке `small` и продвигайте его при каждом совпадении во время обхода `full`.",
      "en": "Maintain pointer `i = 0` into `small` and advance `i` whenever the current character of `full` matches `small[i]`."
    },
    {
      "uz": "`i == len(small)` ga yetgan zahoti `True` qaytaring; sikl tugaganda `i == len(small)` natijasini qaytaring.",
      "ru": "Верните `True`, как только `i == len(small)`; после цикла проверьте `i == len(small)`.",
      "en": "Return `True` early once `i == len(small)`; otherwise check `i == len(small)` at the end."
    }
  ],
  "isomorphic-cipher-check": [
    {
      "uz": "Faqat `a -> b` xaritasini tekshirish yetarli emas (`\"ab\"` va `\"aa\"` da ikkala belgi `'a'` ga bog'lanib qoladi).",
      "ru": "Проверки только `a -> b` недостаточно (`\"ab\"` и `\"aa\"` ошибочно совпадут).",
      "en": "Checking only `a -> b` allows two different characters in `a` to collide on the same character in `b`."
    },
    {
      "uz": "Ikkala yo'nalishda ham lug'at (`ab_map` va `ba_map`) saqlang va avval `len(a) == len(b)` ekanini tekshiring.",
      "ru": "Поддерживайте два словаря (`ab_map` и `ba_map`), предварительно проверив `len(a) == len(b)`.",
      "en": "Verify `len(a) == len(b)` and maintain two maps (`ab_map` and `ba_map`) to enforce a bijection."
    },
    {
      "uz": "Agar `x in ab_map` bo'lsa `ab_map[x] == y`, agar `y in ba_map` bo'lsa `ba_map[y] == x` shartlarini tekshiring.",
      "ru": "При повторе проверяйте оба направления: `ab_map[x] == y` и `ba_map[y] == x`.",
      "en": "If `x` or `y` was seen before, assert `ab_map.get(x) == y` and `ba_map.get(y) == x`."
    }
  ],
  "count-palindromic-slices": [
    {
      "uz": "Har bir palindrom o'z markaziga ega: toq uzunlikda bitta belgi `(i, i)`, juft uzunlikda ikkita qo'shni belgi `(i, i + 1)`.",
      "ru": "У каждого палиндрома есть центр: один символ `(i, i)` для нечётной длины или пара `(i, i + 1)` для чётной.",
      "en": "Every palindrome expands from a center: `(i, i)` for odd length or `(i, i + 1)` for even length."
    },
    {
      "uz": "`left >= 0 and right < len(s) and s[left] == s[right]` bo'lguncha kengaytirib, har qadamda hisoblagichni `1` ga oshiring.",
      "ru": "Расширяйте границы, пока `left >= 0 and right < len(s) and s[left] == s[right]`, увеличивая счётчик на каждом шаге.",
      "en": "Expand outward while `left >= 0 and right < len(s) and s[left] == s[right]`, adding `1` per expansion."
    },
    {
      "uz": "Har bir `i` uchun toq va juft markazlar natijalarini jamlang — bu `O(n^2)` vaqt va `O(1)` xotirada ishlaydi.",
      "ru": "Суммируйте результаты нечётного и чётного центров для каждого `i` (`O(n^2)` времени, `O(1)` памяти).",
      "en": "Sum odd and even expansions for every index `i` (`O(n^2)` time, `O(1)` space)."
    }
  ],
  "compare-version-tags": [
    {
      "uz": "Satr sifatida solishtirish (`\"1.10\" < \"1.2\"`) xato beradi — bo'laklarni `int` ga aylantirish kerak.",
      "ru": "Сравнение строк (`\"1.10\" < \"1.2\"`) неверно — преобразуйте сегменты в числа `int`.",
      "en": "Lexicographic string comparison fails (`\"1.10\" < \"1.2\"`); parse each dot-separated part as an `int`."
    },
    {
      "uz": "`a = [int(x) for x in v1.split('.')]` va `b = [int(x) for x in v2.split('.')]` ko'rinishida ajrating.",
      "ru": "Разбейте обе версии на списки целых чисел через `.split('.')` и `int(...)`.",
      "en": "Split both versions on `'.'` and convert each segment with `int(...)` (automatically stripping leading zeros)."
    },
    {
      "uz": "`max(len(a), len(b))` gacha yurib, qisqa ro'yxatning yetishmagan qismini `0` deb oling va birinchi farqda `-1` yoki `1` qaytaring.",
      "ru": "Пройдите до `max(len(a), len(b))`, подставляя `0` для отсутствующих сегментов, и верните `-1` или `1` при первом отличии.",
      "en": "Iterate up to `max(len(a), len(b))`, defaulting missing entries to `0`, and return `-1` or `1` at the first mismatch."
    }
  ],
  "smallest-window-covering": [
    {
      "uz": "Sirpanuvchi oyna (`left`, `right`) va `needed` belgilari chastotasini saqlaydigan lug'atdan foydalaning.",
      "ru": "Используйте скользящее окно (`left`, `right`) и словарь частот нужных символов из `needed`.",
      "en": "Use a sliding window `(left, right)` with a frequency map tracking counts required by `needed`."
    },
    {
      "uz": "`formed` o'zgaruvchisi nechta noyob belgi kerakli miqdorda yig'ilganini ko'rsatadi; `formed == len(need)` bo'lganda oyna yaroqli.",
      "ru": "Счётчик `formed` отслеживает, сколько уникальных символов набрали нужную частоту; окно валидно при `formed == len(need)`.",
      "en": "Track how many distinct required characters have met their target count (`formed == len(need)`)."
    },
    {
      "uz": "Oyna yaroqli bo'lganda eng qisqa natijani yangilab, `left` ni o'ngga siljitib oynani imkon qadar qisqartiring.",
      "ru": "Пока окно валидно, обновляйте лучший ответ и сужайте окно слева (`left += 1`).",
      "en": "While the window is valid, update the shortest span and shrink `left` rightward until validity breaks."
    }
  ]
};
