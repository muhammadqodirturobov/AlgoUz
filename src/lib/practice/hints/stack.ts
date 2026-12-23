import type { LocalizedText } from "@/lib/practice/types";

export const STACK_HINTS: Record<string, LocalizedText[]> = {
  "valid-brackets": [
    {
      "uz": "Qavslar to'g'ri yopilishi uchun eng oxirgi ochilgan qavs birinchi bo'lib yopilishi (LIFO tartibi) shart.",
      "ru": "Чтобы скобки были корректны, последняя открытая скобка должна закрываться первой (порядок LIFO).",
      "en": "Valid nesting follows Last-In, First-Out (LIFO): the most recently opened bracket must close first."
    },
    {
      "uz": "Ochiluvchi qavslarni saqlash uchun `stack` (ro'yxat) va har bir yopiluvchi qavsga mos ochiluvchisini topish uchun lug'at (`pairs`) ishlating.",
      "ru": "Используйте стек для открывающих скобок и словарь `pairs` для быстрого сопоставления закрывающих скобок.",
      "en": "Use a `stack` for opening brackets and a dictionary mapping each closing bracket to its matching opener."
    },
    {
      "uz": "Yopiluvchi qavs kelganda stek bo'sh bo'lsa yoki stek ustidagi element mos kelmasa `False` qaytaring; yakunda `len(stack) == 0` bo'lishi kerak.",
      "ru": "Если при закрывающей скобке стек пуст или вершина не совпадает — верните `False`; в конце проверьте `len(stack) == 0`.",
      "en": "When encountering a closing bracket, return `False` if the stack is empty or the top doesn't match; finish by checking `not stack`."
    }
  ],
  "remove-adjacent-dupes": [
    {
      "uz": "Bir juftlik o'chirilganda uning atrofidagi ikki belgi yonma-yon kelib qoladi — bu holatni stek tabiiy ushlaydi.",
      "ru": "После удаления пары соседние символы слева и справа соединяются — стек отслеживает это автоматически.",
      "en": "Deleting a pair can expose a new adjacent pair from earlier characters; a stack handles cascading cancellations naturally."
    },
    {
      "uz": "Har bir `ch` uchun stek usti `stack[-1] == ch` bo'lsa `stack.pop()`, aks holda `stack.append(ch)` qiling.",
      "ru": "Для каждого символа `ch`: если `stack` не пуст и `stack[-1] == ch`, сделайте `pop()`, иначе `append(ch)`.",
      "en": "For each `ch`, pop if `stack` is non-empty and `stack[-1] == ch`; otherwise push `ch`."
    },
    {
      "uz": "Yakunida qolgan belgilarni `\"\".join(stack)` bilan satrga aylantirib qaytaring.",
      "ru": "В конце объедините оставшиеся символы с помощью `\"\".join(stack)`.",
      "en": "Join the surviving characters with `\"\".join(stack)`."
    }
  ],
  "min-stack-queries": [
    {
      "uz": "Stekdan element chiqarilganda undan oldingi minimum qiymatni `O(1)` da bilib olishimiz kerak.",
      "ru": "После `pop()` нужно мгновенно за `O(1)` знать предыдущее минимальное значение.",
      "en": "When popping the current minimum, you need the previous minimum in `O(1)` time without rescanning."
    },
    {
      "uz": "Asosiy stek bilan birga har bir pozitsiyadagi joriy minimumni saqlaydigan ikkinchi `min_stack` (yoki juftlik `(val, cur_min)`) ishlating.",
      "ru": "Храните вместе с каждым элементом текущий минимум в паре `(val, cur_min)` или во втором стеке.",
      "en": "Store `(val, current_min)` tuples on the stack (or maintain a parallel `min_stack`)."
    },
    {
      "uz": "`push` da `cur_min = x if not stack else min(x, stack[-1][1])`; bo'sh stekdagi `pop/top/getMin` amallarini o'tkazib yuboring.",
      "ru": "При `push` вычисляйте `min(x, prev_min)`; операции на пустом стеке просто пропускайте.",
      "en": "On `push`, set `cur_min = x if not st else min(x, st[-1][1])`; ignore `pop`, `top`, and `getMin` when empty."
    }
  ],
  "eval-postfix-rpn": [
    {
      "uz": "RPN da operator har doim o'zidan oldingi oxirgi ikki operand ustida bajariladi.",
      "ru": "В RPN каждый оператор применяется к двум последним операндам перед ним.",
      "en": "Each operator in RPN acts on the two most recent operands sitting on top of the stack."
    },
    {
      "uz": "Ayirish va bo'lishda tartib muhim: birinchi `pop()` o'ng operand `b`, ikkinchisi chap operand `a` bo'ladi.",
      "ru": "Для `-` и `/` важен порядок: первый `pop()` даёт правый операнд `b`, второй — левый `a`.",
      "en": "Order matters for `-` and `/`: pop right operand `b` first, then left operand `a`."
    },
    {
      "uz": "Python'da `//` manfiy sonlarda pastga yaxlitlaydi, nol tomonga yaxlitlash uchun `int(a / b)` ishlating.",
      "ru": "В Python `//` округляет вниз; для усечения к нулю используйте `int(a / b)`.",
      "en": "Python's `//` floors negative results; use `int(a / b)` to truncate division toward zero."
    }
  ],
  "recent-pings-counter": [
    {
      "uz": "`timestamps` kamaymaydigan tartibda kelgani uchun oynadan chiqqan eski hodisalar har doim navbat boshida bo'ladi.",
      "ru": "Так как `timestamps` не убывают, устаревшие события всегда находятся в начале очереди.",
      "en": "Because timestamps are non-decreasing, expired events always exit from the front of a FIFO queue."
    },
    {
      "uz": "Har bir `t` ni `deque` oxiriga qo'shib, `dq[0] < t - window` bo'lguncha boshidan `popleft()` qiling.",
      "ru": "Добавляйте `t` в `deque` справа и удаляйте слева, пока `dq[0] < t - window`.",
      "en": "Append `t` to a `deque` and call `popleft()` while `dq[0] < t - window`."
    },
    {
      "uz": "Qat'iy `<` ishlating, chunki `t - window` chegarasi ham oraliqqa kiradi; natijaga `len(dq)` qo'shing.",
      "ru": "Используйте строгое `<`, ведь граница `t - window` включена; записывайте `len(dq)`.",
      "en": "Use strict `<` because `t - window` is inclusive, then record `len(dq)`."
    }
  ],
  "warmer-day-wait": [
    {
      "uz": "Javobi hali topilmagan kunlarni harorati kamayuvchi (monoton) stekda indeks sifatida saqlang.",
      "ru": "Храните индексы дней, ожидающих потепления, в монотонно убывающем стеке.",
      "en": "Keep indices of days still waiting for a warmer reading in a monotonic decreasing stack."
    },
    {
      "uz": "Yangi kun `i` da `temps[i] > temps[stack[-1]]` bo'lguncha stekdan `prev = stack.pop()` chiqarib, `ans[prev] = i - prev` yozing.",
      "ru": "Пока `temps[i] > temps[stack[-1]]`, извлекайте `prev` и ставьте `ans[prev] = i - prev`.",
      "en": "While `temps[i] > temps[stack[-1]]`, pop `prev` and assign `ans[prev] = i - prev`."
    },
    {
      "uz": "Teng haroratlar issiqroq hisoblanmaydi — qat'iy `>` ishlating; `ans` ni `0` lar bilan boshlang.",
      "ru": "Равные температуры не считаются теплее — используйте строгое `>`; инициализируйте `ans` нулями.",
      "en": "Equal temperatures do not qualify as warmer (use strict `>`); default `ans` entries to `0`."
    }
  ],
  "asteroid-row-collisions": [
    {
      "uz": "To'qnashuv faqat bitta holatda sodir bo'ladi: stek ustidagi asteroid o'ngga (`> 0`), yangisi esa chapga (`< 0`) ketayotganda.",
      "ru": "Столкновение возможно только когда вершина стека движется вправо (`> 0`), а новый астероид — влево (`< 0`).",
      "en": "A collision only happens when the stack top moves right (`> 0`) and the incoming asteroid moves left (`< 0`)."
    },
    {
      "uz": "`while stack and stack[-1] > 0 and cur < 0:` siklida `abs(cur)` bilan `stack[-1]` ni solishtiring.",
      "ru": "В цикле `while stack and stack[-1] > 0 and cur < 0:` сравнивайте `stack[-1]` и `-cur`.",
      "en": "Loop `while stack and stack[-1] > 0 and cur < 0:` comparing `stack[-1]` against `-cur`."
    },
    {
      "uz": "`stack[-1] < -cur` bo'lsa stekdan chiqarib davom eting; teng bo'lsa ikkalasini ham o'chiring; `stack[-1] > -cur` bo'lsa `cur` halok bo'ladi (`else:` bilan qo'shing).",
      "ru": "При `<` делайте `pop()` и продолжайте; при равенстве уничтожаются оба; иначе `cur` разрушается.",
      "en": "If `stack[-1] < -cur`, pop and continue; if equal, pop and discard `cur`; else discard `cur`. Push `cur` only if it survives."
    }
  ],
  "simplify-unix-route": [
    {
      "uz": "`path.split(\"/\")` takroriy `/` belgilarini bo'sh satrlarga ajratadi; ularni va `\".\"` ni o'tkazib yuboring.",
      "ru": "`path.split(\"/\")` превращает повторяющиеся `/` в пустые строки; пропускайте их и `\".\"`.",
      "en": "Splitting on `/` turns duplicate slashes into empty tokens; skip `\"\"` and `\".\"`."
    },
    {
      "uz": "`\"..\"` kelganda stek bo'sh bo'lmasa oxirgi papkani `stack.pop()` qiling; qolgan har qanday nomni (`\"...\"` ham) qo'shing.",
      "ru": "При `\"..\"` снимайте верхний каталог со стека, если он не пуст; любые другие имена (включая `\"...\"`) добавляйте.",
      "en": "On `\"..\"`, pop from `stack` if non-empty; push every other segment (including `\"...\"`)."
    },
    {
      "uz": "Yakuniy kanonik yo'l: `\"/\" + \"/\".join(stack)` (stek bo'sh bo'lsa `\"/\"` chiqadi).",
      "ru": "Итоговый путь: `\"/\" + \"/\".join(stack)` (для пустого стека вернётся `\"/\"`).",
      "en": "Return `\"/\" + \"/\".join(stack)`, which naturally yields `\"/\"` when the stack is empty."
    }
  ],
  "largest-bar-rectangle": [
    {
      "uz": "Har bir ustun o'zidan pastroq birinchi chap va o'ng ustunlar orasida to'liq kengayishi mumkin.",
      "ru": "Каждый столбец может расширяться влево и вправо до первых строго более низких столбцов.",
      "en": "Each bar can extend horizontally between the nearest strictly shorter bar on its left and right."
    },
    {
      "uz": "Balandligi o'suvchi monoton stekda indekslarni saqlang; oxiriga `0` qo'riqchi balandlik qo'shsangiz barcha ustunlar oxirida hisoblanadi.",
      "ru": "Храните индексы в возрастающем стеке; добавив фиктивный `0` в конец, вы обработаете все оставшиеся столбцы.",
      "en": "Keep indices in a monotonic increasing stack and iterate through a trailing sentinel height `0` to flush remaining bars."
    },
    {
      "uz": "`idx = stack.pop()` chiqarganda eni: stek bo'sh bo'lsa `i`, aks holda `i - stack[-1] - 1` bo'ladi.",
      "ru": "При извлечении `idx`: ширина равна `i`, если стек пуст, иначе `i - stack[-1] - 1`.",
      "en": "When popping `idx`, its width is `i` if the stack is now empty, otherwise `i - stack[-1] - 1`."
    }
  ],
  "calculate-infix-expr": [
    {
      "uz": "Qo'shish/ayirishni kechiktirib stekka qo'ying, ko'paytirish/bo'lishni esa darhol stek ustidagi son bilan bajaring.",
      "ru": "Для `+` и `-` кладите число со знаком в стек; `*` и `/` сразу применяйте к вершине стека.",
      "en": "Defer `+` and `-` by pushing signed terms onto the stack, while applying `*` and `/` immediately to `stack[-1]`."
    },
    {
      "uz": "`\"(\"` kelganda joriy `(stack, op)` holatini tashqi stekka saqlab, ichki qavs uchun yangi stek boshlang.",
      "ru": "При `\"(\"` сохраняйте текущие `(stack, op)` во внешний стек и начинайте вычисление подвыражения заново.",
      "en": "On `\"(\"`, save the outer `(stack, op)` frame and start a fresh stack/operator for the inner expression."
    },
    {
      "uz": "`\")\"` da ichki yig'indini `sum(stack)` qilib oling va tashqi stek + operatorni tiklab qo'llang; bo'lishda `int(prev / num)` ishlating.",
      "ru": "На `\")\"` вычислите `sum(stack)` и примените к нему восстановленный внешний оператор; для `/` используйте `int(prev / num)`.",
      "en": "On `\")\"`, collapse the inner frame via `sum(stack)`, restore the outer frame, and apply `op` (using `int(a / b)` for division)."
    }
  ]
};
