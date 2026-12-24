import type { LocalizedText } from "@/lib/practice/types";

export const LINKED_LIST_HINTS: Record<string, LocalizedText[]> = {
  "reverse-linked-list": [
    {
      "uz": "Bog'langan ro'yxatni teskari qilishda joriy tugunning ko'rsatkichini oldingi tugunga burishdan oldin keyingi tugunni yo'qotib qo'ymaslik kerak.",
      "ru": "При развороте связного списка важно сохранить ссылку на следующий узел до того, как вы перенаправите текущий указатель на предыдущий.",
      "en": "When reversing a linked list, you must save the `next` reference before redirecting `curr.next` to `prev`."
    },
    {
      "uz": "Uchta ko'rsatkich (`prev`, `curr`, `next`) yordamida tugunlarni bosqichma-bosqich teskari yo'nalishga bog'lang.",
      "ru": "Используйте три указателя (`prev`, `curr`, `next`) для пошагового перенаправления связей.",
      "en": "Use three pointers (`prev = None`, `curr = head`, `nxt`) to reverse node links iteratively in `O(n)` time and `O(1)` space."
    },
    {
      "uz": "Starter koddagi `ListNode` yordamchilari (`build_linked_list`, `linked_list_to_list`) dan foydalanib, `curr` tugunlarining `next` bog'lanishini `prev` ga o'zgartirib boring.",
      "ru": "Используя готовые помощники (`build_linked_list`, `linked_list_to_list`), в цикле обновляйте `nxt = curr.next`, `curr.next = prev`, `prev = curr`, `curr = nxt`.",
      "en": "Using the provided `ListNode` helpers, loop while `curr`: save `nxt = curr.next`, set `curr.next = prev`, and advance `prev` and `curr`."
    }
  ],
  "middle-node-value": [
    {
      "uz": "Ro'yxat uzunligini alohida sanamasdan ham o'rtasini bitta o'tishda topish mumkin.",
      "ru": "Найти середину можно за один проход без предварительного подсчёта длины.",
      "en": "You can locate the middle node in a single pass without first counting the list length."
    },
    {
      "uz": "Ikki ko'rsatkich boshlang: `slow` bir qadam, `fast` ikki qadam oldinga siljiydi (`while fast and fast.next:`).",
      "ru": "Двигайте `slow` на 1 шаг и `fast` на 2 шага (`while fast and fast.next:`).",
      "en": "Move `slow` by 1 step and `fast` by 2 steps while `fast` and `fast.next` exist."
    },
    {
      "uz": "`fast` oxiriga yetganda `slow` juft uzunlikda ham aniq ikkinchi o'rta tugunda to'xtaydi; bo'sh ro'yxatda `None` qaytaring.",
      "ru": "Когда `fast` дойдёт до конца, `slow` укажет ровно на второй средний узел (для пустого списка верните `None`).",
      "en": "When `fast` reaches the end, `slow` sits on the exact middle (second middle on even lengths); return `None` if empty."
    }
  ],
  "merge-two-sorted-lists": [
    {
      "uz": "Bosh tugunni alohida tekshirmaslik uchun soxta bosh (`dummy`) tugunidan foydalaning.",
      "ru": "Чтобы не обрабатывать голову отдельно, используйте фиктивный узел `dummy`.",
      "en": "Use a dummy head node to avoid special-casing the first appended node."
    },
    {
      "uz": "Ikkala ro'yxatda ham element bor ekan, kichikrog'ini `tail.next` ga ulab o'sha ko'rsatkichni oldinga siljiting.",
      "ru": "Пока оба списка не пусты, присоединяйте меньший узел к `tail.next` и сдвигайте его указатель.",
      "en": "While both lists have remaining elements, attach the smaller head and advance that pointer."
    },
    {
      "uz": "Biri tugagach ikkinchisining qolgan dumini to'g'ridan-to'g'ri ulab qo'ying (`tail.next = a or b`).",
      "ru": "После выхода из цикла присоедините оставшийся хвост (`tail.next = a or b`).",
      "en": "Attach whichever tail remains non-empty once one list finishes."
    }
  ],
  "dedupe-sorted-list-nodes": [
    {
      "uz": "Ro'yxat saralangan bo'lgani uchun barcha takroriy qiymatlar ketma-ket yonma-yon turadi.",
      "ru": "Так как список отсортирован, все дубликаты стоят подряд.",
      "en": "Because the list is sorted, equal values always appear consecutively."
    },
    {
      "uz": "Agar `curr.val == curr.next.val` bo'lsa, takroriy tugunni chetlab o'ting: `curr.next = curr.next.next`.",
      "ru": "Если `curr.val == curr.next.val`, пропустите следующий узел: `curr.next = curr.next.next`.",
      "en": "When `curr.val == curr.next.val`, bypass the duplicate via `curr.next = curr.next.next` without advancing `curr`."
    },
    {
      "uz": "Faqat qiymatlar farq qilganda `curr = curr.next` qiling — shunda 3 va undan ko'p ketma-ket takrorlar ham o'chadi.",
      "ru": "Сдвигайте `curr = curr.next` только при разных значениях, чтобы удалить серии любой длины.",
      "en": "Advance `curr` only when the next value differs so runs of 3+ duplicates all collapse cleanly."
    }
  ],
  "remove-nth-from-tail": [
    {
      "uz": "`n` bo'shliq saqlaydigan ikki ko'rsatkich bitta `O(L)` o'tishda o'chiriladigan tugundan oldingi tugunni topadi.",
      "ru": "Два указателя с разрывом `n` за один проход найдут узел перед удаляемым.",
      "en": "A lead/lag pointer pair separated by `n` nodes lands `slow` right before the node to delete."
    },
    {
      "uz": "Bosh tugun (`head`) o'chirilishi mumkin bo'lgani uchun `dummy = ListNode(0, head)` dan boshlang.",
      "ru": "Начинайте с `dummy = ListNode(0, head)` — это безболезненно удаляет даже голову.",
      "en": "Start both pointers at `dummy = ListNode(0, head)` so removing the head needs no special branch."
    },
    {
      "uz": "Avval `fast` ni `n` marta oldinga siljiting (tugab qolsa `n > length` — o'zgarishsiz qaytaring); so'ng `fast.next` tugaguncha ikkalasini birga yuriting va `slow.next = slow.next.next` qiling.",
      "ru": "Сдвиньте `fast` на `n` шагов (если не хватило — верните исходный список), затем двигайте оба до `fast.next is None` и удалите `slow.next`.",
      "en": "Advance `fast` by `n` steps (if out of range return unchanged), move both until `fast.next` is `None`, then unlink `slow.next`."
    }
  ],
  "detect-cycle-entry": [
    {
      "uz": "1-faza: `slow` bir qadam, `fast` ikki qadam yuradi. Agar sikl bo'lsa ular albatta sikl ichida uchrashadi.",
      "ru": "Фаза 1: `slow` идёт по 1 шагу, `fast` — по 2. При наличии цикла они обязательно встретятся внутри него.",
      "en": "Phase 1: move `slow` by 1 and `fast` by 2; if a cycle exists, they are guaranteed to meet inside it."
    },
    {
      "uz": "2-faza: uchrashuv nuqtasidan keyin bitta ko'rsatkichni `head` ga qaytaring va ikkalasini 1 qadamdan yurgizing.",
      "ru": "Фаза 2: верните один указатель на `head` и двигайте оба по 1 шагу.",
      "en": "Phase 2: reset one pointer to `head` and advance both 1 step at a time."
    },
    {
      "uz": "Ular qayta uchrashgan tugun matematik jihatdan aniq sikl boshlanishidir (`node.idx` ni qaytaring).",
      "ru": "Точка их второй встречи — гарантированно начало цикла (верните `node.idx`).",
      "en": "They meet at the exact cycle entry node; return its index (`-1` if `fast` hit `None`)."
    }
  ],
  "add-reversed-digit-lists": [
    {
      "uz": "Raqamlar teskari tartibda bo'lgani uchun birlar xonasi boshda turadi — to'g'ridan-to'g'ri chapdan o'ngga qo'shish mumkin.",
      "ru": "Разряды идут в обратном порядке (единицы в начале), поэтому складываем прямо слева направо.",
      "en": "Because digits start at the ones place, you can add left-to-right just like elementary addition."
    },
    {
      "uz": "`while i < len(a) or j < len(b) or carry:` siklida `s = va + vb + carry` ni hisoblab `s % 10` va `carry = s // 10` oling.",
      "ru": "В цикле `while a или b или carry:` добавляйте `s % 10` и обновляйте `carry = s // 10`.",
      "en": "Loop while digits remain in `a`, `b`, or `carry > 0`, appending `total % 10` and updating `carry = total // 10`."
    },
    {
      "uz": "Oxirgi `carry = 1` ni unutmaslik (`[9,9,9] + [1] -> [0,0,0,1]`) muhim.",
      "ru": "Не потеряйте последний перенос `carry = 1` (`[9,9,9] + [1] -> [0,0,0,1]`).",
      "en": "Checking `or carry` ensures trailing overflow like `[9,9,9] + [1] -> [0,0,0,1]` is preserved."
    }
  ],
  "reorder-list-zip": [
    {
      "uz": "Muammoni uchta oddiy qadamga bo'ling: o'rtasini topish, ikkinchi yarmini teskari qilish, ikki yarmini navbatma-navbat birlashtirish.",
      "ru": "Разбейте задачу на 3 шага: найти середину, развернуть вторую половину, слить половины по очереди.",
      "en": "Decompose into three classic operations: find the middle, reverse the second half, and interleave both halves."
    },
    {
      "uz": "O'rtadan keyingi qismni ajratgach (`mid.next = None`), uni `#17` dagi `prev/curr/nxt` usuli bilan teskari aylantiring.",
      "ru": "Отделив вторую половину (`mid.next = None`), разверните её стандартным тройным указателем.",
      "en": "Detach the second half (`slow.next = None`) and reverse it iteratively with `prev`, `curr`, `nxt`."
    },
    {
      "uz": "Navbatma-navbat `first`, `second` tugunlarini ulashda har doim ikkalasining `next` ko'rsatkichlarini avval saqlab oling.",
      "ru": "При чередовании сохраняйте `next` обеих половин до переназначения ссылок.",
      "en": "When zipping `first` and `second`, save both `next` references before rewiring links."
    }
  ],
  "reverse-nodes-in-k-groups": [
    {
      "uz": "Har bir guruhni teskari qilishdan oldin oldinda haqiqatan `k` ta tugun borligini tekshiring.",
      "ru": "Перед разворотом группы убедитесь, что впереди действительно есть `k` узлов.",
      "en": "Before reversing a block, walk `k` nodes ahead to confirm a full group exists."
    },
    {
      "uz": "Guruhni teskari qilganda `prev` ni keyingi guruh boshiga (`kth.next`) boshlang'ich qiymat qilib bering — ulash avtomatik bo'ladi!",
      "ru": "При развороте группы инициализируйте `prev = kth.next` — хвост свяжется с остатком автоматически.",
      "en": "Initialize `prev = group_next` when reversing the `k` nodes so the new tail connects straight to the remainder."
    },
    {
      "uz": "`group_prev.next` ni yangi bosh (`kth`) ga ulab, `group_prev` ni oldingi bosh (endi dum) ga siljiting.",
      "ru": "Переключите `group_prev.next = kth` и сдвиньте `group_prev` на старую голову группы.",
      "en": "Point `group_prev.next` to `kth`, then advance `group_prev` to the group's former head (now its tail)."
    }
  ],
  "merge-k-sorted-lists": [
    {
      "uz": "Har bir ro'yxat boshidagi eng kichik nomzodni topish uchun `k` ta ro'yxatni har safar qidirish o'rniga `heapq` min-uyumdan foydalaning.",
      "ru": "Вместо линейного поиска минимума среди `k` голов используйте мин-кучу `heapq`.",
      "en": "Use a `heapq` min-heap holding the current head of each non-empty list to pick the next minimum in `O(log k)`."
    },
    {
      "uz": "Uyumga `(val, list_idx, node_idx)` uchligini soling — `list_idx` bir xil qiymatlarni solishtirishda xatolikning oldini oladi.",
      "ru": "Кладите в кучу кортеж `(val, list_idx, node_idx)` для безопасного сравнения при дубликатах.",
      "en": "Push `(val, list_idx, node_idx)` tuples so ties break cleanly without comparing node objects."
    },
    {
      "uz": "Har gal eng kichik tugunni chiqarib natijaga qo'shing va o'sha ro'yxatda keyingi tugun bo'lsa uyumga kiriting.",
      "ru": "Извлекайте минимум и добавляйте следующий элемент из того же списка, если он существует.",
      "en": "Pop the minimum entry, append its value, and push the next element from that same list if present."
    }
  ]
};
