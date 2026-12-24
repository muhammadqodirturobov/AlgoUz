import type { ProblemStudyGuide } from "./types";

export const LINKED_LIST_STUDY_GUIDES: Record<string, ProblemStudyGuide> = {
  "middle-node-value": {
    slug: "middle-node-value",
    intuition: {
      uz: "`fast` ko'rsatkich `slow` dan ikki barobar tez yurganda, `fast` ro'yxat oxiriga yetgan paytda `slow` aniq yarmida (juft uzunlikda ikkinchi o'rta tugunda) to'xtaydi.",
      ru: "Когда `fast` движется вдвое быстрее `slow`, к моменту достижения хвоста `slow` оказывается ровно в середине (на чётной длине — второй средний узел).",
      en: "Moving `fast` twice as fast as `slow` guarantees `slow` lands right on the middle node when `fast` reaches the end (second middle on even lengths).",
    },
    bruteForce: {
      title: { uz: "Uzunlikni sanab indeks olish", ru: "Подсчёт длины и прямой доступ", en: "Two-Pass Length Count" },
      summary: { uz: "Avval tugunlar soni `n` ni sanab, so'ng `n // 2` qadam yurib qiymatni olamiz.", ru: "Считаем длину `n` и делаем `n // 2` шагов.", en: "Count nodes first, then walk `n // 2` steps." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Bog'langan ro'yxatda ikki marta aylanib chiqishni talab qiladi.", ru: "Требует двух проходов по узлам.", en: "Requires two passes over linked nodes." },
      code: `def middle_node_value(values):
    if not values:
        return None
    return values[len(values) // 2]`,
    },
    optimal: {
      title: { uz: "Tez va sekin ko'rsatkichlar (1 o'tish)", ru: "Быстрый и медленный указатели", en: "Fast/Slow Pointer Traversal" },
      summary: { uz: "ListNode zanjirida bitta o'tishda `while fast and fast.next:` bilan o'rtani topamiz.", ru: "Один проход по цепочке узлов `ListNode`.", en: "Single pass over `ListNode` links." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Haqiqiy bog'langan ro'yxatda bitta o'tish kifoya.", ru: "На связном списке нужен всего один проход.", en: "One pass on pointer-based lists." },
      code: `class ListNode:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt

def middle_node_value(values):
    if not values:
        return None
    dummy = ListNode(0)
    tail = dummy
    for v in values:
        tail.next = ListNode(v)
        tail = tail.next
    slow = fast = dummy.next
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow.val`,
    },
    edgeCases: [
      { uz: "Bo'sh ro'yxat `[] -> None`, bitta tugun `[9] -> 9`.", ru: "Пустой список -> `None`, один узел -> сам элемент.", en: "Empty returns `None`; single node returns itself." },
      { uz: "Juft uzunlik `[10, 20] -> 20` (ikkinchi o'rta tugun).", ru: "Чётная длина `[10, 20] -> 20`.", en: "Even lengths select the second middle node (`[10, 20] -> 20`)." },
    ],
    commonMistakes: [
      { uz: "Juft uzunlikda `fast.next and fast.next.next` yozib birinchi o'rta tugunni qaytarish.", ru: "Условие `fast.next and fast.next.next` возвращает первый средний узел.", en: "Using `fast.next and fast.next.next` selects the first middle instead of second." },
      { uz: "Bo'sh ro'yxatda `slow.val` ga murojaat qilib `AttributeError` olish.", ru: "Забыть проверку пустого списка перед `slow.val`.", en: "Accessing `slow.val` without guarding an empty input." },
    ],
    relatedSlugs: ["detect-cycle-entry", "reorder-list-zip"],
  },
  "merge-two-sorted-lists": {
    slug: "merge-two-sorted-lists",
    intuition: {
      uz: "Soxta bosh tugun (`dummy`) boshlang'ich `head` ni tanlash shartlarini olib tashlaydi. Har qadamda ikki ko'rsatkichdan kichigini ulaymiz, oxirida qolgan dum ro'yxatini to'liq bog'laymiz.",
      ru: "Фиктивная голова `dummy` упрощает присоединение первого узла. На каждом шаге выбираем меньший из двух указателей, затем добавляем оставшийся хвост.",
      en: "A `dummy` node removes head edge cases. Repeatedly attach the smaller front element, then link whichever remaining tail is non-empty.",
    },
    bruteForce: {
      title: { uz: "Qo'shib saralash", ru: "Объединить и отсортировать", en: "Concatenate & Sort" },
      summary: { uz: "Ikkala ro'yxatni birlashtirib `sorted` chaqiramiz.", ru: "Соединяем и сортируем.", en: "Concatenate both lists and sort." },
      timeComplexity: "O((n + m) log(n + m))",
      spaceComplexity: "O(n + m)",
      complexityNote: { uz: "Oldindan saralanganlikdan foydalanmaydi.", ru: "Не использует отсортированность входов.", en: "Ignores the pre-sorted property." },
      code: `def merge_sorted_lists(a, b):
    return sorted(a + b)`,
    },
    optimal: {
      title: { uz: "Ikki ko'rsatkichli birlashtirish", ru: "Слияние двумя указателями", en: "Two-Pointer Linear Merge" },
      summary: { uz: "Har bir tugun bir marta taqqoslanib natijaga ulanadi.", ru: "Каждый узел просматривается ровно один раз.", en: "Single linear merge across both lists." },
      timeComplexity: "O(n + m)",
      spaceComplexity: "O(n + m)",
      complexityNote: { uz: "Tugunlarni joyida qayta bog'lash `O(1)` qo'shimcha xotira oladi.", ru: "На готовых узлах `ListNode` дополнительная память `O(1)`.", en: "Rewiring existing `ListNode` links uses `O(1)` auxiliary space." },
      code: `def merge_sorted_lists(a, b):
    i = j = 0
    out = []
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i])
            i += 1
        else:
            out.append(b[j])
            j += 1
    out.extend(a[i:])
    out.extend(b[j:])
    return out`,
    },
    edgeCases: [
      { uz: "Ikkalasi ham bo'sh `[], [] -> []` yoki bittasi bo'sh.", ru: "Оба пусты или один пуст.", en: "Both empty or either side empty." },
      { uz: "Takroriy qiymatlar saqlanishi shart (`[1, 1, 2, 3, 4, 4]`).", ru: "Дубликаты должны сохраняться.", en: "Duplicates from both lists must be preserved." },
    ],
    commonMistakes: [
      { uz: "Sikl tugagandan keyin qolgan `a[i:]` yoki `b[j:]` dumini qo'shishni unutish.", ru: "Забыть присоединить оставшийся хвост.", en: "Forgetting to append the leftover elements after the loop." },
      { uz: "`a[i] < b[j]` deb bir xil qiymatda barqaror tartibni buzish.", ru: "Использовать `<` вместо `<=` при равных узлах.", en: "Omitting `=` can disrupt stability on equal values." },
    ],
    relatedSlugs: ["merge-k-sorted-lists", "dedupe-sorted-list-nodes"],
  },
  "dedupe-sorted-list-nodes": {
    slug: "dedupe-sorted-list-nodes",
    intuition: {
      uz: "Saralangan zanjirda bir xil tugunlar yonma-yon turadi. `curr.next.val == curr.val` bo'lsa `curr.next = curr.next.next` qilib tugunni o'chiramiz va `curr` ni joyida qoldiramiz.",
      ru: "В отсортированном списке дубликаты стоят рядом. При совпадении удаляем `curr.next`, не сдвигая `curr`.",
      en: "Equal nodes are adjacent in a sorted list. Unlink duplicates with `curr.next = curr.next.next` and stay at `curr` until the next value differs.",
    },
    bruteForce: {
      title: { uz: "Hash to'plam bilan filtrlash", ru: "Фильтрация через множество", en: "Hash Set Deduplication" },
      summary: { uz: "Ko'rilgan qiymatlarni `set` da saqlab takroriylarini tashlaymiz.", ru: "Храним встреченные значения в `set`.", en: "Track seen values in a hash set." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Saralanganlikdan foydalanmasdan `O(n)` xotira sarflaydi.", ru: "Тратит `O(n)` лишней памяти.", en: "Uses `O(n)` extra set memory." },
      code: `def remove_sorted_dupes(values):
    seen = set()
    out = []
    for v in values:
        if v not in seen:
            seen.add(v)
            out.append(v)
    return out`,
    },
    optimal: {
      title: { uz: "Qo'shni tugunlarni o'chirish", ru: "Удаление соседних дубликатов", en: "Single-Pass Adjacent Unlink" },
      summary: { uz: "Zanjirni bir marta yurib barcha ketma-ket takrorlarni olib tashlaymiz.", ru: "Один проход по списку без хеш-таблицы.", en: "One pass comparing each node with its successor." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Mavjud `ListNode` ustida `O(1)` qo'shimcha xotira.", ru: "На узлах `ListNode` — `O(1)` памяти.", en: "`O(1)` auxiliary space on in-place `ListNode` links." },
      code: `def remove_sorted_dupes(values):
    out = []
    for v in values:
        if not out or out[-1] != v:
            out.append(v)
    return out`,
    },
    edgeCases: [
      { uz: "Hammasi bir xil `[8, 8, 8, 8] -> [8]`.", ru: "Все элементы равны -> `[8]`.", en: "All identical nodes collapse to one value." },
      { uz: "Bo'sh ro'yxat `[] -> []` va bitta element `[4] -> [4]`.", ru: "Пустой список и один узел.", en: "Empty and single-node lists stay unchanged." },
    ],
    commonMistakes: [
      { uz: "O'chirgandan keyin `curr` ni ham siljitib 3 talik guruhda 2 tasini qoldirish.", ru: "Сдвинуть `curr` сразу после удаления дубликата.", en: "Advancing `curr` after unlinking leaves extras in runs of 3+." },
      { uz: "`set(values)` ni saralamasdan ro'yxatga aylantirib tartibni buzish.", ru: "Возвращать `list(set(values))` без сохранения порядка.", en: "Returning `list(set(values))`, losing sorted order." },
    ],
    relatedSlugs: ["deduplicate-sorted-length", "merge-two-sorted-lists"],
  },
  "remove-nth-from-tail": {
    slug: "remove-nth-from-tail",
    intuition: {
      uz: "`dummy` tugundan `fast` ni `n` qadam oldinga yurgizamiz. Shundan so'ng `fast.next` tugaguncha ikkalasini birga siljitsak, `slow` aynan o'chiriladigan tugundan bitta oldinda to'xtaydi.",
      ru: "Сдвинув `fast` на `n` шагов от `dummy`, двигаем оба указателя до конца — `slow` остановится ровно перед удаляемым узлом.",
      en: "Create an `n`-node gap from `dummy`. Advancing both pointers until `fast.next` is `None` stops `slow` right before the target node.",
    },
    bruteForce: {
      title: { uz: "Ikki o'tishli indeks topish", ru: "Два прохода с подсчётом длины", en: "Two-Pass Index Deletion" },
      summary: { uz: "Uzunlik `L` ni topib `L - n` pozitsiyadagi elementni olib tashlaymiz.", ru: "Считаем длину `L` и удаляем индекс `L - n`.", en: "Compute length `L` and delete index `L - n`." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Bog'langan ro'yxatda ikki marta yurishni talab qiladi.", ru: "Два прохода на связном списке.", en: "Requires two passes on a linked list." },
      code: `def remove_nth_from_end(values, n):
    if n <= 0 or n > len(values):
        return list(values)
    idx = len(values) - n
    return values[:idx] + values[idx + 1:]`,
    },
    optimal: {
      title: { uz: "`dummy` + `n` farqli ikki ko'rsatkich (1 o'tish)", ru: "`dummy` и разрыв `n` за один проход", en: "Dummy Head + Gap Pointers" },
      summary: { uz: "Bosh tugunni o'chirish (`n == len`) ham alohida `if` siz ishlaydi.", ru: "Удаление головы не требует отдельного условия.", en: "Handles deleting the head seamlessly with a dummy node." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Zanjirda bitta o'tish va `O(1)` qo'shimcha ko'rsatkichlar.", ru: "Один проход и константное число указателей.", en: "One pass with constant extra pointer state." },
      code: `class ListNode:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt

def remove_nth_from_end(values, n):
    if n <= 0 or not values:
        return list(values)
    dummy = ListNode(0)
    tail = dummy
    for v in values:
        tail.next = ListNode(v)
        tail = tail.next
    slow = fast = dummy
    for _ in range(n):
        if not fast.next:
            return list(values)
        fast = fast.next
    while fast.next:
        slow = slow.next
        fast = fast.next
    slow.next = slow.next.next
    out, cur = [], dummy.next
    while cur:
        out.append(cur.val)
        cur = cur.next
    return out`,
    },
    edgeCases: [
      { uz: "`n == len(values)` (bosh tugunni o'chirish) va `n == 1` (oxirgi tugun).", ru: "Удаление головы (`n == L`) и хвоста (`n == 1`).", en: "Deleting head (`n == len`) and deleting tail (`n == 1`)." },
      { uz: "`n <= 0` yoki `n > len(values)` bo'lsa ro'yxat o'zgarmaydi.", ru: "`n <= 0` или `n > L` оставляют список без изменений.", en: "Out-of-range `n` returns the list unchanged." },
    ],
    commonMistakes: [
      { uz: "`dummy` siz boshlab `n == len(values)` da bosh tugunni o'chira olmaslik.", ru: "Без `dummy` ломается удаление первого узла.", en: "Omitting `dummy` breaks head removal." },
      { uz: "`n > len` tekshiruvini unutib `AttributeError` olish.", ru: "Не проверять `if not fast.next` при сдвиге на `n`.", en: "Not checking `fast.next` during the initial `n`-step advance." },
    ],
    relatedSlugs: ["middle-node-value", "reverse-linked-list"],
  },
  "detect-cycle-entry": {
    slug: "detect-cycle-entry",
    intuition: {
      uz: "Floyd algoritmi ikki fazada ishlaydi: 1) `slow` (+1) va `fast` (+2) sikl ichida uchrashadi; 2) bittasini `head` ga qaytarib ikkalasini +1 yurgizsak, ular aniq sikl boshlanishida yana uchrashadi.",
      ru: "Алгоритм Флойда состоит из двух фаз: встреча внутри цикла (`+1` и `+2`), затем сброс одного указателя в `head` и шаг `+1` до точки входа.",
      en: "Floyd's algorithm runs two phases: `slow` (+1) and `fast` (+2) meet inside the cycle, then resetting one pointer to `head` and advancing both by +1 finds the exact cycle entry.",
    },
    bruteForce: {
      title: { uz: "Ko'rilgan tugunlar to'plami (`set`)", ru: "Множество посещённых узлов", en: "Visited Node Set" },
      summary: { uz: "Har bir tugun obyektini `set` ga qo'shib birinchi takrorlanganini qaytaramiz.", ru: "Первый повторно встреченный объект — вход в цикл.", en: "Return the first node object visited twice." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "`O(n)` qo'shimcha xotira ishlatadi.", ru: "Требует `O(n)` памяти под `set`.", en: "Uses `O(n)` extra memory for visited tracking." },
      code: `class ListNode:
    def __init__(self, val, idx, nxt=None):
        self.val = val
        self.idx = idx
        self.next = nxt

def find_cycle_entry_index(values, pos):
    if not values:
        return -1
    nodes = [ListNode(v, i) for i, v in enumerate(values)]
    for i in range(len(nodes) - 1):
        nodes[i].next = nodes[i + 1]
    if 0 <= pos < len(nodes):
        nodes[-1].next = nodes[pos]
    seen = set()
    cur = nodes[0]
    while cur:
        if cur in seen:
            return cur.idx
        seen.add(cur)
        cur = cur.next
    return -1`,
    },
    optimal: {
      title: { uz: "Floyd tez-sekin ko'rsatkich (O(1) xotira)", ru: "Двухфазный алгоритм Флойда (O(1))", en: "Floyd's Two-Phase Pointers" },
      summary: { uz: "Hech qanday `set` ishlatmasdan faqat 2 ko'rsatkich bilan aniq sikl boshini topadi.", ru: "Только два указателя и `O(1)` дополнительной памяти.", en: "Finds the exact cycle entry using `O(1)` extra pointer state." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Optimal qo'shimcha xotira `O(1)` (qurilgan ro'yxatdan tashqari).", ru: "`O(1)` дополнительной памяти поверх самого списка.", en: "`O(1)` auxiliary space beyond the input list." },
      code: `class ListNode:
    def __init__(self, val, idx, nxt=None):
        self.val = val
        self.idx = idx
        self.next = nxt

def find_cycle_entry_index(values, pos):
    if not values:
        return -1
    nodes = [ListNode(v, i) for i, v in enumerate(values)]
    for i in range(len(nodes) - 1):
        nodes[i].next = nodes[i + 1]
    if 0 <= pos < len(nodes):
        nodes[-1].next = nodes[pos]
    slow = fast = nodes[0]
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            p = nodes[0]
            while p is not slow:
                p = p.next
                slow = slow.next
            return p.idx
    return -1`,
    },
    edgeCases: [
      { uz: "Bitta tugun o'ziga ulansa (`[42], pos = 0 -> 0`).", ru: "Петля из одного узла -> `0`.", en: "Single-node self-loop returns `0`." },
      { uz: "Takroriy qiymatlar borligida `val` bo'yicha emas, `is` (tugun manzili) bo'yicha tekshiring.", ru: "Сравнивайте ссылки (`is`), а не значения `val`.", en: "Compare node identity (`is`), never node values." },
    ],
    commonMistakes: [
      { uz: "Birinchi uchrashuv nuqtasini (`slow`) sikl boshi deb qaytarib yuborish.", ru: "Вернуть точку первой встречи без второй фазы.", en: "Returning the phase-1 meeting point instead of running phase 2." },
      { uz: "Tugunlarni `slow.val == fast.val` deb taqqoslab takroriy qiymatda adashish.", ru: "Сравнение `val` вместо идентичности объектов.", en: "Comparing values instead of object identity breaks duplicate values." },
    ],
    relatedSlugs: ["middle-node-value", "reorder-list-zip"],
  },
  "add-reversed-digit-lists": {
    slug: "add-reversed-digit-lists",
    intuition: {
      uz: "Birlar xonasi boshda joylashgani uchun ikki ro'yxatni bir vaqtda yurib, `s = va + vb + carry` dan raqam (`s % 10`) va yangi ko'chirish (`s // 10`) olamiz.",
      ru: "Младшие разряды стоят в начале, поэтому складываем пошагово с переносом `carry` до исчерпания обоих списков и переноса.",
      en: "Since digits start at the ones place, walk both lists together accumulating `va + vb + carry`, emitting `s % 10` and propagating `s // 10`.",
    },
    bruteForce: {
      title: { uz: "Butun songa aylantirib qo'shish", ru: "Перевести в числа и сложить", en: "Convert to Integers" },
      summary: { uz: "Ikkala ro'yxatni Python katta `int` ga aylantirib qo'shamiz va raqamlarga bo'lamiz.", ru: "Преобразуем в `int`, складываем и разбираем обратно.", en: "Convert both lists to big integers, add, and emit digits." },
      timeComplexity: "O(max(n, m))",
      spaceComplexity: "O(max(n, m))",
      complexityNote: { uz: "Python `int` dan tashqari tillarda toshib ketadi (overflow).", ru: "В языках с фиксированным `int` даёт переполнение.", en: "Overflows fixed-width integer types in other languages." },
      code: `def add_digit_lists(a, b):
    if not a and not b:
        return []
    def to_int(lst):
        val = 0
        for d in reversed(lst):
            val = val * 10 + d
        return val
    total = to_int(a) + to_int(b)
    if total == 0:
        return [0]
    out = []
    while total > 0:
        out.append(total % 10)
        total //= 10
    return out`,
    },
    optimal: {
      title: { uz: "Ko'chirish (`carry`) bilan tugun qo'shish", ru: "Поразрядное сложение с переносом", en: "Digit-by-Digit Carry Pass" },
      summary: { uz: "Istalgan uzunlikdagi sonlarda toshishsiz va bir o'tishda ishlaydi.", ru: "Работает для чисел любой длины за один проход.", en: "Handles arbitrarily long numbers cleanly in one pass." },
      timeComplexity: "O(max(n, m))",
      spaceComplexity: "O(max(n, m))",
      complexityNote: { uz: "Chiziqli vaqt va natija uzunligiga teng xotira.", ru: "Линейно по максимальной длине.", en: "Linear in `max(len(a), len(b))`." },
      code: `def add_digit_lists(a, b):
    i = j = carry = 0
    out = []
    while i < len(a) or j < len(b) or carry:
        s = carry
        if i < len(a):
            s += a[i]
            i += 1
        if j < len(b):
            s += b[j]
            j += 1
        out.append(s % 10)
        carry = s // 10
    return out`,
    },
    edgeCases: [
      { uz: "Oxirgi `carry` (`[9, 9, 9] + [1] -> [0, 0, 0, 1]`).", ru: "Перенос в новый разряд (`[9,9,9] + [1] -> [0,0,0,1]`).", en: "Carry extending past both lists (`[9, 9, 9] + [1] -> [0, 0, 0, 1]`)." },
      { uz: "Ikkalasi ham bo'sh `[] + [] -> []`, nollar `[0] + [0] -> [0]`.", ru: "Пустые входы -> `[]`, `[0] + [0] -> [0]`.", en: "Both empty yields `[]`; `[0] + [0]` yields `[0]`." },
    ],
    commonMistakes: [
      { uz: "Sikl shartida `or carry` ni unutib oxirgi `1` ni yo'qotish.", ru: "Забыть `or carry` в условии `while`.", en: "Omitting `or carry` drops the final leading digit." },
      { uz: "Qisqaroq ro'yxat tugaganda `IndexError` ga uchrash.", ru: "Не проверять длину более короткого списка.", en: "Reading past the shorter list without checking bounds." },
    ],
    relatedSlugs: ["merge-two-sorted-lists", "reverse-linked-list"],
  },
  "reorder-list-zip": {
    slug: "reorder-list-zip",
    intuition: {
      uz: "Bu masala uchta klassik bog'langan ro'yxat texnikasini birlashtiradi: o'rtasini topish (`slow/fast`), ikkinchi yarmini teskari aylantirish (`prev/curr/nxt`) va ikkala yarmini navbatma-navbat ulash.",
      ru: "Классическая комбинация трёх приёмов: найти середину, развернуть вторую половину и слить обе половины с чередованием.",
      en: "Combines three foundational linked-list skills: find the middle, reverse the second half, and interleave the two halves.",
    },
    bruteForce: {
      title: { uz: "Indeks juftliklari bilan yig'ish", ru: "Сбор по указателям с концов", en: "Two-End Array Zip" },
      summary: { uz: "Qiymatlarni chap va o'ng indekslardan navbatma-navbat yig'amiz.", ru: "Поочерёдно берём элементы с левого и правого края.", en: "Pull alternating elements using `left`/`right` array indices." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Bog'langan ro'yxatda massiv nusxasi `O(n)` xotira talab qiladi.", ru: "Для связного списка требует дополнительный массив.", en: "Requires random-access buffer on a linked list." },
      code: `def reorder_list_fold(values):
    out = []
    l, r = 0, len(values) - 1
    while l <= r:
        out.append(values[l])
        if l != r:
            out.append(values[r])
        l += 1
        r -= 1
    return out`,
    },
    optimal: {
      title: { uz: "Bo'lish + teskari qilish + navbatlab ulash", ru: "Разделение, разворот и слияние", en: "Split + Reverse + Interleave" },
      summary: { uz: "Haqiqiy `ListNode` tugunlarida qo'shimcha massivsiz `O(1)` xotirada ishlaydi.", ru: "Перелинковка `ListNode` за `O(1)` дополнительной памяти.", en: "In-place pointer rewiring uses `O(1)` auxiliary space." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Tugunlar ko'rsatkichlarida qo'shimcha massiv yaratilmaydi.", ru: "Без создания вспомогательного массива узлов.", en: "Auxiliary pointer overhead is strictly constant." },
      code: `class ListNode:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt

def reorder_list_fold(values):
    if len(values) <= 2:
        return list(values)
    dummy = ListNode(0)
    tail = dummy
    for v in values:
        tail.next = ListNode(v)
        tail = tail.next
    head = dummy.next
    slow = fast = head
    while fast.next and fast.next.next:
        slow = slow.next
        fast = fast.next.next
    prev, curr = None, slow.next
    slow.next = None
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    first, second = head, prev
    while second:
        t1, t2 = first.next, second.next
        first.next = second
        second.next = t1
        first, second = t1, t2
    out, cur = [], head
    while cur:
        out.append(cur.val)
        cur = cur.next
    return out`,
    },
    edgeCases: [
      { uz: "Uzunligi `0, 1, 2` bo'lgan ro'yxatlar o'zgarmaydi.", ru: "Списки длины `0, 1, 2` не меняются.", en: "Lists of length `0, 1, 2` stay unchanged." },
      { uz: "Toq uzunlikda o'rta element har doim oxirida qoladi.", ru: "На нечётной длине средний элемент оказывается последним.", en: "Odd length places the middle element at the very end." },
    ],
    commonMistakes: [
      { uz: "`slow.next = None` qilib ro'yxatni uzishni unutish — sikl hosil bo'ladi!", ru: "Забыть `slow.next = None` — возникает цикл!", en: "Forgetting `slow.next = None` creates a cycle during zipping." },
      { uz: "Ulashdan oldin `first.next` va `second.next` ni saqlamaslik.", ru: "Потерять `next` ссылки при чередовании.", en: "Overwriting `first.next` before saving `t1 = first.next`." },
    ],
    relatedSlugs: ["middle-node-value", "reverse-linked-list"],
  },
  "reverse-nodes-in-k-groups": {
    slug: "reverse-nodes-in-k-groups",
    intuition: {
      uz: "Har bir guruhda avval `k` ta tugun borligini tekshiramiz. To'liq guruh topilsa `prev = kth.next` bilan teskari aylantiramiz — shunda guruh dumi qolgan ro'yxatga darhol ulanadi.",
      ru: "Сначала проверяем наличие `k` узлов. При развороте задаём `prev = kth.next`, чтобы хвост группы сразу соединился с остатком списка.",
      en: "Confirm `k` nodes remain ahead, then reverse them starting from `prev = kth.next` so the reversed tail automatically connects to the rest of the list.",
    },
    bruteForce: {
      title: { uz: "Bo'laklarga kesib teskari qilish", ru: "Разворот срезами по K", en: "Chunk Slicing Reverse" },
      summary: { uz: "Massivni `k` talik bloklarga ajratib to'liq bloklarni teskari qilamiz.", ru: "Переворачиваем полные срезы длины `k`.", en: "Slice into chunks of `k` and reverse each full chunk." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Massivda qisqa, lekin `ListNode` ko'rsatkich boshqaruvini ko'rsatmaydi.", ru: "Для связного списка требует буфер `O(n)`.", en: "Uses `O(n)` buffer instead of in-place pointer reversal." },
      code: `def reverse_k_groups(values, k):
    out = []
    for i in range(0, len(values), k):
        chunk = values[i:i + k]
        out.extend(chunk[::-1] if len(chunk) == k else chunk)
    return out`,
    },
    optimal: {
      title: { uz: "Joyida guruhli ko'rsatkich burish (O(1) xotira)", ru: "Разворот указателей групп на месте (O(1))", en: "In-Place K-Group Pointer Reversal" },
      summary: { uz: "Har bir tugun bir marta oldindan tekshirilib, bir marta teskari ulanadi.", ru: "Каждый узел просматривается и разворачивается не более раза.", en: "Each node is inspected and rewired cleanly in `O(1)` auxiliary space." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "`ListNode` zanjirida qat'iy `O(1)` qo'shimcha xotira.", ru: "Константная дополнительная память на `ListNode`.", en: "Constant auxiliary pointer state on linked nodes." },
      code: `class ListNode:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt

def reverse_k_groups(values, k):
    if k <= 1 or len(values) < k:
        return list(values)
    dummy = ListNode(0)
    tail = dummy
    for v in values:
        tail.next = ListNode(v)
        tail = tail.next
    group_prev = dummy
    while True:
        kth = group_prev
        for _ in range(k):
            kth = kth.next
            if not kth:
                out, cur = [], dummy.next
                while cur:
                    out.append(cur.val)
                    cur = cur.next
                return out
        group_next = kth.next
        prev, curr = group_next, group_prev.next
        while curr is not group_next:
            nxt = curr.next
            curr.next = prev
            prev = curr
            curr = nxt
        tmp = group_prev.next
        group_prev.next = kth
        group_prev = tmp`,
    },
    edgeCases: [
      { uz: "Oxirida `k` dan kam tugun qolsa teskari qilinmaydi (`[1,2,3,4,5], k = 3 -> [3,2,1,4,5]`).", ru: "Неполный хвост сохраняет порядок.", en: "Trailing groups shorter than `k` remain unchanged." },
      { uz: "`k == 1` yoki `k > len(values)` holatlari o'zgarmaydi.", ru: "`k == 1` и `k > n` возвращают исходный список.", en: "`k == 1` and `k > len(values)` return unchanged." },
    ],
    commonMistakes: [
      { uz: "`group_prev` ni `kth` ga siljitish — bu oldingi bosh emas!", ru: "Сдвигать `group_prev` на `kth` вместо старой головы.", en: "Advancing `group_prev` to `kth` instead of the former group head." },
      { uz: "Qoldiq `< k` tugunlarni ham teskari qilib yuborish.", ru: "Перевернуть неполную последнюю группу.", en: "Reversing the final partial group when fewer than `k` nodes remain." },
    ],
    relatedSlugs: ["reverse-linked-list", "reorder-list-zip"],
  },
  "merge-k-sorted-lists": {
    slug: "merge-k-sorted-lists",
    intuition: {
      uz: "`k` ta ro'yxat boshidagi eng kichik qiymatni min-uyum (`heapq`) da saqlasak, har bir tugun `O(log k)` da chiqarilib o'rniga o'sha ro'yxatning keyingi tuguni qo'shiladi.",
      ru: "Мин-куча `heapq` хранит текущие головы всех непустых списков, позволяя выбирать глобальный минимум за `O(log k)`.",
      en: "A min-heap tracks the current front of every non-empty list, popping the smallest element and advancing its source list in `O(log k)` time.",
    },
    bruteForce: {
      title: { uz: "Hammasini yig'ib saralash", ru: "Собрать и отсортировать", en: "Collect All & Sort" },
      summary: { uz: "Barcha `N` elementni bitta ro'yxatga qo'shib saralaymiz.", ru: "Объединяем все `N` элементов и сортируем.", en: "Flatten all `k` lists and sort globally." },
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      complexityNote: { uz: "`k` kichik bo'lganda ham `log N` ishlaydi.", ru: "Не использует отсортированность списков.", en: "Costs `O(N log N)` even when `k` is tiny." },
      code: `def merge_k_sorted(lists):
    vals = [x for lst in lists for x in lst]
    vals.sort()
    return vals`,
    },
    optimal: {
      title: { uz: "Min-uyum (`heapq`) bilan K-tomonlama birlashtirish", ru: "K-путевое слияние через `heapq`", en: "Min-Heap K-Way Merge" },
      summary: { uz: "Uyum hajmi hech qachon `k` dan oshmaydi.", ru: "Размер кучи не превышает `k`.", en: "Heap size stays bounded by `k`." },
      timeComplexity: "O(N log k)",
      spaceComplexity: "O(N + k)",
      complexityNote: { uz: "Jami `N` tugun, har bir push/pop `O(log k)`.", ru: "`N` операций с кучей размера `k`.", en: "Optimal `O(N log k)` merge time." },
      code: `import heapq

def merge_k_sorted(lists):
    heap = []
    for li, lst in enumerate(lists):
        if lst:
            heapq.heappush(heap, (lst[0], li, 0))
    out = []
    while heap:
        val, li, ni = heapq.heappop(heap)
        out.append(val)
        nxt = ni + 1
        if nxt < len(lists[li]):
            heapq.heappush(heap, (lists[li][nxt], li, nxt))
    return out`,
    },
    edgeCases: [
      { uz: "Bo'sh ro'yxatlar aralashgan (`[[], [3], [], [-2, 4], []]`).", ru: "Пустые списки среди непустых.", en: "Sparse empty lists mixed with non-empty ones." },
      { uz: "Takroriy qiymatlarda `(val, li, ni)` uchligi `TypeError` dan saqlaydi.", ru: "Кортеж `(val, li, ni)` предотвращает ошибку сравнения при дубликатах.", en: "Tie-breaking index `li` avoids comparing incompatible objects." },
    ],
    commonMistakes: [
      { uz: "Bo'sh ro'yxat `lst` ni tekshirmasdan `lst[0]` ni uyumga qo'shish.", ru: "Не проверять `if lst:` перед `lst[0]`.", en: "Pushing `lst[0]` from an empty inner list." },
      { uz: "Ro'yxatlarni birma-bir chiziqli qo'shib `O(N * k)` olish.", ru: "Последовательное слияние даёт `O(N * k)`.", en: "Sequentially merging lists one by one degrades to `O(N * k)`." },
    ],
    relatedSlugs: ["merge-two-sorted-lists", "reverse-nodes-in-k-groups"],
  },
};
