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
  "check-subsequence-code": {
    slug: "check-subsequence-code",
    intuition: {
      uz: "`full` bo'ylab chapdan o'ngga yurishda `small[i]` ga duch kelgan birinchi imkoniyatda uni olish (ochko'zlik) har doim optimal, chunki keyingi belgilarga ko'proq joy qoladi.",
      ru: "При проходе `full` слева направо жадно брать первое совпадение для `small[i]` всегда оптимально — это оставляет максимум хвоста для оставшихся символов.",
      en: "Greedily matching `small[i]` at its earliest occurrence in `full` is always optimal because it leaves the longest remaining suffix.",
    },
    bruteForce: {
      title: { uz: "Iterator bilan qidirish", ru: "Поиск через `full.find`", en: "Repeated Index Find" },
      summary: { uz: "Har bir `ch in small` uchun `pos = full.find(ch, pos)` bilan keyingi o'rnini izlaymiz.", ru: "Для каждого символа `small` вызываем `full.find(ch, pos)`.", en: "Search sequentially for each character using `full.find(ch, pos)`." },
      timeComplexity: "O(len(full))",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Qisqa va amalda juda tez ishlaydi.", ru: "Коротко и быстро на практике.", en: "Concise and fast in CPython." },
      code: `def is_subsequence(small, full):
    pos = 0
    for ch in small:
        found = full.find(ch, pos)
        if found == -1:
            return False
        pos = found + 1
    return True`,
    },
    optimal: {
      title: { uz: "Ikki ko'rsatkichli skanerlash", ru: "Сканирование двумя указателями", en: "Two-Pointer Scan" },
      summary: { uz: "`small` dagi `i` ko'rsatkichi `len(small)` ga yetgan zahoti `True` qaytaramiz.", ru: "Как только указатель `i` дойдёт до `len(small)`, сразу возвращаем `True`.", en: "Advance `i` on match and exit early as soon as `i == len(small)`." },
      timeComplexity: "O(len(full))",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Qo'shimcha xotira sarflanmaydi.", ru: "Работает без дополнительной памяти.", en: "Single pass, constant extra space." },
      code: `def is_subsequence(small, full):
    if not small:
        return True
    i = 0
    target = len(small)
    for ch in full:
        if ch == small[i]:
            i += 1
            if i == target:
                return True
    return False`,
    },
    edgeCases: [
      { uz: "Bo'sh `small = \"\"` har qanday satrning (jumladan `\"\"`) qism ketma-ketligidir (`True`).", ru: "Пустая `small` всегда является подпоследовательностью (`True`).", en: "Empty `small` is always a subsequence (`True`)." },
      { uz: "Takrorlangan belgilar (`\"aaa\"`, `\"aa\"` -> `False`).", ru: "Дубликаты (`\"aaa\"`, `\"aa\"` -> `False`).", en: "Repeated chars must each match distinct indices (`\"aaa\"`, `\"aa\"` -> `False`)." },
    ],
    commonMistakes: [
      { uz: "`set(small) <= set(full)` deb tekshirish tartib va takrorlanishni yo'qotadi.", ru: "Проверка через множества игнорирует порядок и кратность.", en: "Using sets ignores both character order and multiplicity." },
      { uz: "Bo'sh `small` uchun `small[0]` ga murojaat qilib `IndexError` olish.", ru: "Обращение к `small[0]` при пустой строке `small`.", en: "Indexing `small[0]` before checking `if not small`." },
    ],
    relatedSlugs: ["is-palindrome-clean", "longest-shared-prefix"],
  },
  "isomorphic-cipher-check": {
    slug: "isomorphic-cipher-check",
    intuition: {
      uz: "Izomorflik ikki tomonlama bir-biriga bog'lanishni (biyeksiya) talab qiladi: `a` dagi bitta belgi doim `b` dagi bitta belgiga, va aksincha `b` dagi bitta belgi doim `a` dagi bitta belgiga mos kelishi shart.",
      ru: "Изоморфность требует биекции: каждый символ `a` всегда переходит в один символ `b`, и наоборот — разные символы `a` не могут переходить в один символ `b`.",
      en: "Isomorphism requires a bijection: each character in `a` maps to a unique character in `b`, and no two characters in `a` share the same target in `b`.",
    },
    bruteForce: {
      title: { uz: "Kanonik indeks imzosini solishtirish", ru: "Сравнение канонических сигнатур", en: "First-Occurrence Signature" },
      summary: { uz: "Har ikkala satrni har bir belgining birinchi uchragan indeksiga aylantirib solishtiramiz.", ru: "Кодируем каждую строку индексами первых вхождений символов и сравниваем списки.", en: "Encode both strings as lists of first-seen indices and compare them." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Juda sodda, lekin ikkita to'liq ro'yxat ajratadi.", ru: "Наглядно, но строит два полных списка.", en: "Clear idea, allocating two signature lists." },
      code: `def are_isomorphic(a, b):
    if len(a) != len(b):
        return False
    def sig(s):
        idx = {}
        out = []
        for ch in s:
            if ch not in idx:
                idx[ch] = len(idx)
            out.append(idx[ch])
        return out
    return sig(a) == sig(b)`,
    },
    optimal: {
      title: { uz: "Ikki tomonlama lug'at bilan erta chiqish", ru: "Два словаря с ранним выходом", en: "Dual-Map Bijection Check" },
      summary: { uz: "`ab` va `ba` lug'atlarini parallel yurgizib, birinchi ziddiyatda darhol `False` qaytaramiz.", ru: "Ведём словари `ab` и `ba` одновременно и выходим при первом конфликте.", en: "Maintain `ab` and `ba` maps simultaneously and return `False` on the first conflict." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(k)",
      complexityNote: { uz: "`k` — noyob belgilar soni; darhol to'xtaydi.", ru: "`k` — число уникальных символов; поддерживает ранний выход.", en: "Space is bounded by distinct characters `k`, with early exit on mismatch." },
      code: `def are_isomorphic(a, b):
    if len(a) != len(b):
        return False
    ab = {}
    ba = {}
    for x, y in zip(a, b):
        if x in ab and ab[x] != y:
            return False
        if y in ba and ba[y] != x:
            return False
        ab[x] = y
        ba[y] = x
    return True`,
    },
    edgeCases: [
      { uz: "Bir tomonlama ziddiyat (`\"ab\"`, `\"aa\"` -> `False`) va ikki tomonlama chalkashlik (`\"badc\"`, `\"baba\"` -> `False`).", ru: "Конфликты вида `\"ab\"`/`\"aa\"` и `\"badc\"`/`\"baba\"` должны давать `False`.", en: "Catch one-way collisions (`\"ab\"`, `\"aa\"`) and swapped conflicts (`\"badc\"`, `\"baba\"`)." },
      { uz: "Har xil uzunliklar `False`, ikkita bo'sh satr `True`.", ru: "Разные длины дают `False`, две пустые строки — `True`.", en: "Unequal lengths return `False`; `(\"\", \"\")` returns `True`." },
    ],
    commonMistakes: [
      { uz: "Faqat `a -> b` lug'atini tekshirib `b -> a` ni unutish.", ru: "Проверять только одностороннее соответствие `a -> b`.", en: "Checking only `a -> b` lets multiple characters map to the same target." },
      { uz: "`len(a) != len(b)` tekshiruvini unutish (`zip` uzun satr oxirini kesib tashlaydi).", ru: "Забыть проверку длин (`zip` обрежет более длинную строку).", en: "Omitting `len(a) != len(b)` because `zip` silently truncates the longer string." },
    ],
    relatedSlugs: ["first-unique-char", "check-rotation-password"],
  },
  "count-palindromic-slices": {
    slug: "count-palindromic-slices",
    intuition: {
      uz: "Barcha `n^2` qism satrni kesib tekshirish o'rniga, har bir markazdan (bitta belgi yoki ikkita qo'shni belgi) tashqariga qarab teng belgilar davom etguncha kengayamiz.",
      ru: "Вместо проверки всех `n^2` срезов расширяемся от каждого центра (один символ или пара соседних), пока края совпадают.",
      en: "Instead of slicing and reversing all `n^2` substrings, expand outward from each of the `2n - 1` centers while outer characters match.",
    },
    bruteForce: {
      title: { uz: "Har bir qism satrni teskari solishtirish", ru: "Проверка всех подстрок через срез", en: "Slice & Reverse Every Substring" },
      summary: { uz: "Barcha `(i, j)` juftliklari uchun `sub == sub[::-1]` ni tekshiramiz.", ru: "Для каждой пары `(i, j)` проверяем `sub == sub[::-1]`.", en: "Check `s[i:j] == s[i:j][::-1]` for every substring." },
      timeComplexity: "O(n³)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Kesma yaratish va solishtirish tufayli kubik vaqt.", ru: "Кубическая сложность из-за создания срезов.", en: "Cubic time due to slicing and reversing." },
      code: `def count_palindromes(s):
    n = len(s)
    total = 0
    for i in range(n):
        for j in range(i + 1, n + 1):
            sub = s[i:j]
            if sub == sub[::-1]:
                total += 1
    return total`,
    },
    optimal: {
      title: { uz: "Markazlardan kengaytirish (O(n²), O(1))", ru: "Расширение от центра (O(n²), O(1))", en: "Expand Around Centers" },
      summary: { uz: "Toq markaz `(i, i)` va juft markaz `(i, i + 1)` dan tashqariga kengaytirib, har qadamda hisoblagichni oshiramiz.", ru: "Для каждого `i` расширяем центры `(i, i)` и `(i, i + 1)`, увеличивая счётчик при каждом совпадении.", en: "Expand both `(i, i)` and `(i, i + 1)` for every index `i` with zero substring allocation." },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Har bir kengayish `O(1)` vaqt va xotirasiz.", ru: "Без выделения памяти под подстроки.", en: "Zero extra space and an order of magnitude faster than brute force." },
      code: `def count_palindromes(s):
    n = len(s)
    total = 0
    for i in range(n):
        for left, right in ((i, i), (i, i + 1)):
            while left >= 0 and right < n and s[left] == s[right]:
                total += 1
                left -= 1
                right += 1
    return total`,
    },
    edgeCases: [
      { uz: "Bo'sh satr `\"\"` -> `0`, bitta belgi `\"z\"` -> `1`.", ru: "Пустая строка `\"\"` -> `0`, один символ -> `1`.", en: "Empty string returns `0`; single char returns `1`." },
      { uz: "Juft uzunlikdagi palindromlar (`\"abba\"` -> `6`) uchun `(i, i + 1)` markazi shart.", ru: "Для чётных палиндромов (`\"abba\"` -> `6`) необходим центр `(i, i + 1)`.", en: "Even-length palindromes (`\"abba\"` -> `6`) require the `(i, i + 1)` center." },
    ],
    commonMistakes: [
      { uz: "Faqat toq markaz `(i, i)` ni tekshirib, `\"aa\"`, `\"abba\"` larni o'tkazib yuborish.", ru: "Забыть чётные центры `(i, i + 1)`.", en: "Checking only `(i, i)` misses all even-length palindromes." },
      { uz: "Bir xil matnli turli pozitsiyalarni `set` ga solib qo'shib yuborish.", ru: "Складывать палиндромы в `set`, теряя вхождения на разных позициях.", en: "Deduplicating palindromes in a `set` undercounts repeated slices at different indices." },
    ],
    relatedSlugs: ["is-palindrome-clean", "smallest-window-covering"],
  },
  "compare-version-tags": {
    slug: "compare-version-tags",
    intuition: {
      uz: "Versiyalarni `.` bo'yicha ajratib, har bir qismini butun songa (`int`) aylantiramiz — shunda `\"02\"` avtomatik `2` bo'ladi va `10 > 2` to'g'ri ishlaydi. Yetishmagan qismlarni `0` deb olamiz.",
      ru: "Разбиваем версии по точке и приводим сегменты к `int` — ведущие нули исчезают и `10 > 2` работает корректно. Отсутствующие хвосты считаются `0`.",
      en: "Split on `'.'` and parse segments as integers so leading zeros vanish and `10 > 2`. Default missing trailing segments to `0`.",
    },
    bruteForce: {
      title: { uz: "Qisqa ro'yxatni `0` lar bilan to'ldirish", ru: "Дополнение короткого списка нулями", en: "Zero-Pad Both Lists" },
      summary: { uz: "Ikkala ro'yxatni teng uzunlikka `0` bilan to'ldirib, Python'ning ro'yxat solishtirishidan foydalanamiz.", ru: "Дополняем более короткий список нулями и сравниваем списки напрямую.", en: "Pad the shorter segment list with trailing zeros and compare list order." },
      timeComplexity: "O(n + m)",
      spaceComplexity: "O(n + m)",
      complexityNote: { uz: "Sodda, ammo qo'shimcha nol elementlar qo'shiladi.", ru: "Просто, но выделяет место под добавленные нули.", en: "Clean and linear." },
      code: `def compare_versions(v1, v2):
    a = [int(x) for x in v1.split(".")]
    b = [int(x) for x in v2.split(".")]
    m = max(len(a), len(b))
    a.extend([0] * (m - len(a)))
    b.extend([0] * (m - len(b)))
    if a < b:
        return -1
    if a > b:
        return 1
    return 0`,
    },
    optimal: {
      title: { uz: "To'ldirishsiz indeks bo'ylab solishtirish", ru: "Сравнение по индексам без дополнения", en: "Direct Segment Comparison" },
      summary: { uz: "Har bir `i` da `0` ga default qilib birinchi farqda darhol `-1` yoki `1` qaytaramiz.", ru: "Подставляем `0` на лету и выходим при первом различии.", en: "Default out-of-bounds segments to `0` and return immediately on first mismatch." },
      timeComplexity: "O(n + m)",
      spaceComplexity: "O(n + m)",
      complexityNote: { uz: "Barcha versiyalarni bir marta o'qiydi.", ru: "Один проход по сегментам обеих версий.", en: "Linear time with early exit." },
      code: `def compare_versions(v1, v2):
    a = [int(x) for x in v1.split(".")]
    b = [int(x) for x in v2.split(".")]
    for i in range(max(len(a), len(b))):
        x = a[i] if i < len(a) else 0
        y = b[i] if i < len(b) else 0
        if x < y:
            return -1
        if x > y:
            return 1
    return 0`,
    },
    edgeCases: [
      { uz: "Oldingi nollar (`\"1.02\"` == `\"1.2\"`) va uzunlik farqi (`\"1.0\"` == `\"1.0.0.0\"`).", ru: "Ведущие нули (`\"1.02\"` == `\"1.2\"`) и разное число сегментов (`\"1.0\"` == `\"1.0.0.0\"`).", en: "Leading zeros (`\"1.02\" == \"1.2\"`) and trailing zeros (`\"1.0\" == \"1.0.0.0\"`)." },
      { uz: "Ko'p xonali raqamlar (`\"1.10\"` > `\"1.2\"`).", ru: "Многозначные сегменты (`\"1.10\"` > `\"1.2\"`).", en: "Multi-digit segments (`\"1.10\" > \"1.2\"`)." },
    ],
    commonMistakes: [
      { uz: "Segmentlarni satr sifatida solishtirish (`\"10\" < \"2\"`).", ru: "Сравнение строк вместо чисел (`\"10\" < \"2\"`).", en: "Comparing string tokens lexicographically (`\"10\" < \"2\"`)." },
      { uz: "`min(len(a), len(b))` gacha yurib, oxiridagi `.1` qismini tekshirmay qolish.", ru: "Использовать `min` вместо `max` и потерять хвостовой сегмент `.1`.", en: "Iterating to `min(len(a), len(b))` misses trailing non-zero revisions." },
    ],
    relatedSlugs: ["longest-shared-prefix", "format-message-lines"],
  },
  "smallest-window-covering": {
    slug: "smallest-window-covering",
    intuition: {
      uz: "O'ng ko'rsatkich `right` ni barcha kerakli belgilar (chastotasi bilan) yig'ilguncha kengaytiramiz. Oyna yaroqli bo'lganda esa eng qisqa natijani saqlab, chap ko'rsatkich `left` ni iloji boricha qisqartiramiz.",
      ru: "Расширяем `right`, пока окно не покроет все нужные символы с учётом кратности. Как только окно валидно, обновляем минимум и сужаем `left`, пока покрытие сохраняется.",
      en: "Expand `right` until every required character meets its multiplicity in `needed`. Once valid, record the shortest span and shrink `left` as far as possible.",
    },
    bruteForce: {
      title: { uz: "Har bir qism satrda chastotalarni tekshirish", ru: "Проверка частот всех подстрок", en: "Check Every Substring Frequency" },
      summary: { uz: "Har bir `i` dan boshlab barcha `needed` belgilari yig'ilgan birinchi `j` ni topamiz.", ru: "От каждого старта `i` ищем первый `j`, где покрыты все частоты `needed`.", en: "From every start `i`, expand `j` until all required counts are satisfied." },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(k)",
      complexityNote: { uz: "Katta `n = 10^4` satrlarda juda sekin.", ru: "Слишком медленно при `n = 10^4`.", en: "Quadratic time degrades badly on long strings." },
      code: `from collections import Counter

def min_covering_substring(text, needed):
    if not text or not needed:
        return ""
    need = Counter(needed)
    best = ""
    n = len(text)
    for i in range(n):
        have = {}
        formed = 0
        for j in range(i, n):
            ch = text[j]
            have[ch] = have.get(ch, 0) + 1
            if ch in need and have[ch] == need[ch]:
                formed += 1
            if formed == len(need):
                cand = text[i:j + 1]
                if not best or len(cand) < len(best):
                    best = cand
                break
    return best`,
    },
    optimal: {
      title: { uz: "Sirpanuvchi oyna + `formed` hisoblagichi", ru: "Скользящее окно + счётчик `formed`", en: "Sliding Window with `formed` Counter" },
      summary: { uz: "`right` va `left` ko'rsatkichlarning har biri satr bo'ylab ko'pi bilan `n` marta yuradi.", ru: "Оба указателя `left` и `right` проходят строку не более одного раза.", en: "Both `right` and `left` move forward monotonically, guaranteeing linear time." },
      timeComplexity: "O(n + m)",
      spaceComplexity: "O(k)",
      complexityNote: { uz: "`formed` yordamida oynaning yaroqliligi `O(1)` vaqtda tekshiriladi.", ru: "Счётчик `formed` проверяет покрытие за `O(1)`.", en: "Tracking `formed` checks window validity in `O(1)` per step." },
      code: `from collections import Counter

def min_covering_substring(text, needed):
    if not text or not needed:
        return ""
    need = Counter(needed)
    have = {}
    formed = 0
    required = len(need)
    left = 0
    best_len = len(text) + 1
    best_l = 0
    for right, ch in enumerate(text):
        have[ch] = have.get(ch, 0) + 1
        if ch in need and have[ch] == need[ch]:
            formed += 1
        while formed == required:
            if right - left + 1 < best_len:
                best_len = right - left + 1
                best_l = left
            lch = text[left]
            have[lch] -= 1
            if lch in need and have[lch] < need[lch]:
                formed -= 1
            left += 1
    return "" if best_len > len(text) else text[best_l:best_l + best_len]`,
    },
    edgeCases: [
      { uz: "Bo'sh `text` yoki bo'sh `needed` uchun `\"\"` qaytaring.", ru: "Пустой `text` или `needed` дают `\"\"`.", en: "Return `\"\"` if either `text` or `needed` is empty." },
      { uz: "Takrorlangan talablar (`\"a\"`, `\"aa\"` -> `\"\"` va `\"aaflslflsldkalskaaa\"`, `\"aaa\"` -> `\"aaa\"`).", ru: "Кратность символов (`\"a\"`, `\"aa\"` -> `\"\"`).", en: "Duplicate requirements in `needed` must all be met simultaneously." },
    ],
    commonMistakes: [
      { uz: "`have[ch] >= need[ch]` deb yozib `formed` ni bir belgi uchun bir necha marta oshirish.", ru: "Увеличивать `formed` при `>=` вместо точного равенства `==`.", en: "Incrementing `formed` on `>=` instead of `==` double-counts surplus characters." },
      { uz: "`needed` dagi dublikatlarni `set(needed)` bilan yo'qotib yuborish.", ru: "Превращать `needed` в `set` и терять дубликаты.", en: "Converting `needed` to a `set` drops required multiplicities." },
    ],
    relatedSlugs: ["longest-unique-substring", "count-palindromic-slices"],
  },
};
