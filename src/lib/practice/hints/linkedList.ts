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
  ]
};
