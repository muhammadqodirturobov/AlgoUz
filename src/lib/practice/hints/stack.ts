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
  ]
};
