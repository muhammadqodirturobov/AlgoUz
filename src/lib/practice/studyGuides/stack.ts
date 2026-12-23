import type { ProblemStudyGuide } from "./types";

export const STACK_STUDY_GUIDES: Record<string, ProblemStudyGuide> = {
  "remove-adjacent-dupes": {
    slug: "remove-adjacent-dupes",
    intuition: {
      uz: "Bir juftlik o'chirilishi yangi qo'shni juftlik ochishi mumkin (masalan `abbaca -> aaca -> ca`). Stek har bir belgini oxirgi omon qolgan belgi bilan `O(1)` da solishtirib boradi.",
      ru: "Удаление одной пары может соединить новые одинаковые символы. Стек позволяет проверять и удалять совпадения за один проход `O(n)`.",
      en: "Removing one pair can bring earlier matching characters together (`abbaca -> aaca -> ca`). A stack catches cascading cancellations in a single pass.",
    },
    bruteForce: {
      title: { uz: "Takroriy qidirish va kesish", ru: "Повторное сканирование строки", en: "Repeated Pass Deletion" },
      summary: { uz: "Juftlik qolmaguncha satrni boshidan ko'rib qaytadan yig'amiz.", ru: "Заново перебираем строку, пока есть соседние дубликаты.", en: "Rebuild the string repeatedly until no adjacent pair matches." },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Ichma-ich palindromlarda kvadrat vaqt oladi.", ru: "Квадратичное время на вложенных парах.", en: "Quadratic on nested cancellations like `abccba`." },
      code: `def collapse_adjacent_pairs(s):
    arr = list(s)
    changed = True
    while changed:
        changed = False
        nxt = []
        i = 0
        while i < len(arr):
            if i + 1 < len(arr) and arr[i] == arr[i + 1]:
                changed = True
                i += 2
            else:
                nxt.append(arr[i])
                i += 1
        arr = nxt
    return "".join(arr)`,
    },
    optimal: {
      title: { uz: "Bir o'tishli stek", ru: "Стек за один проход", en: "Single-Pass Stack" },
      summary: { uz: "Har bir belgi ko'pi bilan bir marta qo'shiladi va bir marta o'chiriladi.", ru: "Каждый символ кладётся и снимается не более одного раза.", en: "Each character is pushed and popped at most once." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Chiziqli vaqt va xotira.", ru: "Линейное время и память.", en: "Optimal linear time and stack space." },
      code: `def collapse_adjacent_pairs(s):
    stack = []
    for ch in s:
        if stack and stack[-1] == ch:
            stack.pop()
        else:
            stack.append(ch)
    return "".join(stack)`,
    },
    edgeCases: [
      { uz: "Toq uzunlikdagi bir xil harflar: `\"aaa\" -> \"a\"`.", ru: "Нечётная группа: `\"aaa\" -> \"a\"`.", en: "Odd runs leave one character (`\"aaa\" -> \"a\"`)." },
      { uz: "Katta/kichik harf farqlanadi (`\"aAa\" -> \"aAa\"`).", ru: "Регистр учитывается (`\"aAa\" -> \"aAa\"`).", en: "Matching is case-sensitive (`\"aAa\" -> \"aAa\"`)." },
    ],
    commonMistakes: [
      { uz: "Satrni sikl ichida `+=` bilan yig'ib qo'shimcha nusxalash.", ru: "Конкатенация строк вместо списка + `join`.", en: "Checking only the original neighbor instead of the stack top." },
      { uz: "`stack` bo'shligini tekshirmasdan `stack[-1]` ga murojaat qilish.", ru: "Не проверять непустоту стека перед `stack[-1]`.", en: "Accessing `stack[-1]` before checking `stack` is non-empty." },
    ],
    relatedSlugs: ["valid-brackets", "asteroid-row-collisions"],
  },
  "min-stack-queries": {
    slug: "min-stack-queries",
    intuition: {
      uz: "Agar har bir element bilan birga o'sha paytgacha bo'lgan minimum qiymatni juftlik `(val, cur_min)` qilib saqlasak, `pop()` dan keyin ham joriy minimum `stack[-1][1]` da `O(1)` da tayyor turadi.",
      ru: "Храня пары `(val, cur_min)`, после любого `pop()` мы мгновенно знаем новый минимум за `O(1)`.",
      en: "Storing `(val, running_min)` per frame preserves the exact historical minimum after every `pop()` in `O(1)` time.",
    },
    bruteForce: {
      title: { uz: "Har `getMin` da `min(stack)`", ru: "Вызов `min(stack)` каждый раз", en: "Rescan on getMin" },
      summary: { uz: "Oddiy stek saqlab, `getMin` kelganda hammasini aylanamiz.", ru: "Сканируем весь стек при каждом запросе минимума.", en: "Scan the entire stack on every `getMin` call." },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Ko'p `getMin` so'rovlarida kvadratga chiqadi.", ru: "Квадратично при частых `getMin`.", en: "Quadratic when `getMin` is called frequently." },
      code: `def run_min_stack(ops):
    stack = []
    out = []
    for op in ops:
        cmd = op[0]
        if cmd == "push":
            stack.append(op[1])
        elif cmd == "pop" and stack:
            stack.pop()
        elif cmd == "top" and stack:
            out.append(stack[-1])
        elif cmd == "getMin" and stack:
            out.append(min(stack))
    return out`,
    },
    optimal: {
      title: { uz: "Joriy minimum juftlikli stek", ru: "Стек с парами (значение, минимум)", en: "Min-Snapshot Stack" },
      summary: { uz: "`push`, `pop`, `top`, `getMin` — hammasi qat'iy `O(1)`.", ru: "Все четыре операции работают за `O(1)`.", en: "Every single operation completes in `O(1)` time." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "`n` ta amal jami chiziqli vaqt oladi.", ru: "Суммарное время линейно по числу операций.", en: "Linear total time across `n` operations." },
      code: `def run_min_stack(ops):
    stack = []
    out = []
    for op in ops:
        cmd = op[0]
        if cmd == "push":
            x = op[1]
            cur_min = x if not stack else min(x, stack[-1][1])
            stack.append((x, cur_min))
        elif cmd == "pop":
            if stack:
                stack.pop()
        elif cmd == "top":
            if stack:
                out.append(stack[-1][0])
        elif cmd == "getMin":
            if stack:
                out.append(stack[-1][1])
    return out`,
    },
    edgeCases: [
      { uz: "Bo'sh stekda `pop`, `top`, `getMin` hech narsa qilmaydi.", ru: "Операции на пустом стеке игнорируются.", en: "Empty-stack `pop`, `top`, and `getMin` are safely ignored." },
      { uz: "Bir xil minimum ikki marta qo'shilsa, bittasini o'chirish minimumni saqlaydi.", ru: "Удаление одного дубликата минимума сохраняет второй.", en: "Popping one copy of a duplicate minimum preserves the other." },
    ],
    commonMistakes: [
      { uz: "Bitta `min_val` o'zgaruvchisini saqlash — `pop()` dan keyin eski minimum yo'qoladi.", ru: "Одна переменная `min_val` не умеет откатываться после `pop()`.", en: "Keeping a single scalar `min_val` fails to restore the prior minimum on `pop()`." },
      { uz: "Qo'shni `min_stack` ga `<` (qat'iy) qo'shib takroriy minimumlarni yo'qotish.", ru: "Использовать `<` вместо `<=` при отдельном `min_stack`.", en: "Using strict `<` in a separate `min_stack`, dropping duplicate minimums." },
    ],
    relatedSlugs: ["valid-brackets", "eval-postfix-rpn"],
  },
  "eval-postfix-rpn": {
    slug: "eval-postfix-rpn",
    intuition: {
      uz: "Postfiks (RPN) yozuvida qavs kerak emas: sonlarni stekka joylaymiz, operator kelganda esa oxirgi ikki sonni (`b` o'ng, `a` chap) chiqarib hisoblab qaytaramiz.",
      ru: "В RPN нет скобок: числа кладутся в стек, а оператор берёт два верхних числа (`b` правый, `a` левый) и кладёт результат обратно.",
      en: "RPN needs no parentheses: push numbers, and on any operator pop right operand `b` then left operand `a`, pushing the result back.",
    },
    bruteForce: {
      title: { uz: "Ro'yxatda operator topib almashtirish", ru: "Сворачивание списка на месте", en: "In-Place Token Reduction" },
      summary: { uz: "Har gal chapdan birinchi operatorni topib uch elementni bitta natija bilan almashtiramiz.", ru: "Каждый раз ищем первый оператор и сжимаем три элемента.", en: "Repeatedly find the first operator and splice three tokens." },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Har bir kesib-joylash `O(n)` ko'chirish talab qiladi.", ru: "Сдвиги списка дают `O(n²)`.", en: "Repeated list slicing costs `O(n²)`." },
      code: `def evaluate_rpn(tokens):
    arr = list(tokens)
    while len(arr) > 1:
        for i, tok in enumerate(arr):
            if tok in "+-*/":
                a, b = int(arr[i - 2]), int(arr[i - 1])
                if tok == "+": val = a + b
                elif tok == "-": val = a - b
                elif tok == "*": val = a * b
                else: val = int(a / b)
                arr[i - 2:i + 1] = [str(val)]
                break
    return int(arr[0])`,
    },
    optimal: {
      title: { uz: "Stekli postfiks hisoblagich", ru: "Вычисление через стек", en: "Single-Pass Operand Stack" },
      summary: { uz: "Har bir token bir marta o'qiladi; manfiy bo'lish `int(a / b)` bilan nol tomonga yaxlitlanadi.", ru: "Один проход, усечение деления к нулю через `int(a / b)`.", en: "One pass with `int(a / b)` for truncation toward zero." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Har bir amal `O(1)`.", ru: "Каждая операция за `O(1)`.", en: "Constant work per token." },
      code: `def evaluate_rpn(tokens):
    stack = []
    for tok in tokens:
        if tok in "+-*/":
            b = stack.pop()
            a = stack.pop()
            if tok == "+":
                stack.append(a + b)
            elif tok == "-":
                stack.append(a - b)
            elif tok == "*":
                stack.append(a * b)
            else:
                stack.append(int(a / b))
        else:
            stack.append(int(tok))
    return stack[0]`,
    },
    edgeCases: [
      { uz: "Manfiy bo'lish: `int(-7 / 3) == -2`, `-7 // 3` esa `-3` beradi!", ru: "Деление `-7 / 3` -> `-2`, тогда как `//` даёт `-3`.", en: "`-7 / 3` must yield `-2` (`int(a / b)`), not `-3` (`//`)." },
      { uz: "Manfiy sonli tokenlar (`\"-11\"`) `isdigit()` bilan aniqlanmaydi!", ru: "`\"-11\".isdigit()` возвращает `False`.", en: "Negative tokens like `\"-11\"` fail `.isdigit()` — check operator membership instead." },
    ],
    commonMistakes: [
      { uz: "`a = stack.pop(); b = stack.pop()` deb operandlarni almashtirib yuborish.", ru: "Перепутать порядок `a` и `b` для `-` и `/`.", en: "Swapping popped operands `a` and `b` breaks `-` and `/`." },
      { uz: "`tok.isdigit()` ishlatib manfiy sonlarni operator deb o'ylash.", ru: "Проверять числа через `isdigit()`.", en: "Using `tok.isdigit()` instead of checking `tok in \"+-*/\"`." },
    ],
    relatedSlugs: ["calculate-infix-expr", "valid-brackets"],
  },
  "recent-pings-counter": {
    slug: "recent-pings-counter",
    intuition: {
      uz: "Hodisalar vaqt o'sish tartibida keladi. `collections.deque` oxiriga yangi `t` qo'shib, boshidan `t - window` dan eski barcha elementlarni chiqarib tashlaymiz — navbat uzunligi aniq javob.",
      ru: "События приходят в неубывающем порядке. Очередь `deque` хранит только актуальные метки из `[t - window, t]`.",
      en: "Events arrive in non-decreasing order. Push each `t` to a FIFO `deque` and drop expired entries (`< t - window`) from the front; `len(dq)` is the exact count.",
    },
    bruteForce: {
      title: { uz: "Har safar orqaga sanash", ru: "Обратный проход на каждом событии", en: "Backward Scan" },
      summary: { uz: "Har bir `i` uchun `timestamps[j] >= t - window` bo'lguncha orqaga yuramiz.", ru: "Для каждой метки идём назад до выхода за окно.", en: "Walk backward from each event until exiting `[t - window, t]`." },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Barcha hodisalar bitta oynada bo'lsa kvadrat vaqt.", ru: "Квадратично, когда все события попадают в окно.", en: "Quadratic when events cluster inside one window." },
      code: `def count_recent_events(timestamps, window):
    ans = []
    for i, t in enumerate(timestamps):
        low = t - window
        cnt = 0
        j = i
        while j >= 0 and timestamps[j] >= low:
            cnt += 1
            j -= 1
        ans.append(cnt)
    return ans`,
    },
    optimal: {
      title: { uz: "FIFO navbat (`deque`)", ru: "Очередь FIFO (`deque`)", en: "FIFO Deque Window" },
      summary: { uz: "Har bir vaqt belgisi bir marta `append`, ko'pi bilan bir marta `popleft` qilinadi.", ru: "Каждая метка добавляется и удаляется не более одного раза.", en: "Every timestamp enters and leaves the queue at most once." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Amortizatsiyalangan `O(1)` har bir hodisa uchun.", ru: "Амортизированное `O(1)` на событие.", en: "Amortized `O(1)` per event." },
      code: `from collections import deque

def count_recent_events(timestamps, window):
    dq = deque()
    ans = []
    for t in timestamps:
        dq.append(t)
        cutoff = t - window
        while dq and dq[0] < cutoff:
            dq.popleft()
        ans.append(len(dq))
    return ans`,
    },
    edgeCases: [
      { uz: "`window == 0` va bir xil vaqt belgilari (`[10, 10, 10] -> [1, 2, 3]`).", ru: "`window == 0` с одинаковыми метками времени.", en: "`window == 0` with identical timestamps keeps all matching entries." },
      { uz: "`dq[0] == t - window` chegarasi oynaga kiradi.", ru: "Граница `t - window` включена в отрезок.", en: "Exact cutoff `t - window` remains included." },
    ],
    commonMistakes: [
      { uz: "`list.pop(0)` ishlatish — Python ro'yxatida u `O(n)` ko'chirish bajaradi.", ru: "Использовать `list.pop(0)` вместо `deque.popleft()`.", en: "Using `list.pop(0)` instead of `deque.popleft()`, causing `O(n)` shifts." },
      { uz: "`<=` yozib chegaradagi `t - window` elementini o'chirib yuborish.", ru: "Строгое `<` обязательно, так как границы включительны.", en: "Writing `<=` instead of `<`, prematurely dropping boundary events." },
    ],
    relatedSlugs: ["sliding-window-maximums", "min-subarray-sum-ge"],
  },
  "warmer-day-wait": {
    slug: "warmer-day-wait",
    intuition: {
      uz: "Issiqroq kun kutayotgan indekslarni kamayuvchi monoton stekda saqlaymiz. Yangi issiqroq harorat kelishi bilan o'zidan salqinroq hamma kunlarning javobi bir zumda yopiladi.",
      ru: "Индексы дней хранятся в монотонно убывающем стеке. При появлении более высокой температуры закрываются сразу все более холодные дни сверху.",
      en: "Store waiting day indices in a monotonic decreasing stack. A warmer day immediately resolves every cooler day sitting on top.",
    },
    bruteForce: {
      title: { uz: "Har kun uchun oldinga qidirish", ru: "Поиск вперёд для каждого дня", en: "Nested Forward Search" },
      summary: { uz: "Har bir `i` dan keyingi birinchi `temps[j] > temps[i]` ni qidiramiz.", ru: "Для каждого дня ищем первый более тёплый справа.", en: "Scan forward from each day `i` for the first warmer reading." },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "Kamayuvchi haroratlarda `O(n²)` ishlaydi.", ru: "Квадратичное время на убывающем списке.", en: "Quadratic on strictly decreasing temperatures." },
      code: `def days_until_warmer(temps):
    n = len(temps)
    ans = [0] * n
    for i in range(n):
        for j in range(i + 1, n):
            if temps[j] > temps[i]:
                ans[i] = j - i
                break
    return ans`,
    },
    optimal: {
      title: { uz: "Monoton kamayuvchi stek", ru: "Монотонно убывающий стек", en: "Monotonic Decreasing Stack" },
      summary: { uz: "Har bir indeks stekka bir marta kirib, ko'pi bilan bir marta chiqadi.", ru: "Каждый индекс попадает в стек и выходит не более одного раза.", en: "Each index is pushed and popped at most once." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Chiziqli vaqt va xotira.", ru: "Линейная сложность.", en: "Guaranteed linear time." },
      code: `def days_until_warmer(temps):
    ans = [0] * len(temps)
    stack = []
    for i, t in enumerate(temps):
        while stack and t > temps[stack[-1]]:
            prev = stack.pop()
            ans[prev] = i - prev
        stack.append(i)
    return ans`,
    },
    edgeCases: [
      { uz: "Teng haroratlar (`[10, 10, 10] -> [0, 0, 0]`) issiqroq emas.", ru: "Одинаковая температура не считается потеплением.", en: "Equal plateaus do not trigger warmer waits." },
      { uz: "Manfiy haroratlar (`-10 -> -5` issiqroq).", ru: "Отрицательные температуры.", en: "Negative readings compare naturally (`-5 > -10`)." },
    ],
    commonMistakes: [
      { uz: "Stekka indeks o'rniga harorat qiymatini saqlash — `i - prev` hisoblab bo'lmaydi.", ru: "Класть в стек температуры вместо индексов.", en: "Pushing temperature values instead of indices loses day distance." },
      { uz: "`>=` yozib teng kunlarni issiqroq deb hisoblash.", ru: "Использовать `>=` вместо строгого `>`.", en: "Using `>=` instead of strict `>`." },
    ],
    relatedSlugs: ["largest-bar-rectangle", "sliding-window-maximums"],
  },
  "asteroid-row-collisions": {
    slug: "asteroid-row-collisions",
    intuition: {
      uz: "Faqat `stack[-1] > 0` (o'ngga) va `cur < 0` (chapga) uchrashganda to'qnashuv yuz beradi. Python'da `while ...: ... else:` konstruktsiyasi `cur` omon qolgandagina stekka qo'shishni juda aniq ifodalaydi.",
      ru: "Столкновение случается лишь при `stack[-1] > 0` и `cur < 0`. Цикл `while ... else:` удобно добавляет `cur` только если он выжил.",
      en: "Collisions only occur when `stack[-1] > 0` meets `cur < 0`. A `while ... else:` loop cleanly appends `cur` only when it survives every collision.",
    },
    bruteForce: {
      title: { uz: "Qayta-qayta juftlik to'qnashtirish", ru: "Многократные проходы по списку", en: "Repeated Pair Simulation" },
      summary: { uz: "To'qnashuvlar tugaguncha ro'yxatni boshidan qayta quramiz.", ru: "Повторяем проходы, пока есть сталкивающиеся пары.", en: "Repeatedly scan and collapse colliding adjacent pairs." },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Bitta katta chap asteroid hammasini qirganda `O(n²)`.", ru: "До `O(n²)` при цепной реакции.", en: "Degrades to `O(n²)` on chain explosions." },
      code: `def resolve_collisions(masses):
    arr = list(masses)
    changed = True
    while changed:
        changed = False
        nxt = []
        i = 0
        while i < len(arr):
            if i + 1 < len(arr) and arr[i] > 0 and arr[i + 1] < 0:
                changed = True
                if abs(arr[i]) > abs(arr[i + 1]):
                    nxt.append(arr[i])
                elif abs(arr[i]) < abs(arr[i + 1]):
                    nxt.append(arr[i + 1])
                i += 2
            else:
                nxt.append(arr[i])
                i += 1
        arr = nxt
    return arr`,
    },
    optimal: {
      title: { uz: "Stekli to'qnashuv simulyatsiyasi", ru: "Стек столкновений", en: "Stack Collision Simulation" },
      summary: { uz: "Zanjirli portlashlarni bitta `O(n)` o'tishda aniq bajaradi.", ru: "Корректно моделирует цепные столкновения за `O(n)`.", en: "Handles cascading collisions in a single `O(n)` pass." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Har bir asteroid bir marta qo'shiladi va ko'pi bilan bir marta chiqariladi.", ru: "Линейное число операций со стеком.", en: "Each asteroid is pushed and popped at most once." },
      code: `def resolve_collisions(masses):
    stack = []
    for cur in masses:
        while stack and stack[-1] > 0 and cur < 0:
            if stack[-1] < -cur:
                stack.pop()
                continue
            if stack[-1] == -cur:
                stack.pop()
            break
        else:
            stack.append(cur)
    return stack`,
    },
    edgeCases: [
      { uz: "Qarama-qarshi uzoqlashayotgan `[-2, -1, 1, 2]` hech qachon to'qnashmaydi.", ru: "`[-2, -1, 1, 2]` разлетаются и не сталкиваются.", en: "Moving apart (`[-2, -1, 1, 2]`) never collides." },
      { uz: "Teng massa (`[5, 5, -5] -> [5]`): faqat bitta o'ng asteroid bilan yo'qoladi.", ru: "Равенство `[5, 5, -5] -> [5]` уничтожает лишь одну пару.", en: "Equal tie (`[5, 5, -5] -> [5]`) cancels only the nearest right mass." },
    ],
    commonMistakes: [
      { uz: "`stack[-1] < 0 and cur > 0` holatini ham to'qnashuv deb o'ylash.", ru: "Считать встречу `[-, +]` столкновением.", en: "Treating `[-, +]` as colliding when they move away from each other." },
      { uz: "Tenglikda (`==`) ikkala asteroidni ham yo'qotish o'rniga `cur` ni qo'shib yuborish.", ru: "Забыть `break` при равных массах.", en: "Forgetting `break` on equal masses, mistakenly pushing `cur`." },
    ],
    relatedSlugs: ["remove-adjacent-dupes", "valid-brackets"],
  },
  "simplify-unix-route": {
    slug: "simplify-unix-route",
    intuition: {
      uz: "Yo'lni `/` bo'yicha ajratsak, har bir qism uch xil bo'ladi: bo'sh/`\".\"` (tashlab ketamiz), `\"..\"` (stekdan bitta papka chiqaramiz), yoki haqiqiy papka nomi (stekka qo'shamiz).",
      ru: "После `split(\"/\")` каждый сегмент либо игнорируется (`\"\"`, `\".\"`), либо поднимается на уровень вверх (`\"..\"`), либо добавляется в стек.",
      en: "Splitting by `/` reduces every token to ignore (`\"\"`, `\".\"`), pop (`\"..\"`), or push (any real directory name including `\"...\"`).",
    },
    bruteForce: {
      title: { uz: "Qadamma-qadam satr almashtirish", ru: "Разбор вручную по индексам", en: "Manual Character Scan" },
      summary: { uz: "Har bir segmentni indekslar orqali yig'ib `stack` da qayta ishlaymiz.", ru: "Выделяем сегменты вручную и обрабатываем стеком.", en: "Manually slice between slashes and resolve tokens with a stack." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Uzunroq, lekin `split` siz ham chiziqli ishlaydi.", ru: "Больше кода, та же сложность.", en: "More verbose, same linear complexity." },
      code: `def normalize_unix_path(path):
    stack = []
    i, n = 0, len(path)
    while i < n:
        while i < n and path[i] == "/":
            i += 1
        j = i
        while j < n and path[j] != "/":
            j += 1
        seg = path[i:j]
        if seg == "..":
            if stack:
                stack.pop()
        elif seg and seg != ".":
            stack.append(seg)
        i = j
    return "/" + "/".join(stack)`,
    },
    optimal: {
      title: { uz: "`split('/')` + papkalar steki", ru: "`split('/')` и стек каталогов", en: "Token Split + Stack" },
      summary: { uz: "Toza va xatosiz kanonik yo'l yig'ish.", ru: "Краткое и надёжное решение через `split('/')`.", en: "Concise canonical path resolution using `split('/')`." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Barcha `..` va takroriy `/` lar bir o'tishda tozalanadi.", ru: "Один проход по сегментам.", en: "Single clean pass over path segments." },
      code: `def normalize_unix_path(path):
    stack = []
    for part in path.split("/"):
        if part == "" or part == ".":
            continue
        if part == "..":
            if stack:
                stack.pop()
        else:
            stack.append(part)
    return "/" + "/".join(stack)`,
    },
    edgeCases: [
      { uz: "Ildizdan yuqoriga chiqib bo'lmaydi: `\"/../../\" -> \"/\"`.", ru: "Выше корня подняться нельзя: `\"/../../\" -> \"/\"`.", en: "Excess `..` stops at root (`\"/../../\" -> \"/\"`)." },
      { uz: "`\"...\"` va `\"..hidden\"` oddiy papka nomi hisoblanadi.", ru: "`\"...\"` и `\"..hidden\"` — обычные имена.", en: "Names like `\"...\"` and `\"..hidden\"` are preserved verbatim." },
    ],
    commonMistakes: [
      { uz: "`\"..\" in part` deb tekshirib `\"..hidden\"` papkasini buzish.", ru: "Проверять подстроку `\"..\"` вместо точного равенства.", en: "Checking substring `\"..\"` instead of exact `part == \"..\"`." },
      { uz: "Ildizdagi `\"/\"` da `pop()` qilib `IndexError` olish.", ru: "Вызывать `stack.pop()` без проверки непустоты.", en: "Calling `stack.pop()` on an empty stack at root." },
    ],
    relatedSlugs: ["remove-adjacent-dupes", "valid-brackets"],
  },
  "largest-bar-rectangle": {
    slug: "largest-bar-rectangle",
    intuition: {
      uz: "Balandligi o'suvchi stekda indekslarni saqlaymiz. Qisqaroq ustun kelishi bilan stek ustidagi ustun endi o'ngga cho'zila olmaydi — uning chap chegarasi stekdagi oldingi indeks, o'ng chegarasi esa `i`. Oxiriga `0` qo'shish barcha ustunlarni yopadi.",
      ru: "Храним индексы в возрастающем стеке. Как только приходит более низкий столбец, вычисляем точную максимальную площадь для извлекаемых столбцов.",
      en: "Maintain bar indices in increasing height order. When a shorter bar arrives at `i`, each popped bar's maximal width runs from the new stack top to `i`.",
    },
    bruteForce: {
      title: { uz: "Har bir oraliq uchun minimum balandlik", ru: "Перебор всех отрезков", en: "All Subarrays Scan" },
      summary: { uz: "Har bir `[i..j]` oralig'ida eng past ustunni topib yuzani hisoblaymiz.", ru: "Считаем `min_height * width` для каждой пары `(i, j)`.", en: "Compute `min_height * width` for every `[i..j]` span." },
      timeComplexity: "O(n²)",
      spaceComplexity: "O(1)",
      complexityNote: { uz: "`n = 10^4` da juda sekin.", ru: "Слишком медленно на больших входах.", en: "Too slow for large histograms." },
      code: `def max_histogram_area(heights):
    n = len(heights)
    best = 0
    for i in range(n):
        mn = heights[i]
        for j in range(i, n):
            mn = min(mn, heights[j])
            best = max(best, mn * (j - i + 1))
    return best`,
    },
    optimal: {
      title: { uz: "Monoton o'suvchi stek + 0 qo'riqchi", ru: "Монотонный стек с нулём-ограничителем", en: "Monotonic Increasing Stack" },
      summary: { uz: "Har bir ustun stekka bir marta qo'shiladi va bir marta chiqib o'z eng katta yuzasini beradi.", ru: "Каждый столбец обрабатывается ровно дважды за `O(n)`.", en: "Every bar is pushed and popped once in `O(n)` time." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Qo'shimcha `0` nusxa o'rniga `i == n` shartidan ham foydalanish mumkin.", ru: "Вместо копии можно передавать высоту `0` при `i == n`.", en: "Sentinel `h = 0` at `i == n` avoids copying `heights`." },
      code: `def max_histogram_area(heights):
    n = len(heights)
    stack = []
    best = 0
    for i in range(n + 1):
        cur = heights[i] if i < n else 0
        while stack and cur < heights[stack[-1]]:
            h = heights[stack.pop()]
            width = i if not stack else i - stack[-1] - 1
            best = max(best, h * width)
        stack.append(i)
    return best`,
    },
    edgeCases: [
      { uz: "Bo'sh ro'yxat `[]` va barcha ustunlar `0` -> `0`.", ru: "Пустой список и все нули -> `0`.", en: "Empty input and all-zero bars return `0`." },
      { uz: "Orasida `0` bor gistogramma (`[4, 2, 0, 3, 2, 5] -> 6`).", ru: "Нулевой столбец разрывает прямоугольники.", en: "A zero bar splits the histogram into independent spans." },
    ],
    commonMistakes: [
      { uz: "Enini `i - idx` deb hisoblash — chap tomonga kengayishni (`stack[-1]`) unutish.", ru: "Считать ширину как `i - idx` вместо `i - stack[-1] - 1`.", en: "Using `i - idx` instead of `i - stack[-1] - 1`, ignoring left expansion." },
      { uz: "Sikl oxirida stekda qolib ketgan o'suvchi ustunlarni hisoblamaslik.", ru: "Не сбросить оставшиеся в стеке столбцы в конце.", en: "Forgetting the trailing sentinel `0` to flush remaining bars." },
    ],
    relatedSlugs: ["warmer-day-wait", "rainwater-trapped-units"],
  },
  "calculate-infix-expr": {
    slug: "calculate-infix-expr",
    intuition: {
      uz: "Qo'shish/ayirishni `+num` yoki `-num` sifatida stekka yozib kechiktiramiz, ko'paytirish/bo'lishni esa darhol `stack[-1]` bilan bajaramiz. Qavs ochilganda joriy `(stack, op)` holatini tashqi `frames` stekiga saqlaymiz.",
      ru: "Для `+` и `-` откладываем число со знаком в стек, а `*` и `/` сразу применяем к вершине. При `(` сохраняем внешний кадр `(stack, op)`.",
      en: "Push signed terms for `+`/`-` and evaluate `*`/`/` immediately against `stack[-1]`. On `(`, save the outer `(stack, op)` frame and evaluate the nested group cleanly.",
    },
    bruteForce: {
      title: { uz: "Rekursiv tushish (Recursive Descent)", ru: "Рекурсивный спуск", en: "Recursive Descent Parser" },
      summary: { uz: "Qavsli qismlarni rekursiya orqali hisoblaydi (chuqur qavslarda rekursiya steki o'sadi).", ru: "Обрабатывает скобки рекурсивно.", en: "Parses nested parentheses via recursion." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Chuqur `((...))` da Python rekursiya chegarasiga yetishi mumkin.", ru: "При очень глубоких скобках возможен лимит рекурсии.", en: "Deeply nested expressions risk Python's recursion limit." },
      code: `def evaluate_infix(expr):
    def parse(idx):
        stack, num, op = [], 0, "+"
        while idx < len(expr):
            ch = expr[idx]
            if ch.isdigit():
                num = num * 10 + int(ch)
            elif ch == "(":
                num, idx = parse(idx + 1)
            if ch in "+-*/)" or idx == len(expr) - 1:
                if op == "+": stack.append(num)
                elif op == "-": stack.append(-num)
                elif op == "*": stack.append(stack.pop() * num)
                elif op == "/": stack.append(int(stack.pop() / num))
                if ch == ")":
                    return sum(stack), idx
                op = ch
                num = 0
            idx += 1
        return sum(stack), idx

    return parse(0)[0]`,
    },
    optimal: {
      title: { uz: "Iterativ kadrlar steki", ru: "Итеративный стек кадров", en: "Iterative Frame Stack" },
      summary: { uz: "Rekursiyasiz, istalgan chuqurlikdagi qavslarni `O(n)` da xavfsiz hisoblaydi.", ru: "Безопасное вычисление любой вложенности скобок без рекурсии.", en: "Handles arbitrarily nested parentheses iteratively with no recursion limit." },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Har bir belgi bir marta ko'riladi.", ru: "Один линейный проход.", en: "Single linear scan across `expr`." },
      code: `def evaluate_infix(expr):
    def apply_op(st, op, val):
        if op == "+":
            st.append(val)
        elif op == "-":
            st.append(-val)
        elif op == "*":
            st.append(st.pop() * val)
        elif op == "/":
            st.append(int(st.pop() / val))

    frames = []
    stack, num, op = [], 0, "+"
    for ch in expr + "+":
        if ch == " ":
            continue
        if ch.isdigit():
            num = num * 10 + int(ch)
        elif ch == "(":
            frames.append((stack, op))
            stack, num, op = [], 0, "+"
        elif ch == ")":
            apply_op(stack, op, num)
            inner = sum(stack)
            stack, op = frames.pop()
            num = inner
        else:
            apply_op(stack, op, num)
            op = ch
            num = 0
    return sum(stack)`,
    },
    edgeCases: [
      { uz: "Bo'shliqlar va ko'p qavatli qavslar (`((100)) -> 100`).", ru: "Пробелы и избыточные скобки (`((100))`).", en: "Extra whitespace and redundant parentheses (`((100)) -> 100`)." },
      { uz: "Manfiy natijali bo'lish: `(1 - 8) / 3 -> -2` (`int(a / b)`).", ru: "Деление с отрицательным числителем округляется к нулю.", en: "Negative numerator division truncates toward zero (`(1 - 8) / 3 -> -2`)." },
    ],
    commonMistakes: [
      { uz: "`\")\"` dan keyin darhol `apply_op` chaqirib, keyingi `*` yoki `/` ustuvorligini buzish.", ru: "Применить внешний оператор сразу на `\")\"` вместо сохранения в `num`.", en: "Applying the outer operator immediately at `\")\"` breaks `(2 + 3) * 4`." },
      { uz: "Python `//` ishlatib `-7 // 3 == -3` olish (`int(-7 / 3) == -2` kerak).", ru: "Использовать `//` вместо `int(a / b)`.", en: "Using floor division `//` instead of truncation `int(a / b)`." },
    ],
    relatedSlugs: ["eval-postfix-rpn", "valid-brackets"],
  },
};
