import type { ProblemStudyGuide } from "./types";

export const STRINGS_STUDY_GUIDES: Record<string, ProblemStudyGuide> = {
  "run-length-badge-encode": {
    slug: "run-length-badge-encode",
    intuition: {
      uz: "Ketma-ket bir xil belgilarni sanash uchun joriy belgi va hisoblagichni ushlab turamiz. Belgi o'zgarganda `<belgi><soni>` bo'lagini natija ro'yxatiga qo'shib, oxirida `\"\".join(...)` bilan birlashtiramiz.",
      ru: "Храним текущий символ и счётчик подряд идущих повторов. При смене символа добавляем `<символ><счётчик>` в список и в конце соединяем через `\"\".join(...)`.",
      en: "Track the active character and its consecutive count. Whenever the character changes, append `<char><count>` to a list and join once at the end.",
    },
    bruteForce: {
      title: {
        uz: "Satr qo'shish (`+=`) orqali siqish",
        ru: "Конкатенация строк через `+`",
        en: "String Concatenation Loop",
      },
      summary: {
        uz: "Har bir guruh tugaganda `out += char + str(count)` bilan yangi satr tuzamiz.",
        ru: "После каждой группы дописываем `out += char + str(count)`.",
        en: "Append each encoded run using string concatenation inside the loop.",
      },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(n)",
      complexityNote: {
        uz: "O'zgarmas satrlarni qayta-qayta nusxalash nazariy jihatdan kvadratik xotira nusxalashga olib kelishi mumkin.",
        ru: "Многократное создание новых строк при конкатенации в худшем случае квадратично.",
        en: "Repeated string concatenation can degrade toward quadratic copying as output grows.",
      },
      code: `def encode_runs(s):
    if not s:
        return ""
    out = ""
    i = 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1
        out += s[i] + str(j - i)
        i = j
    return out`,
    },
    optimal: {
      title: {
        uz: "Ro'yxat buferi bilan bir martalik o'tish",
        ru: "Один проход с буфером списка",
        en: "Single Pass + List Join",
      },
      summary: {
        uz: "Barcha bo'laklarni ro'yxatga yig'ib, oxirida bir marta `\"\".join(parts)` chaqiramiz.",
        ru: "Накапливаем фрагменты в списке и один раз вызываем `\"\".join(parts)`.",
        en: "Collect encoded chunks in a list and join once in linear time.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: {
        uz: "Har bir belgi aniq bir marta ko'riladi.",
        ru: "Каждый символ обрабатывается ровно один раз.",
        en: "Strict linear time and space.",
      },
      code: `def encode_runs(s):
    if not s:
        return ""
    parts = []
    cur = s[0]
    count = 1
    for ch in s[1:]:
        if ch == cur:
            count += 1
        else:
            parts.append(f"{cur}{count}")
            cur = ch
            count = 1
    parts.append(f"{cur}{count}")
    return "".join(parts)`,
    },
    edgeCases: [
      {
        uz: "Bo'sh satr `\"\"` uchun `\"\"`, bitta belgi `\"X\"` uchun `\"X1\"` qaytishi kerak.",
        ru: "Для пустой строки `\"\"` ответ `\"\"`, для одного символа `\"X\"` — `\"X1\"`.",
        en: "Empty string returns `\"\"`; single character `\"X\"` returns `\"X1\"`.",
      },
      {
        uz: "Katta-kichik harflar har xil hisoblanadi (`\"AaA\"` -> `\"A1a1A1\"`).",
        ru: "Регистр различается (`\"AaA\"` -> `\"A1a1A1\"`).",
        en: "Encoding is case-sensitive (`\"AaA\"` -> `\"A1a1A1\"`).",
      },
    ],
    commonMistakes: [
      {
        uz: "Sikl tugagandan keyin oxirgi guruhni `parts.append(...)` qilishni unutish.",
        ru: "Забыть записать последнюю группу после завершения цикла.",
        en: "Forgetting to flush the final run after the loop ends.",
      },
      {
        uz: "Ketma-ketlik o'rniga umumiy chastotani (`Counter`) sanash `\"ABA\"` ni noto'g'ri kodlaydi.",
        ru: "Подсчёт общей частоты через `Counter` ошибочно объединяет несмежные символы в `\"ABA\"`.",
        en: "Using a global frequency map merges non-adjacent repeats and fails on `\"ABA\"`.",
      },
    ],
    relatedSlugs: ["decode-nested-repeat", "longest-upward-streak"],
  },
  "check-rotation-password": {
    slug: "check-rotation-password",
    intuition: {
      uz: "Agar `a` va `b` uzunliklari teng bo'lsa, `a` ning barcha siklik siljishlari `a + a` satrining qism satrlari sifatida uchraydi.",
      ru: "Если длины `a` и `b` равны, все циклические сдвиги строки `a` являются подстроками строки `a + a`.",
      en: "When `len(a) == len(b)`, every cyclic rotation of `a` appears as a contiguous substring inside `a + a`.",
    },
    bruteForce: {
      title: {
        uz: "Barcha `n` ta siljishni tekshirish",
        ru: "Перебор всех `n` сдвигов",
        en: "Try All n Rotations",
      },
      summary: {
        uz: "Har bir `k` siljish uchun `a[k:] + a[:k] == b` shartini solishtiramiz.",
        ru: "Для каждого сдвига `k` сравниваем `a[k:] + a[:k]` со строкой `b`.",
        en: "Compare `a[k:] + a[:k] == b` for every offset `0 <= k < len(a)`.",
      },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(n)",
      complexityNote: {
        uz: "Har bir qadamda yangi kesma satr yaratiladi.",
        ru: "На каждой итерации создаётся новый срез строки.",
        en: "Builds and compares a new rotated string on each iteration.",
      },
      code: `def is_rotation(a, b):
    if len(a) != len(b):
        return False
    if not a:
        return True
    for i in range(len(a)):
        if a[i:] + a[:i] == b:
            return True
    return False`,
    },
    optimal: {
      title: {
        uz: "Ikkilangan satrda qism satr qidirish",
        ru: "Поиск подстроки в удвоенной строке",
        en: "Doubled-String Containment",
      },
      summary: {
        uz: "Uzunliklar tengligini tekshirib, `b in (a + a)` ifodasini qaytaramiz.",
        ru: "Проверив равенство длин, возвращаем `b in (a + a)`.",
        en: "Check equal lengths first, then return `b in (a + a)`.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: {
        uz: "Python'ning ichki qism satr qidiruvi tez (amaliy `O(n)`) ishlaydi.",
        ru: "Встроенный поиск подстроки в Python работает очень быстро (практически `O(n)`).",
        en: "Uses CPython's optimized substring search (practically linear).",
      },
      code: `def is_rotation(a, b):
    return len(a) == len(b) and b in (a + a)`,
    },
    edgeCases: [
      {
        uz: "Ikkala satr bo'sh bo'lsa (`\"\"`, `\"\"`) natija `True`.",
        ru: "Две пустые строки дают `True`.",
        en: "Two empty strings return `True`.",
      },
      {
        uz: "Bir xil belgi to'plamiga ega bo'lishi yetarli emas (`\"abcd\"`, `\"acbd\"` -> `False`).",
        ru: "Совпадение набора символов не гарантирует сдвиг (`\"abcd\"`, `\"acbd\"` -> `False`).",
        en: "Being anagrams is not enough (`\"abcd\"`, `\"acbd\"` -> `False`).",
      },
    ],
    commonMistakes: [
      {
        uz: "`len(a) == len(b)` tekshiruvini unutish `\"ab\"` va `\"a\"` juftligiga xato `True` beradi.",
        ru: "Без проверки `len(a) == len(b)` пара `\"ab\"` и `\"a\"` ошибочно вернёт `True`.",
        en: "Omitting `len(a) == len(b)` falsely accepts shorter substrings like `a = \"ab\"`, `b = \"a\"`.",
      },
      {
        uz: "Tartibni e'tiborsiz qoldirib `sorted(a) == sorted(b)` bilan tekshirish.",
        ru: "Сравнивать отсортированные строки (`sorted(a) == sorted(b)`), игнорируя порядок.",
        en: "Comparing `sorted(a) == sorted(b)` checks anagrams rather than cyclic shifts.",
      },
    ],
    relatedSlugs: ["rotate-shelf-codes", "longest-shared-prefix"],
  },
  "longest-shared-prefix": {
    slug: "longest-shared-prefix",
    intuition: {
      uz: "Birinchi satrning har bir `i`-belgisini qolgan barcha satrlarning `i`-belgisi bilan solishtiramiz (vertikal skanerlash). Birinchi farq yoki satr tugashida `routes[0][:i]` ni qaytaramiz.",
      ru: "Сравниваем `i`-й символ первой строки с `i`-ми символами всех остальных строк (вертикальный обход). При первом расхождении возвращаем `routes[0][:i]`.",
      en: "Compare character `i` across every string (vertical scan). Stop and return `routes[0][:i]` at the first mismatch or end of any string.",
    },
    bruteForce: {
      title: {
        uz: "Prefiksni birma-bir qisqartirish",
        ru: "Постепенное укорачивание префикса",
        en: "Iterative Prefix Shrinking",
      },
      summary: {
        uz: "`prefix = routes[0]` deb olib, har bir satr `startswith(prefix)` bo'lmaguncha oxirgi belgisini kesamiz.",
        ru: "Берём `prefix = routes[0]` и укорачиваем с конца, пока очередная строка не начнётся с него.",
        en: "Start with `prefix = routes[0]` and trim its trailing character until each route starts with it.",
      },
      timeComplexity: "O(S)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "`S` — barcha satrlar uzunliklarining umumiy yig'indisi.",
        ru: "`S` — суммарная длина всех строк списка.",
        en: "`S` is the total number of characters across all routes.",
      },
      code: `def longest_shared_prefix(routes):
    if not routes:
        return ""
    prefix = routes[0]
    for word in routes[1:]:
        while not word.startswith(prefix):
            prefix = prefix[:-1]
            if not prefix:
                return ""
    return prefix`,
    },
    optimal: {
      title: {
        uz: "Vertikal belgilar bo'ylab skanerlash",
        ru: "Вертикальное сравнение символов",
        en: "Vertical Character Scan",
      },
      summary: {
        uz: "Birinchi farqda darhol to'xtaydi va qolgan satrlarning oxirigacha o'qib chiqmaydi.",
        ru: "Немедленно завершается при первом расхождении без лишних срезов строк.",
        en: "Terminates at the first mismatch column with zero intermediate prefix string copies.",
      },
      timeComplexity: "O(S)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "Eng yomon holatda `S` ta belgi ko'riladi; farq boshida bo'lsa deyarli `O(n)`.",
        ru: "В худшем случае `O(S)`; при раннем расхождении завершается за `O(n)`.",
        en: "Worst-case `O(S)` character comparisons; stops early in `O(n)` when prefixes diverge quickly.",
      },
      code: `def longest_shared_prefix(routes):
    if not routes:
        return ""
    first = routes[0]
    for i, ch in enumerate(first):
        for word in routes[1:]:
            if i >= len(word) or word[i] != ch:
                return first[:i]
    return first`,
    },
    edgeCases: [
      {
        uz: "Bo'sh ro'yxat `[]` yoki ichida `\"\"` bor ro'yxat uchun `\"\"` qaytishi kerak.",
        ru: "Для пустого списка `[]` или списка с `\"\"` возвращается `\"\"`.",
        en: "Empty lists and lists containing `\"\"` must return `\"\"`.",
      },
      {
        uz: "Qisqaroq satr boshqasining boshida bo'lsa (`[\"prefix\", \"pre\"]` -> `\"pre\"`).",
        ru: "Короткая строка является префиксом длинной (`[\"prefix\", \"pre\"]` -> `\"pre\"`).",
        en: "Check `i >= len(word)` before `word[i]` when a later string is shorter.",
      },
    ],
    commonMistakes: [
      {
        uz: "`i >= len(word)` shartini tekshirmaslik `IndexError` keltirib chiqaradi.",
        ru: "Без проверки `i >= len(word)` возникает `IndexError` на коротких строках.",
        en: "Checking `word[i]` before `i >= len(word)` crashes on shorter strings.",
      },
      {
        uz: "Katta-kichik harflarni tenglashtirib yuborish (`\"Case\"` va `\"case\"` mos emas).",
        ru: "Неверное приведение к нижнему регистру (`\"Case\"` и `\"case\"` различаются).",
        en: "Lowercasing inputs breaks case-sensitive matching (`\"Case\"` vs `\"case\"`).",
      },
    ],
    relatedSlugs: ["check-rotation-password", "count-vowels"],
  },
  "decode-nested-repeat": {
    slug: "decode-nested-repeat",
    intuition: {
      uz: "Qavslar ichma-ich joylashishi stek (LIFO) tuzilmasiga mukammal mos tushadi. `[` kelganda oldingi qism matn va takror sonini stekga saqlaymiz; `]` kelganda stekdan chiqarib `oldingi + joriy * k` qilamiz.",
      ru: "Вложенные скобки идеально обрабатываются стеком (LIFO). На `[` сохраняем накопленный текст и число повторов; на `]` извлекаем пару и собираем `prev + curr * k`.",
      en: "Nested brackets naturally match a stack (LIFO). On `[`, push `(current_chars, repeat_count)` and reset; on `]`, pop and compute `prev + curr * k`.",
    },
    bruteForce: {
      title: {
        uz: "Ichki qavslarni takroriy qidirib ochish",
        ru: "Повторная замена самой внутренней пары скобок",
        en: "Repeated Innermost Replacement",
      },
      summary: {
        uz: "Regex yordamida ichida boshqa `[` bo'lmagan eng ichki `k[matn]` bo'lagini qavslar tugaguncha almashtirib boramiz.",
        ru: "С помощью регулярного выражения заменяем самую внутреннюю конструкцию `k[текст]`, пока есть скобки.",
        en: "Repeatedly expand the innermost `k[letters]` block with regex until no brackets remain.",
      },
      timeComplexity: "O(M · D)",
      spaceComplexity: "O(M)",
      complexityNote: {
        uz: "`M` — yakuniy satr uzunligi, `D` — ichma-ichlik chuqurligi. Har safar butun satr qayta qidiriladi.",
        ru: "`M` — длина результата, `D` — глубина вложенности. Строка пересканируется многократно.",
        en: "Rescans the expanding string on every nesting layer.",
      },
      code: `import re

def decode_schedule(encoded):
    pattern = re.compile(r"(\\d+)\\[([^\\[\\]]*)\\]")
    s = encoded
    while "[" in s:
        s = pattern.sub(lambda m: m.group(2) * int(m.group(1)), s)
    return s`,
    },
    optimal: {
      title: {
        uz: "Bitta o'tishli stek parseri",
        ru: "Однопроходный парсер на стеке",
        en: "Single-Pass Stack Parser",
      },
      summary: {
        uz: "Ko'p xonali raqamlarni `num = num * 10 + int(ch)` bilan yig'amiz va stek yordamida har bir belgini bir marta ko'rib chiqamiz.",
        ru: "Многозначные числа собираем через `num = num * 10 + int(ch)` и разбираем вход за один проход.",
        en: "Accumulate multi-digit counts with `num = num * 10 + int(ch)` and expand each frame with a stack.",
      },
      timeComplexity: "O(M)",
      spaceComplexity: "O(M)",
      complexityNote: {
        uz: "Katta natijalarni (`M`) to'g'ridan-to'g'ri ro'yxat buferi orqali yig'adi.",
        ru: "Линейно относительно длины распакованной строки `M`.",
        en: "Linear in the decoded output length `M`.",
      },
      code: `def decode_schedule(encoded):
    stack = []
    curr = []
    num = 0
    for ch in encoded:
        if ch.isdigit():
            num = num * 10 + int(ch)
        elif ch == "[":
            stack.append((curr, num))
            curr = []
            num = 0
        elif ch == "]":
            prev, k = stack.pop()
            curr = prev + curr * k
        else:
            curr.append(ch)
    return "".join(curr)`,
    },
    edgeCases: [
      {
        uz: "Ko'p xonali takror sonlari (`\"12[x]\"` -> 12 ta `x`) ni bitta raqam deb qabul qilib qo'ymang.",
        ru: "Многозначные числа (`\"12[x]\"`) нельзя читать по одной цифре.",
        en: "Multi-digit multipliers like `\"12[x]\"` must be parsed as `12`, not `1` and `2`.",
      },
      {
        uz: "Qavslarsiz oddiy satr (`\"plain\"`) va bo'sh satr (`\"\"`) o'zgarmasdan qaytishi kerak.",
        ru: "Строка без скобок (`\"plain\"`) и пустая строка (`\"\"`) возвращаются без изменений.",
        en: "Plain strings without brackets and empty strings return unchanged.",
      },
    ],
    commonMistakes: [
      {
        uz: "`[` kelganda `num` ni `0` ga tushirishni unutish keyingi ichki takror sonini buzadi.",
        ru: "Забыть сбросить `num = 0` при встрече `[` — ломает вложенные множители.",
        en: "Forgetting to reset `num = 0` on `[` corrupts the next repeat count.",
      },
      {
        uz: "`curr * k` o'rniga butun `prev` ni ham takrorlab yuborish (`(prev + curr) * k`).",
        ru: "Умножать `(prev + curr) * k` вместо `prev + curr * k`.",
        en: "Computing `(prev + curr) * k` mistakenly repeats outer prefix characters.",
      },
    ],
    relatedSlugs: ["valid-brackets", "run-length-badge-encode"],
  },
  "format-message-lines": {
    slug: "format-message-lines",
    intuition: {
      uz: "Matnni `text.split()` bilan so'zlarga ajratamiz. Agar keyingi so'z joriy qatorga bitta bo'shliq bilan qo'shilganda `<= width` bo'lsa, shu qatorga qo'shamiz; aks holda yangi qator boshlaymiz.",
      ru: "Разбиваем текст через `text.split()`. Если следующее слово с одним пробелом помещается в `width`, добавляем его в текущую строку; иначе начинаем новую.",
      en: "Split into words via `text.split()`. Append the next word with a single space if `cur_len + 1 + len(word) <= width`; otherwise flush and start a new line.",
    },
    bruteForce: {
      title: {
        uz: "Har safar satr qo'shib uzunligini tekshirish",
        ru: "Проверка через конкатенацию строки",
        en: "String-Based Line Accumulation",
      },
      summary: {
        uz: "Joriy qatorni satr sifatida ushlab `len(cur) + 1 + len(word) <= width` ni tekshiramiz.",
        ru: "Храним текущую строку целиком и проверяем `len(cur) + 1 + len(word) <= width`.",
        en: "Maintain the active line string directly and flush whenever adding the next word exceeds `width`.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: {
        uz: "Barcha so'zlar bir marta ko'riladi.",
        ru: "Каждое слово просматривается один раз.",
        en: "Each word is processed once in linear time.",
      },
      code: `def wrap_message_lines(text, width):
    words = text.split()
    if not words:
        return []
    lines = []
    cur = words[0]
    for w in words[1:]:
        if len(cur) + 1 + len(w) <= width:
            cur = cur + " " + w
        else:
            lines.append(cur)
            cur = w
    lines.append(cur)
    return lines`,
    },
    optimal: {
      title: {
        uz: "Ro'yxat buferi + aniq uzunlik hisobi",
        ru: "Буфер слов + точный подсчёт длины",
        en: "Word Buffer + Length Tracking",
      },
      summary: {
        uz: "So'zlarni joriy qator ro'yxatida yig'ib, qator tugaganda bir marta `\" \".join(cur_words)` chaqiramiz.",
        ru: "Собираем слова текущей строки в список и соединяем через `\" \".join(cur_words)` один раз на строку.",
        en: "Track `cur_words` and `cur_len` to avoid repeated string concatenation when lines hold many short words.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: {
        uz: "Satrlarni qayta nusxalamasdan optimal `O(n)` vaqtda ishlaydi.",
        ru: "Работает за оптимальное время `O(n)` без лишнего копирования строк.",
        en: "Strict `O(n)` with zero quadratic line-rebuilding overhead.",
      },
      code: `def wrap_message_lines(text, width):
    words = text.split()
    if not words:
        return []
    lines = []
    cur_words = [words[0]]
    cur_len = len(words[0])
    for w in words[1:]:
        if cur_len + 1 + len(w) <= width:
            cur_words.append(w)
            cur_len += 1 + len(w)
        else:
            lines.append(" ".join(cur_words))
            cur_words = [w]
            cur_len = len(w)
    lines.append(" ".join(cur_words))
    return lines`,
    },
    edgeCases: [
      {
        uz: "Qator uzunligi aynan `width` ga teng bo'lsa (`\"one two\"`, `width = 7`) bo'linmasligi kerak (`<=`).",
        ru: "Если длина строки ровно равна `width` (`\"one two\"`, `width = 7`), перенос не выполняется (`<=`).",
        en: "An exact fit (`len == width`, e.g. `\"one two\"` with `width = 7`) must stay on one line.",
      },
      {
        uz: "`width` dan uzun bitta so'z bo'lsa, u kesilmasdan alohida qatorga tushadi; bo'sh/probelli matn `[]` beradi.",
        ru: "Слово длиннее `width` помещается целиком на отдельной строке; пустой текст даёт `[]`.",
        en: "Single words longer than `width` stay intact on their own line; whitespace-only input returns `[]`.",
      },
    ],
    commonMistakes: [
      {
        uz: "So'zlar orasidagi bo'shliqni (`+ 1`) uzunlikka qo'shishni unutish.",
        ru: "Забыть учесть пробел (`+ 1`) между словами при проверке ширины.",
        en: "Forgetting the `+ 1` for the separating space overflows `width` by 1 character.",
      },
      {
        uz: "`<= width` o'rniga `< width` yozish aniq sig'adigan qatorlarni keraksiz bo'lib yuboradi.",
        ru: "Использование `< width` вместо `<= width` лишний раз переносит идеально подходящую строку.",
        en: "Using `< width` instead of `<= width` wraps lines that fit exactly.",
      },
    ],
    relatedSlugs: ["reverse-words-order", "longest-shared-prefix"],
  },
};
