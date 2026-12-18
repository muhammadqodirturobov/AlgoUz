import type { LocalizedText } from "./types";
import type { AlgorithmStep } from "./traces";

export interface WalkthroughItem {
  label?: string;
  value: string;
  role?: "default" | "active" | "pointer" | "match" | "muted" | "memory" | "rejected";
  pointers?: string[];
}

export interface StepWalkthroughState {
  stageTitle: LocalizedText;
  items: WalkthroughItem[];
  secondaryLabel?: LocalizedText;
  secondaryItems?: Array<{
    key: string;
    value: string;
    highlight?: "active" | "match" | "memory";
  }>;
  resultBanner?: {
    label: LocalizedText;
    value: string;
    tone: "emerald" | "amber" | "blue";
  };
}

export type WalkthroughProblemSlug =
  | "sum-of-positives"
  | "count-vowels"
  | "reverse-words-order"
  | "is-palindrome-clean"
  | "first-unique-char"
  | "move-zeros-end"
  | "max-subarray-kadane"
  | "longest-unique-substring"
  | "coin-change-min"
  | "lower-bound-insert"
  | "subarray-sum-equals-k";

export type WalkthroughPresetInput =
  | { id: string; label: string; slug: "sum-of-positives"; nums: number[] }
  | { id: string; label: string; slug: "count-vowels"; s: string }
  | { id: string; label: string; slug: "reverse-words-order"; s: string }
  | { id: string; label: string; slug: "is-palindrome-clean"; s: string }
  | { id: string; label: string; slug: "first-unique-char"; s: string }
  | { id: string; label: string; slug: "move-zeros-end"; nums: number[] }
  | { id: string; label: string; slug: "max-subarray-kadane"; nums: number[] }
  | { id: string; label: string; slug: "longest-unique-substring"; s: string }
  | { id: string; label: string; slug: "coin-change-min"; coins: number[]; amount: number }
  | { id: string; label: string; slug: "lower-bound-insert"; nums: number[]; target: number }
  | { id: string; label: string; slug: "subarray-sum-equals-k"; nums: number[]; k: number };

export const WALKTHROUGH_CODES: Record<WalkthroughProblemSlug, string> = {
  "sum-of-positives": `def sum_positives(nums):
    total = 0
    for x in nums:
        if x > 0:
            total += x
    return total`,
  "count-vowels": `def count_vowels(s):
    vowels = set("aeiouAEIOU")
    count = 0
    for ch in s:
        if ch in vowels:
            count += 1
    return count`,
  "reverse-words-order": `def reverse_words(s):
    words = s.split()
    words.reverse()
    return " ".join(words)`,
  "is-palindrome-clean": `def is_palindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        while left < right and not s[left].isalnum(): left += 1
        while left < right and not s[right].isalnum(): right -= 1
        if s[left].lower() != s[right].lower(): return False
        left, right = left + 1, right - 1
    return True`,
  "first-unique-char": `def first_unique_char(s):
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    for i, ch in enumerate(s):
        if counts[ch] == 1:
            return i
    return -1`,
  "move-zeros-end": `def move_zeros(nums):
    write = 0
    for read in range(len(nums)):
        if nums[read] != 0:
            nums[write], nums[read] = nums[read], nums[write]
            write += 1
    return nums`,
  "max-subarray-kadane": `def max_subarray(nums):
    curr = best = nums[0]
    for x in nums[1:]:
        curr = max(x, curr + x)
        best = max(best, curr)
    return best`,
  "longest-unique-substring": `def longest_unique_substring(s):
    last_seen = {}
    left = best = 0
    for right, ch in enumerate(s):
        if ch in last_seen and last_seen[ch] >= left:
            left = last_seen[ch] + 1
        last_seen[ch] = right
        best = max(best, right - left + 1)
    return best`,
  "coin-change-min": `def coin_change(coins, amount):
    dp = [amount + 1] * (amount + 1)
    dp[0] = 0
    for x in range(1, amount + 1):
        for c in coins:
            if c <= x:
                dp[x] = min(dp[x], dp[x - c] + 1)
    return dp[amount] if dp[amount] <= amount else -1`,
  "lower-bound-insert": `def search_insert(nums, target):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo`,
  "subarray-sum-equals-k": `def subarray_sum_k(nums, k):
    freq = {0: 1}
    prefix = total = 0
    for x in nums:
        prefix += x
        total += freq.get(prefix - k, 0)
        freq[prefix] = freq.get(prefix, 0) + 1
    return total`,
};

export function buildWalkthroughTrace(
  input: WalkthroughPresetInput
): Array<AlgorithmStep<StepWalkthroughState>> {
  switch (input.slug) {
    case "sum-of-positives":
      return buildSumPositivesTrace(input.nums);
    case "count-vowels":
      return buildCountVowelsTrace(input.s);
    case "reverse-words-order":
      return buildReverseWordsTrace(input.s);
    case "is-palindrome-clean":
      return buildPalindromeTrace(input.s);
    case "first-unique-char":
      return buildFirstUniqueCharTrace(input.s);
    case "move-zeros-end":
      return buildMoveZerosTrace(input.nums);
    case "max-subarray-kadane":
      return buildKadaneTrace(input.nums);
    case "longest-unique-substring":
      return buildLongestUniqueTrace(input.s);
    case "coin-change-min":
      return buildCoinChangeTrace(input.coins, input.amount);
    case "lower-bound-insert":
      return buildLowerBoundTrace(input.nums, input.target);
    case "subarray-sum-equals-k":
      return buildSubarraySumKTrace(input.nums, input.k);
  }
}

/* ── 1. Sum of Positives ─────────────────────────────────────────────────── */
export function buildSumPositivesTrace(
  nums: number[]
): Array<AlgorithmStep<StepWalkthroughState>> {
  const steps: Array<AlgorithmStep<StepWalkthroughState>> = [];
  const stageTitle: LocalizedText = {
    uz: "Elementlarni filtrlash va yig'ish (nums)",
    ru: "Фильтрация и суммирование (nums)",
    en: "Array Scan & Positive Filter (nums)",
  };
  let total = 0;
  let stepNum = 1;

  steps.push({
    stepNumber: stepNum++,
    activeLine: 2,
    variables: { total: "0" },
    explanation: {
      uz: "`total = 0` akkumulyatori yaratildi.",
      ru: "Создан аккумулятор `total = 0`.",
      en: "Initialized accumulator `total = 0`.",
    },
    state: {
      stageTitle,
      items: nums.map((v, i) => ({ label: `[${i}]`, value: String(v), role: "default" })),
      secondaryItems: [{ key: "total", value: "0", highlight: "memory" }],
    },
  });

  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    const positive = x > 0;
    if (positive) total += x;
    steps.push({
      stepNumber: stepNum++,
      activeLine: positive ? 5 : 4,
      variables: { i: String(i), x: String(x), "x > 0": positive ? "True" : "False", total: String(total) },
      explanation: positive
        ? {
            uz: `\`${x} > 0\` rost! \`total\` ga qo'shiladi → \`total = ${total}\`.`,
            ru: `\`${x} > 0\` верно! Прибавляем к сумме → \`total = ${total}\`.`,
            en: `\`${x} > 0\` is true! Add to running sum → \`total = ${total}\`.`,
          }
        : {
            uz: `\`${x} <= 0\` — musbat emas, o'tkazib yuboriladi (\`total = ${total}\`).`,
            ru: `\`${x} <= 0\` — неположительное число, пропускаем (\`total = ${total}\`).`,
            en: `\`${x} <= 0\` is not positive, so skip it (\`total = ${total}\`).`,
          },
      state: {
        stageTitle,
        items: nums.map((v, idx) => ({
          label: `[${idx}]`,
          value: String(v),
          pointers: idx === i ? ["x"] : undefined,
          role:
            idx === i
              ? positive
                ? "match"
                : "rejected"
              : idx < i
              ? v > 0
                ? "match"
                : "muted"
              : "default",
        })),
        secondaryItems: [{ key: "total", value: String(total), highlight: positive ? "match" : "memory" }],
      },
    });
  }

  steps.push({
    stepNumber: stepNum++,
    activeLine: 6,
    variables: { return: String(total) },
    explanation: {
      uz: `Barcha elementlar tekshirildi. Yakuniy yig'indi: \`${total}\`.`,
      ru: `Все элементы проверены. Итоговая сумма: \`${total}\`.`,
      en: `Scan complete. Returning \`${total}\`.`,
    },
    state: {
      stageTitle,
      items: nums.map((v, idx) => ({
        label: `[${idx}]`,
        value: String(v),
        role: v > 0 ? "match" : "muted",
      })),
      resultBanner: {
        label: { uz: "Yakuniy natija", ru: "Итоговый ответ", en: "Final Sum" },
        value: `return ${total}`,
        tone: "emerald",
      },
    },
  });

  return steps;
}

/* ── 2. Count Vowels ─────────────────────────────────────────────────────── */
export function buildCountVowelsTrace(
  s: string
): Array<AlgorithmStep<StepWalkthroughState>> {
  const chars = s.split("");
  const vowels = new Set(["a", "e", "i", "o", "u", "A", "E", "I", "O", "U"]);
  const stageTitle: LocalizedText = {
    uz: "Belgilar oqimi (s)",
    ru: "Поток символов (s)",
    en: "Character Stream (s)",
  };
  const steps: Array<AlgorithmStep<StepWalkthroughState>> = [];
  let count = 0;
  let stepNum = 1;

  steps.push({
    stepNumber: stepNum++,
    activeLine: 3,
    variables: { vowels: "{'a','e','i','o','u',...}", count: "0" },
    explanation: {
      uz: "Unli harflar to'plami (`O(1)` qidiruv) va `count = 0` tayyorlandi.",
      ru: "Создано множество гласных (поиск за `O(1)`) и счётчик `count = 0`.",
      en: "Initialized vowel lookup `set` (`O(1)` check) and `count = 0`.",
    },
    state: {
      stageTitle,
      items: chars.map((ch, idx) => ({ label: String(idx), value: ch || "␣", role: "default" })),
      secondaryItems: [{ key: "count", value: "0", highlight: "memory" }],
    },
  });

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const isVowel = vowels.has(ch);
    if (isVowel) count += 1;
    steps.push({
      stepNumber: stepNum++,
      activeLine: isVowel ? 6 : 5,
      variables: { i: String(i), ch: `'${ch}'`, "ch in vowels": isVowel ? "True" : "False", count: String(count) },
      explanation: isVowel
        ? {
            uz: `'${ch}' unli harf! \`count\` oshirildi → \`${count}\`.`,
            ru: `'${ch}' — гласная! Увеличиваем \`count\` → \`${count}\`.`,
            en: `'${ch}' is a vowel! Increment \`count\` → \`${count}\`.`,
          }
        : {
            uz: `'${ch}' unli emas — o'tkazib yuborildi.`,
            ru: `'${ch}' не является гласной — пропускаем.`,
            en: `'${ch}' is not a vowel — skip.`,
          },
      state: {
        stageTitle,
        items: chars.map((c, idx) => ({
          label: String(idx),
          value: c === " " ? "␣" : c,
          pointers: idx === i ? ["ch"] : undefined,
          role:
            idx === i
              ? isVowel
                ? "match"
                : "active"
              : idx < i
              ? vowels.has(c)
                ? "match"
                : "muted"
              : "default",
        })),
        secondaryItems: [{ key: "count", value: String(count), highlight: isVowel ? "match" : "memory" }],
      },
    });
  }

  steps.push({
    stepNumber: stepNum++,
    activeLine: 7,
    variables: { return: String(count) },
    explanation: {
      uz: `Satr tugadi. Jami unli harflar soni: \`${count}\`.`,
      ru: `Строка пройдена. Всего гласных: \`${count}\`.`,
      en: `Finished scanning \`s\`. Returning \`${count}\`.`,
    },
    state: {
      stageTitle,
      items: chars.map((c, idx) => ({
        label: String(idx),
        value: c === " " ? "␣" : c,
        role: vowels.has(c) ? "match" : "muted",
      })),
      resultBanner: {
        label: { uz: "Unlilar soni", ru: "Число гласных", en: "Vowel Count" },
        value: `return ${count}`,
        tone: "emerald",
      },
    },
  });

  return steps;
}

/* ── 3. Reverse Words Order ──────────────────────────────────────────────── */
export function buildReverseWordsTrace(
  s: string
): Array<AlgorithmStep<StepWalkthroughState>> {
  const tokens = s.trim() ? s.trim().split(/\s+/) : [];
  const reversed = [...tokens].reverse();
  const joined = reversed.join(" ");
  const stageTitle: LocalizedText = {
    uz: "So'zlar ro'yxati (words)",
    ru: "Список слов (words)",
    en: "Tokenized Words (words)",
  };

  const steps: Array<AlgorithmStep<StepWalkthroughState>> = [
    {
      stepNumber: 1,
      activeLine: 2,
      variables: { s: JSON.stringify(s), words: JSON.stringify(tokens) },
      explanation: {
        uz: `\`s.split()\` barcha ortiqcha bo'shliqlarni olib tashlab, ${tokens.length} ta so'z ajratdi.`,
        ru: `\`s.split()\` убрал лишние пробелы и выделил ${tokens.length} слов(а).`,
        en: `\`s.split()\` trimmed extra spaces and extracted ${tokens.length} word token(s).`,
      },
      state: {
        stageTitle,
        items: tokens.map((w, i) => ({ label: `[${i}]`, value: w, role: "pointer" })),
      },
    },
    {
      stepNumber: 2,
      activeLine: 3,
      variables: { words: JSON.stringify(reversed) },
      explanation: {
        uz: "`words.reverse()` so'zlar tartibini joyida teskari aylantirdi.",
        ru: "`words.reverse()` развернул порядок слов на месте.",
        en: "`words.reverse()` reversed the token order in-place.",
      },
      state: {
        stageTitle,
        items: reversed.map((w, i) => ({ label: `[${i}]`, value: w, role: "active" })),
      },
    },
    {
      stepNumber: 3,
      activeLine: 4,
      variables: { return: JSON.stringify(joined) },
      explanation: {
        uz: `\`" ".join(words)\` so'zlarni bitta bo'sh joy bilan birlashtirdi → \`${JSON.stringify(joined)}\`.`,
        ru: `\`" ".join(words)\` соединил слова одним пробелом → \`${JSON.stringify(joined)}\`.`,
        en: `\`" ".join(words)\` joined tokens with single spaces → \`${JSON.stringify(joined)}\`.`,
      },
      state: {
        stageTitle,
        items: reversed.map((w, i) => ({ label: `[${i}]`, value: w, role: "match" })),
        resultBanner: {
          label: { uz: "Natija satri", ru: "Итоговая строка", en: "Joined Output" },
          value: JSON.stringify(joined),
          tone: "emerald",
        },
      },
    },
  ];
  return steps;
}

/* ── 4. Valid Alphanumeric Palindrome ────────────────────────────────────── */
export function buildPalindromeTrace(
  s: string
): Array<AlgorithmStep<StepWalkthroughState>> {
  const chars = s.split("");
  const isAlnum = (ch: string) => /^[a-z0-9]$/i.test(ch);
  const stageTitle: LocalizedText = {
    uz: "Ikki ko'rsatkich (left va right)",
    ru: "Два указателя (left и right)",
    en: "Two-Pointer Palindrome Check",
  };
  const steps: Array<AlgorithmStep<StepWalkthroughState>> = [];
  let left = 0;
  let right = chars.length - 1;
  let stepNum = 1;

  steps.push({
    stepNumber: stepNum++,
    activeLine: 2,
    variables: { left: String(left), right: String(right) },
    explanation: {
      uz: `Ko'rsatkichlar chetlardan boshlanadi: \`left = ${left}\`, \`right = ${right}\`.`,
      ru: `Указатели стартуют с краёв: \`left = ${left}\`, \`right = ${right}\`.`,
      en: `Pointers start at both ends: \`left = ${left}\`, \`right = ${right}\`.`,
    },
    state: {
      stageTitle,
      items: chars.map((c, idx) => ({
        label: String(idx),
        value: c === " " ? "␣" : c,
        pointers: [
          ...(idx === left ? ["left"] : []),
          ...(idx === right ? ["right"] : []),
        ],
        role: idx === left || idx === right ? "pointer" : "default",
      })),
    },
  });

  while (left < right) {
    if (!isAlnum(chars[left])) {
      steps.push({
        stepNumber: stepNum++,
        activeLine: 4,
        variables: { left: String(left), "s[left]": JSON.stringify(chars[left]), right: String(right) },
        explanation: {
          uz: `\`s[${left}]\` ('${chars[left]}') harf/raqam emas — \`left\` o'ngga o'tkaziladi.`,
          ru: `\`s[${left}]\` ('${chars[left]}') не буква и не цифра — сдвигаем \`left\`.`,
          en: `\`s[${left}]\` ('${chars[left]}') is non-alphanumeric — skip with \`left += 1\`.`,
        },
        state: {
          stageTitle,
          items: chars.map((c, idx) => ({
            label: String(idx),
            value: c === " " ? "␣" : c,
            pointers: [
              ...(idx === left ? ["left"] : []),
              ...(idx === right ? ["right"] : []),
            ],
            role: idx === left ? "rejected" : idx === right ? "pointer" : "default",
          })),
        },
      });
      left += 1;
      continue;
    }

    if (!isAlnum(chars[right])) {
      steps.push({
        stepNumber: stepNum++,
        activeLine: 5,
        variables: { left: String(left), right: String(right), "s[right]": JSON.stringify(chars[right]) },
        explanation: {
          uz: `\`s[${right}]\` ('${chars[right]}') harf/raqam emas — \`right\` chapga o'tkaziladi.`,
          ru: `\`s[${right}]\` ('${chars[right]}') не буква и не цифра — сдвигаем \`right\`.`,
          en: `\`s[${right}]\` ('${chars[right]}') is non-alphanumeric — skip with \`right -= 1\`.`,
        },
        state: {
          stageTitle,
          items: chars.map((c, idx) => ({
            label: String(idx),
            value: c === " " ? "␣" : c,
            pointers: [
              ...(idx === left ? ["left"] : []),
              ...(idx === right ? ["right"] : []),
            ],
            role: idx === right ? "rejected" : idx === left ? "pointer" : "default",
          })),
        },
      });
      right -= 1;
      continue;
    }

    const lLow = chars[left].toLowerCase();
    const rLow = chars[right].toLowerCase();
    if (lLow !== rLow) {
      steps.push({
        stepNumber: stepNum++,
        activeLine: 6,
        variables: { "s[left].lower()": lLow, "s[right].lower()": rLow, return: "False" },
        explanation: {
          uz: `Mos kelmadi: '${lLow}' != '${rLow}'. Natija: \`False\`.`,
          ru: `Несовпадение: '${lLow}' != '${rLow}'. Возвращаем \`False\`.`,
          en: `Mismatch: '${lLow}' != '${rLow}'. Returning \`False\`.`,
        },
        state: {
          stageTitle,
          items: chars.map((c, idx) => ({
            label: String(idx),
            value: c === " " ? "␣" : c,
            pointers: [
              ...(idx === left ? ["left"] : []),
              ...(idx === right ? ["right"] : []),
            ],
            role: idx === left || idx === right ? "rejected" : "muted",
          })),
          resultBanner: {
            label: { uz: "Palindrom emas", ru: "Не палиндром", en: "Mismatch" },
            value: "return False",
            tone: "amber",
          },
        },
      });
      return steps;
    }

    steps.push({
      stepNumber: stepNum++,
      activeLine: 7,
      variables: { "s[left]": lLow, "s[right]": rLow, left: String(left + 1), right: String(right - 1) },
      explanation: {
        uz: `'${lLow}' == '${rLow}' mos keldi! Ikkala ko'rsatkich markazga siljiydi.`,
        ru: `'${lLow}' == '${rLow}' совпали! Сдвигаем оба указателя внутрь.`,
        en: `'${lLow}' == '${rLow}' matches! Move both pointers inward.`,
      },
      state: {
        stageTitle,
        items: chars.map((c, idx) => ({
          label: String(idx),
          value: c === " " ? "␣" : c,
          pointers: [
            ...(idx === left ? ["left"] : []),
            ...(idx === right ? ["right"] : []),
          ],
          role: idx === left || idx === right ? "match" : "default",
        })),
      },
    });
    left += 1;
    right -= 1;
  }

  steps.push({
    stepNumber: stepNum++,
    activeLine: 8,
    variables: { return: "True" },
    explanation: {
      uz: "Barcha juftliklar mos keldi — satr palindrom (`True`)!",
      ru: "Все пары совпали — строка является палиндромом (`True`)!",
      en: "All alphanumeric pairs matched — returning `True`!",
    },
    state: {
      stageTitle,
      items: chars.map((c, idx) => ({
        label: String(idx),
        value: c === " " ? "␣" : c,
        role: isAlnum(c) ? "match" : "muted",
      })),
      resultBanner: {
        label: { uz: "Natija", ru: "Результат", en: "Valid Palindrome" },
        value: "return True",
        tone: "emerald",
      },
    },
  });

  return steps;
}

/* ── 5. First Unique Character ───────────────────────────────────────────── */
export function buildFirstUniqueCharTrace(
  s: string
): Array<AlgorithmStep<StepWalkthroughState>> {
  const chars = s.split("");
  const counts: Record<string, number> = {};
  for (const ch of chars) counts[ch] = (counts[ch] ?? 0) + 1;
  const stageTitle: LocalizedText = {
    uz: "2-o'tish: Chastotasi 1 bo'lgan birinchi belgi",
    ru: "2-й проход: Первый символ с частотой 1",
    en: "Pass 2: Find First Character with Count == 1",
  };
  const secondaryLabel: LocalizedText = {
    uz: "Chastotalar lug'ati (counts)",
    ru: "Словарь частот (counts)",
    en: "Frequency Map (counts)",
  };
  const mapItems = (activeCh?: string, matchedCh?: string) =>
    Object.entries(counts).map(([k, v]) => ({
      key: `'${k}'`,
      value: String(v),
      highlight: (matchedCh === k
        ? "match"
        : activeCh === k
        ? "active"
        : "memory") as "active" | "match" | "memory",
    }));

  const steps: Array<AlgorithmStep<StepWalkthroughState>> = [
    {
      stepNumber: 1,
      activeLine: 4,
      variables: { counts: JSON.stringify(counts) },
      explanation: {
        uz: "1-o'tishda barcha belgilar chastotasi `counts` lug'atiga yig'ildi.",
        ru: "На 1-м проходе частоты всех символов собраны в словарь `counts`.",
        en: "Pass 1 counted every character frequency into `counts`.",
      },
      state: {
        stageTitle,
        items: chars.map((c, i) => ({ label: String(i), value: c, role: "default" })),
        secondaryLabel,
        secondaryItems: mapItems(),
      },
    },
  ];

  let stepNum = 2;
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const freq = counts[ch];
    if (freq === 1) {
      steps.push({
        stepNumber: stepNum++,
        activeLine: 7,
        variables: { i: String(i), ch: `'${ch}'`, "counts[ch]": "1", return: String(i) },
        explanation: {
          uz: `\`counts['${ch}'] == 1\`! Birinchi takrorlanmas belgi indeks \`${i}\` da topildi.`,
          ru: `\`counts['${ch}'] == 1\`! Первый уникальный символ найден на индексе \`${i}\`.`,
          en: `\`counts['${ch}'] == 1\`! First unique character found at index \`${i}\`.`,
        },
        state: {
          stageTitle,
          items: chars.map((c, idx) => ({
            label: String(idx),
            value: c,
            pointers: idx === i ? ["i"] : undefined,
            role: idx === i ? "match" : idx < i ? "muted" : "default",
          })),
          secondaryLabel,
          secondaryItems: mapItems(undefined, ch),
          resultBanner: {
            label: { uz: "Topilgan indeks", ru: "Найденный индекс", en: "Unique Index" },
            value: `return ${i}`,
            tone: "emerald",
          },
        },
      });
      return steps;
    }

    steps.push({
      stepNumber: stepNum++,
      activeLine: 6,
      variables: { i: String(i), ch: `'${ch}'`, "counts[ch]": String(freq) },
      explanation: {
        uz: `\`counts['${ch}'] == ${freq}\` (takrorlangan) — keyingisiga o'tamiz.`,
        ru: `\`counts['${ch}'] == ${freq}\` (повторяется) — идём дальше.`,
        en: `\`counts['${ch}'] == ${freq}\` (repeated) — keep scanning.`,
      },
      state: {
        stageTitle,
        items: chars.map((c, idx) => ({
          label: String(idx),
          value: c,
          pointers: idx === i ? ["i"] : undefined,
          role: idx === i ? "rejected" : idx < i ? "muted" : "default",
        })),
        secondaryLabel,
        secondaryItems: mapItems(ch),
      },
    });
  }

  steps.push({
    stepNumber: stepNum++,
    activeLine: 8,
    variables: { return: "-1" },
    explanation: {
      uz: "Takrorlanmas belgi topilmadi — `-1` qaytariladi.",
      ru: "Уникальный символ не найден — возвращаем `-1`.",
      en: "No character has count 1 — returning `-1`.",
    },
    state: {
      stageTitle,
      items: chars.map((c, idx) => ({ label: String(idx), value: c, role: "muted" })),
      secondaryLabel,
      secondaryItems: mapItems(),
      resultBanner: {
        label: { uz: "Topilmadi", ru: "Не найдено", en: "None Found" },
        value: "return -1",
        tone: "amber",
      },
    },
  });
  return steps;
}

/* ── 6. Move Zeros to End ────────────────────────────────────────────────── */
export function buildMoveZerosTrace(
  rawNums: number[]
): Array<AlgorithmStep<StepWalkthroughState>> {
  const nums = [...rawNums];
  const stageTitle: LocalizedText = {
    uz: "Ikki ko'rsatkich: write va read",
    ru: "Два указателя: write и read",
    en: "In-Place Compaction (write & read)",
  };
  const steps: Array<AlgorithmStep<StepWalkthroughState>> = [];
  let write = 0;
  let stepNum = 1;

  steps.push({
    stepNumber: stepNum++,
    activeLine: 2,
    variables: { write: "0", nums: JSON.stringify(nums) },
    explanation: {
      uz: "`write = 0` ko'rsatkichi keyingi nol bo'lmagan son qo'yiladigan o'rinni belgilaydi.",
      ru: "Указатель `write = 0` отмечает позицию для следующего ненулевого числа.",
      en: "Initialized `write = 0` to mark where the next non-zero belongs.",
    },
    state: {
      stageTitle,
      items: nums.map((v, idx) => ({
        label: `[${idx}]`,
        value: String(v),
        pointers: idx === 0 ? ["write"] : undefined,
        role: idx === 0 ? "pointer" : "default",
      })),
    },
  });

  for (let read = 0; read < nums.length; read++) {
    const val = nums[read];
    if (val !== 0) {
      [nums[write], nums[read]] = [nums[read], nums[write]];
      const oldWrite = write;
      write += 1;
      steps.push({
        stepNumber: stepNum++,
        activeLine: 5,
        variables: { read: String(read), write: String(write), swapped: `[${oldWrite}] <-> [${read}]`, nums: JSON.stringify(nums) },
        explanation: {
          uz: `\`nums[${read}] = ${val} != 0\`: indeks \`${oldWrite}\` va \`${read}\` almashtirildi, \`write = ${write}\`.`,
          ru: `\`nums[${read}] = ${val} != 0\`: меняем местами \`${oldWrite}\` и \`${read}\`, \`write = ${write}\`.`,
          en: `\`nums[${read}] = ${val} != 0\`: swap indices \`${oldWrite}\` and \`${read}\`, advance \`write = ${write}\`.`,
        },
        state: {
          stageTitle,
          items: nums.map((v, idx) => ({
            label: `[${idx}]`,
            value: String(v),
            pointers: [
              ...(idx === write ? ["write"] : []),
              ...(idx === read ? ["read"] : []),
            ],
            role: idx === oldWrite ? "match" : v === 0 ? "muted" : "default",
          })),
        },
      });
    } else {
      steps.push({
        stepNumber: stepNum++,
        activeLine: 4,
        variables: { read: String(read), write: String(write), "nums[read]": "0" },
        explanation: {
          uz: `\`nums[${read}] == 0\` — \`write\` joyida qoladi (\`${write}\`), \`read\` oldinga o'tadi.`,
          ru: `\`nums[${read}] == 0\` — \`write\` остаётся на месте (\`${write}\`), \`read\` двигается дальше.`,
          en: `\`nums[${read}] == 0\` — keep \`write\` at \`${write}\` and advance \`read\`.`,
        },
        state: {
          stageTitle,
          items: nums.map((v, idx) => ({
            label: `[${idx}]`,
            value: String(v),
            pointers: [
              ...(idx === write ? ["write"] : []),
              ...(idx === read ? ["read"] : []),
            ],
            role: idx === read ? "rejected" : idx < write ? "match" : "default",
          })),
        },
      });
    }
  }

  steps.push({
    stepNumber: stepNum++,
    activeLine: 7,
    variables: { return: JSON.stringify(nums) },
    explanation: {
      uz: `Barcha nollar oxiriga o'tdi: \`${JSON.stringify(nums)}\`.`,
      ru: `Все нули перемещены в конец: \`${JSON.stringify(nums)}\`.`,
      en: `All zeros compacted to the end: \`${JSON.stringify(nums)}\`.`,
    },
    state: {
      stageTitle,
      items: nums.map((v, idx) => ({
        label: `[${idx}]`,
        value: String(v),
        role: v !== 0 ? "match" : "muted",
      })),
      resultBanner: {
        label: { uz: "Natija", ru: "Результат", en: "Output" },
        value: JSON.stringify(nums),
        tone: "emerald",
      },
    },
  });

  return steps;
}

/* ── 7. Kadane's Algorithm (Max Subarray) ────────────────────────────────── */
export function buildKadaneTrace(
  nums: number[]
): Array<AlgorithmStep<StepWalkthroughState>> {
  const stageTitle: LocalizedText = {
    uz: "Kadane: Davom ettirish vs Yangidan boshlash",
    ru: "Кадане: Продлить сумму vs Начать заново",
    en: "Kadane's Decision: Extend vs Reset",
  };
  const steps: Array<AlgorithmStep<StepWalkthroughState>> = [];
  let curr = nums[0];
  let best = nums[0];
  let startIdx = 0;
  let bestStart = 0;
  let bestEnd = 0;
  let stepNum = 1;

  steps.push({
    stepNumber: stepNum++,
    activeLine: 2,
    variables: { curr: String(curr), best: String(best) },
    explanation: {
      uz: `Boshlash: \`curr = best = nums[0] = ${nums[0]}\` (barcha sonlar manfiy bo'lishi mumkinligi uchun 0 emas!).`,
      ru: `Инициализация: \`curr = best = nums[0] = ${nums[0]}\` (не 0, так как числа могут быть отрицательными!).`,
      en: `Initialize \`curr = best = nums[0] = ${nums[0]}\` (not 0, so all-negative inputs still work!).`,
    },
    state: {
      stageTitle,
      items: nums.map((v, idx) => ({
        label: `[${idx}]`,
        value: String(v),
        pointers: idx === 0 ? ["curr"] : undefined,
        role: idx === 0 ? "active" : "default",
      })),
      secondaryItems: [
        { key: "curr", value: String(curr), highlight: "active" },
        { key: "best", value: String(best), highlight: "match" },
      ],
    },
  });

  for (let i = 1; i < nums.length; i++) {
    const x = nums[i];
    const extended = curr + x;
    const reset = x > extended;
    curr = reset ? x : extended;
    if (reset) startIdx = i;
    if (curr > best) {
      best = curr;
      bestStart = startIdx;
      bestEnd = i;
    }

    steps.push({
      stepNumber: stepNum++,
      activeLine: 4,
      variables: {
        i: String(i),
        x: String(x),
        "curr+x": String(extended),
        curr: String(curr),
        best: String(best),
      },
      explanation: reset
        ? {
            uz: `\`${x} > ${extended}\` (oldingi yig'indi zarar keltiryapti) → qayta boshlaymiz: \`curr = ${x}\`. \`best = ${best}\`.`,
            ru: `\`${x} > ${extended}\` (предыдущая сумма тянет вниз) → начинаем заново: \`curr = ${x}\`. \`best = ${best}\`.`,
            en: `\`${x} > ${extended}\` (negative prefix hurts us) → reset subarray to \`curr = ${x}\`. \`best = ${best}\`.`,
          }
        : {
            uz: `\`${extended} >= ${x}\` → joriy qism massivni davom ettiramiz: \`curr = ${curr}\`. \`best = ${best}\`.`,
            ru: `\`${extended} >= ${x}\` → выгодно продлить текущий подмассив: \`curr = ${curr}\`. \`best = ${best}\`.`,
            en: `\`${extended} >= ${x}\` → extending helps! \`curr = ${curr}\`, \`best = ${best}\`.`,
          },
      state: {
        stageTitle,
        items: nums.map((v, idx) => ({
          label: `[${idx}]`,
          value: String(v),
          pointers: idx === i ? [reset ? "reset" : "x"] : undefined,
          role:
            idx === i
              ? "active"
              : idx >= startIdx && idx < i
              ? "pointer"
              : "muted",
        })),
        secondaryItems: [
          { key: "curr", value: String(curr), highlight: "active" },
          { key: "best", value: String(best), highlight: "match" },
        ],
      },
    });
  }

  steps.push({
    stepNumber: stepNum++,
    activeLine: 6,
    variables: { return: String(best), subarray: JSON.stringify(nums.slice(bestStart, bestEnd + 1)) },
    explanation: {
      uz: `Eng katta yig'indi: \`${best}\` (qism massiv \`${JSON.stringify(nums.slice(bestStart, bestEnd + 1))}\`).`,
      ru: `Максимальная сумма: \`${best}\` (подмассив \`${JSON.stringify(nums.slice(bestStart, bestEnd + 1))}\`).`,
      en: `Maximum subarray sum is \`${best}\` (subarray \`${JSON.stringify(nums.slice(bestStart, bestEnd + 1))}\`).`,
    },
    state: {
      stageTitle,
      items: nums.map((v, idx) => ({
        label: `[${idx}]`,
        value: String(v),
        role: idx >= bestStart && idx <= bestEnd ? "match" : "muted",
      })),
      resultBanner: {
        label: { uz: "Maksimal yig'indi", ru: "Макс. сумма", en: "Max Subarray Sum" },
        value: `return ${best}`,
        tone: "emerald",
      },
    },
  });

  return steps;
}

/* ── 8. Longest Unique Substring (Sliding Window) ────────────────────────── */
export function buildLongestUniqueTrace(
  s: string
): Array<AlgorithmStep<StepWalkthroughState>> {
  const chars = s.split("");
  const lastSeen: Record<string, number> = {};
  const stageTitle: LocalizedText = {
    uz: "Sirpanuvchi oyna [left..right]",
    ru: "Скользящее окно [left..right]",
    en: "Sliding Window [left..right]",
  };
  const secondaryLabel: LocalizedText = {
    uz: "Oxirgi indekslar (last_seen)",
    ru: "Последние индексы (last_seen)",
    en: "Last Seen Indices (last_seen)",
  };
  const steps: Array<AlgorithmStep<StepWalkthroughState>> = [];
  let left = 0;
  let best = 0;
  let stepNum = 1;

  steps.push({
    stepNumber: stepNum++,
    activeLine: 3,
    variables: { left: "0", best: "0", last_seen: "{}" },
    explanation: {
      uz: "Bo'sh oyna `left = 0`, `best = 0` va `last_seen = {}` yaratildi.",
      ru: "Инициализированы `left = 0`, `best = 0` и пустой словарь `last_seen = {}`.",
      en: "Initialized empty window `left = 0`, `best = 0`, and `last_seen = {}`.",
    },
    state: {
      stageTitle,
      items: chars.map((c, idx) => ({ label: String(idx), value: c, role: "default" })),
      secondaryLabel,
      secondaryItems: [{ key: "best", value: "0", highlight: "match" }],
    },
  });

  for (let right = 0; right < chars.length; right++) {
    const ch = chars[right];
    const dupInside = ch in lastSeen && lastSeen[ch] >= left;
    if (dupInside) {
      left = lastSeen[ch] + 1;
    }
    lastSeen[ch] = right;
    const winLen = right - left + 1;
    best = Math.max(best, winLen);

    steps.push({
      stepNumber: stepNum++,
      activeLine: dupInside ? 6 : 8,
      variables: {
        right: String(right),
        ch: `'${ch}'`,
        left: String(left),
        window: `${winLen}`,
        best: String(best),
      },
      explanation: dupInside
        ? {
            uz: `'${ch}' oyna ichida takrorlandi! \`left\` eski o'rindan keyinga (${left}) sakradi. Uzunlik: \`${winLen}\`, \`best = ${best}\`.`,
            ru: `'${ch}' уже был в окне! Сдвигаем \`left\` в \`${left}\`. Длина окна: \`${winLen}\`, \`best = ${best}\`.`,
            en: `'${ch}' is inside the window! Jump \`left\` to \`${left}\`. Window length \`${winLen}\`, \`best = ${best}\`.`,
          }
        : {
            uz: `'${ch}' noyob! Oyna \`[${left}..${right}]\` uzunligi \`${winLen}\`, \`best = ${best}\`.`,
            ru: `'${ch}' уникален в окне \`[${left}..${right}]\`! Длина \`${winLen}\`, \`best = ${best}\`.`,
            en: `'${ch}' is unique in \`[${left}..${right}]\`! Window length \`${winLen}\`, \`best = ${best}\`.`,
          },
      state: {
        stageTitle,
        items: chars.map((c, idx) => ({
          label: String(idx),
          value: c,
          pointers: [
            ...(idx === left ? ["left"] : []),
            ...(idx === right ? ["right"] : []),
          ],
          role:
            idx === right
              ? dupInside
                ? "active"
                : "match"
              : idx >= left && idx < right
              ? "pointer"
              : "muted",
        })),
        secondaryLabel,
        secondaryItems: [
          { key: "best", value: String(best), highlight: "match" },
          ...Object.entries(lastSeen).map(([k, v]) => ({
            key: `'${k}'`,
            value: String(v),
            highlight: (k === ch ? "active" : "memory") as "active" | "memory",
          })),
        ],
      },
    });
  }

  steps.push({
    stepNumber: stepNum++,
    activeLine: 9,
    variables: { return: String(best) },
    explanation: {
      uz: `Takrorlanmas eng uzun qism satr uzunligi: \`${best}\`.`,
      ru: `Максимальная длина подстроки без повторов: \`${best}\`.`,
      en: `Longest unique substring length: \`${best}\`.`,
    },
    state: {
      stageTitle,
      items: chars.map((c, idx) => ({ label: String(idx), value: c, role: "default" })),
      resultBanner: {
        label: { uz: "Maksimal uzunlik", ru: "Макс. длина", en: "Longest Length" },
        value: `return ${best}`,
        tone: "emerald",
      },
    },
  });

  return steps;
}

/* ── 9. Coin Change (Bottom-Up DP) ───────────────────────────────────────── */
export function buildCoinChangeTrace(
  coins: number[],
  amount: number
): Array<AlgorithmStep<StepWalkthroughState>> {
  const inf = amount + 1;
  const dp = Array<number>(amount + 1).fill(inf);
  dp[0] = 0;
  const stageTitle: LocalizedText = {
    uz: "DP jadvali dp[0..amount]",
    ru: "Таблица DP dp[0..amount]",
    en: "Bottom-Up DP Table dp[0..amount]",
  };
  const secondaryLabel: LocalizedText = {
    uz: "Tangalar (coins)",
    ru: "Монеты (coins)",
    en: "Coins",
  };
  const steps: Array<AlgorithmStep<StepWalkthroughState>> = [];
  let stepNum = 1;

  steps.push({
    stepNumber: stepNum++,
    activeLine: 3,
    variables: { coins: JSON.stringify(coins), amount: String(amount), "dp[0]": "0" },
    explanation: {
      uz: `\`dp[0] = 0\` (0 summa uchun 0 tanga), qolganlari cheksiz (\`∞ = ${inf}\`) bilan boshlandi.`,
      ru: `\`dp[0] = 0\` (для суммы 0 нужно 0 монет), остальные заполнены бесконечностью (\`∞ = ${inf}\`).`,
      en: `Base case \`dp[0] = 0\`; all other amounts start at sentinel \`∞ = ${inf}\`.`,
    },
    state: {
      stageTitle,
      items: dp.map((v, i) => ({
        label: `dp[${i}]`,
        value: v >= inf ? "∞" : String(v),
        role: i === 0 ? "match" : "muted",
      })),
      secondaryLabel,
      secondaryItems: coins.map((c) => ({ key: "coin", value: String(c), highlight: "memory" })),
    },
  });

  for (let x = 1; x <= amount; x++) {
    let usedCoin: number | null = null;
    for (const c of coins) {
      if (c <= x && dp[x - c] + 1 < dp[x]) {
        dp[x] = dp[x - c] + 1;
        usedCoin = c;
      }
    }
    const reachable = dp[x] < inf;
    steps.push({
      stepNumber: stepNum++,
      activeLine: 7,
      variables: {
        x: String(x),
        used_coin: usedCoin !== null ? String(usedCoin) : "none",
        [`dp[${x}]`]: reachable ? String(dp[x]) : "∞",
      },
      explanation: reachable
        ? {
            uz: `\`x = ${x}\`: \`${usedCoin}\` tangasi va \`dp[${x - (usedCoin ?? 0)}]\` orqali \`dp[${x}] = ${dp[x]}\` topildi.`,
            ru: `\`x = ${x}\`: через монету \`${usedCoin}\` и \`dp[${x - (usedCoin ?? 0)}]\` получаем \`dp[${x}] = ${dp[x]}\`.`,
            en: `\`x = ${x}\`: using coin \`${usedCoin}\` from \`dp[${x - (usedCoin ?? 0)}]\` gives \`dp[${x}] = ${dp[x]}\`.`,
          }
        : {
            uz: `\`x = ${x}\` summani berilgan tangalar bilan yig'ib bo'lmadi (\`∞\`).`,
            ru: `Сумму \`x = ${x}\` невозможно набрать данными монетами (\`∞\`).`,
            en: `Amount \`x = ${x}\` cannot be formed with these coins (\`∞\`).`,
          },
      state: {
        stageTitle,
        items: dp.map((v, i) => ({
          label: `dp[${i}]`,
          value: v >= inf ? "∞" : String(v),
          pointers:
            i === x
              ? ["x"]
              : usedCoin !== null && i === x - usedCoin
              ? [`-${usedCoin}`]
              : undefined,
          role:
            i === x
              ? reachable
                ? "active"
                : "rejected"
              : usedCoin !== null && i === x - usedCoin
              ? "memory"
              : v < inf
              ? "pointer"
              : "muted",
        })),
        secondaryLabel,
        secondaryItems: coins.map((c) => ({
          key: "coin",
          value: String(c),
          highlight: c === usedCoin ? "match" : "memory",
        })),
      },
    });
  }

  const ans = dp[amount] <= amount ? dp[amount] : -1;
  steps.push({
    stepNumber: stepNum++,
    activeLine: 8,
    variables: { [`dp[${amount}]`]: dp[amount] <= amount ? String(dp[amount]) : "∞", return: String(ans) },
    explanation:
      ans >= 0
        ? {
            uz: `\`${amount}\` summasi uchun minimal tangalar soni: \`${ans}\`.`,
            ru: `Минимальное число монет для суммы \`${amount}\`: \`${ans}\`.`,
            en: `Minimum coins needed for \`${amount}\`: \`${ans}\`.`,
          }
        : {
            uz: `\`${amount}\` summani yig'ish imkonsiz — \`-1\` qaytariladi.`,
            ru: `Сумму \`${amount}\` набрать нельзя — возвращаем \`-1\`.`,
            en: `Impossible to form \`${amount}\` — returning \`-1\`.`,
          },
    state: {
      stageTitle,
      items: dp.map((v, i) => ({
        label: `dp[${i}]`,
        value: v >= inf ? "∞" : String(v),
        role: i === amount ? (ans >= 0 ? "match" : "rejected") : v < inf ? "pointer" : "muted",
      })),
      resultBanner: {
        label: { uz: "Natija", ru: "Результат", en: "Minimum Coins" },
        value: `return ${ans}`,
        tone: ans >= 0 ? "emerald" : "amber",
      },
    },
  });

  return steps;
}

/* ── 10. Lower Bound Insert Position ─────────────────────────────────────── */
export function buildLowerBoundTrace(
  nums: number[],
  target: number
): Array<AlgorithmStep<StepWalkthroughState>> {
  const stageTitle: LocalizedText = {
    uz: "Saralangan massiv (Lower Bound)",
    ru: "Отсортированный массив (Lower Bound)",
    en: "Sorted Array Lower Bound [lo, hi)",
  };
  const steps: Array<AlgorithmStep<StepWalkthroughState>> = [];
  let lo = 0;
  let hi = nums.length;
  let stepNum = 1;

  steps.push({
    stepNumber: stepNum++,
    activeLine: 2,
    variables: { lo: String(lo), hi: String(hi), target: String(target) },
    explanation: {
      uz: `Yarim ochiq oraliq \`lo = 0\`, \`hi = ${hi}\` (` + "`len(nums)`" + ` — oxiridan keyingi o'rin ham mumkin).`,
      ru: `Полуинтервал \`lo = 0\`, \`hi = ${hi}\` (\`len(nums)\` учитывает вставку в самый конец).`,
      en: `Half-open search bounds \`lo = 0\`, \`hi = ${hi}\` (\`len(nums)\` allows inserting at the very end).`,
    },
    state: {
      stageTitle,
      items: [
        ...nums.map((v, idx) => ({
          label: `[${idx}]`,
          value: String(v),
          pointers: idx === lo ? ["lo"] : undefined,
          role: "pointer" as const,
        })),
        { label: `[${nums.length}]`, value: "end", pointers: ["hi"], role: "muted" },
      ],
      secondaryItems: [{ key: "target", value: String(target), highlight: "active" }],
    },
  });

  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    const val = nums[mid];
    const goRight = val < target;
    if (goRight) lo = mid + 1;
    else hi = mid;

    steps.push({
      stepNumber: stepNum++,
      activeLine: goRight ? 6 : 8,
      variables: {
        mid: String(mid),
        "nums[mid]": String(val),
        target: String(target),
        lo: String(lo),
        hi: String(hi),
      },
      explanation: goRight
        ? {
            uz: `\`nums[${mid}] = ${val} < ${target}\`: qo'yish o'rni \`mid\` dan o'ngda → \`lo = ${lo}\`.`,
            ru: `\`nums[${mid}] = ${val} < ${target}\`: позиция вставки правее \`mid\` → \`lo = ${lo}\`.`,
            en: `\`nums[${mid}] = ${val} < ${target}\`: insertion index must be right of \`mid\` → \`lo = ${lo}\`.`,
          }
        : {
            uz: `\`nums[${mid}] = ${val} >= ${target}\`: \`mid\` nomzod bo'lishi mumkin → \`hi = ${hi}\`.`,
            ru: `\`nums[${mid}] = ${val} >= ${target}\`: \`mid\` может быть ответом → \`hi = ${hi}\`.`,
            en: `\`nums[${mid}] = ${val} >= ${target}\`: \`mid\` is a candidate lower bound → \`hi = ${hi}\`.`,
          },
      state: {
        stageTitle,
        items: [
          ...nums.map((v, idx) => ({
            label: `[${idx}]`,
            value: String(v),
            pointers: [
              ...(idx === lo ? ["lo"] : []),
              ...(idx === mid ? ["mid"] : []),
              ...(idx === hi ? ["hi"] : []),
            ],
            role: (idx === mid ? "active" : idx >= lo && idx < hi ? "pointer" : "muted") as
              | "active"
              | "pointer"
              | "muted",
          })),
          {
            label: `[${nums.length}]`,
            value: "end",
            pointers: [
              ...(lo === nums.length ? ["lo"] : []),
              ...(hi === nums.length ? ["hi"] : []),
            ],
            role: "muted",
          },
        ],
        secondaryItems: [{ key: "target", value: String(target), highlight: "active" }],
      },
    });
  }

  steps.push({
    stepNumber: stepNum++,
    activeLine: 9,
    variables: { lo: String(lo), hi: String(hi), return: String(lo) },
    explanation: {
      uz: `\`lo == hi == ${lo}\`! Tartibni saqlab qo'yish indeksi: \`${lo}\`.`,
      ru: `\`lo == hi == ${lo}\`! Точный индекс вставки: \`${lo}\`.`,
      en: `Converged at \`lo == hi == ${lo}\`! Exact lower-bound insert index is \`${lo}\`.`,
    },
    state: {
      stageTitle,
      items: [
        ...nums.map((v, idx) => ({
          label: `[${idx}]`,
          value: String(v),
          pointers: idx === lo ? ["lo"] : undefined,
          role: (idx === lo ? "match" : "muted") as "match" | "muted",
        })),
        {
          label: `[${nums.length}]`,
          value: "end",
          pointers: lo === nums.length ? ["lo"] : undefined,
          role: lo === nums.length ? "match" : "muted",
        },
      ],
      resultBanner: {
        label: { uz: "Qo'yish indeksi", ru: "Индекс вставки", en: "Insert Index" },
        value: `return ${lo}`,
        tone: "emerald",
      },
    },
  });

  return steps;
}

/* ── 11. Subarray Sum Equals K (Prefix Sum + Frequency Map) ──────────────── */
export function buildSubarraySumKTrace(
  nums: number[],
  k: number
): Array<AlgorithmStep<StepWalkthroughState>> {
  const freq = new Map<number, number>([[0, 1]]);
  const stageTitle: LocalizedText = {
    uz: "Prefiks yig'indi va xesh-jadval (k = " + k + ")",
    ru: "Префиксные суммы и частоты (k = " + k + ")",
    en: "Prefix Sum & Frequency Map (k = " + k + ")",
  };
  const secondaryLabel: LocalizedText = {
    uz: "Prefiks chastotalari (freq)",
    ru: "Частоты префиксов (freq)",
    en: "Prefix Frequency Map (freq)",
  };
  const snapshotFreq = (hitKey?: number, addedKey?: number) =>
    Array.from(freq.entries()).map(([key, val]) => ({
      key: `sum=${key}`,
      value: `×${val}`,
      highlight: (hitKey !== undefined && key === hitKey
        ? "match"
        : addedKey !== undefined && key === addedKey
        ? "active"
        : "memory") as "match" | "active" | "memory",
    }));

  const steps: Array<AlgorithmStep<StepWalkthroughState>> = [];
  let prefix = 0;
  let total = 0;
  let stepNum = 1;

  steps.push({
    stepNumber: stepNum++,
    activeLine: 3,
    variables: { k: String(k), prefix: "0", total: "0", freq: "{0: 1}" },
    explanation: {
      uz: "`freq = {0: 1}` (boshidan boshlanadigan qism massivlar uchun), `prefix = 0` va `total = 0` yaratildi.",
      ru: "Создан `freq = {0: 1}` (для подмассивов от начала), `prefix = 0` и `total = 0`.",
      en: "Initialized `freq = {0: 1}` (accounts for subarrays starting at index 0), `prefix = 0`, `total = 0`.",
    },
    state: {
      stageTitle,
      items: nums.map((v, i) => ({ label: `[${i}]`, value: String(v), role: "default" })),
      secondaryLabel,
      secondaryItems: snapshotFreq(),
    },
  });

  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    prefix += x;
    const need = prefix - k;
    const hits = freq.get(need) ?? 0;
    total += hits;
    freq.set(prefix, (freq.get(prefix) ?? 0) + 1);

    steps.push({
      stepNumber: stepNum++,
      activeLine: hits > 0 ? 6 : 7,
      variables: {
        i: String(i),
        x: String(x),
        prefix: String(prefix),
        "prefix-k": String(need),
        hits: String(hits),
        total: String(total),
      },
      explanation:
        hits > 0
          ? {
              uz: `\`prefix = ${prefix}\`. Kerakli \`prefix - k = ${need}\` jadvalda \`${hits}\` marta bor! \`total = ${total}\`.`,
              ru: `\`prefix = ${prefix}\`. Сумма \`prefix - k = ${need}\` встречалась \`${hits}\` раз(а)! \`total = ${total}\`.`,
              en: `\`prefix = ${prefix}\`. Found \`prefix - k = ${need}\` \`${hits}\` time(s) in \`freq\`! \`total = ${total}\`.`,
            }
          : {
              uz: `\`prefix = ${prefix}\`. \`prefix - k = ${need}\` hali jadvalda yo'q. \`freq[${prefix}]\` yangilandi.`,
              ru: `\`prefix = ${prefix}\`. Суммы \`prefix - k = ${need}\` нет в \`freq\`. Сохраняем \`${prefix}\`.`,
              en: `\`prefix = ${prefix}\`. \`prefix - k = ${need}\` not in \`freq\` yet; recorded \`${prefix}\`.`,
            },
      state: {
        stageTitle,
        items: nums.map((v, idx) => ({
          label: `[${idx}]`,
          value: String(v),
          pointers: idx === i ? ["x"] : undefined,
          role: idx === i ? (hits > 0 ? "match" : "active") : idx < i ? "pointer" : "default",
        })),
        secondaryLabel,
        secondaryItems: [
          { key: "prefix", value: String(prefix), highlight: "active" },
          { key: "total", value: String(total), highlight: "match" },
          ...snapshotFreq(hits > 0 ? need : undefined, prefix),
        ],
      },
    });
  }

  steps.push({
    stepNumber: stepNum++,
    activeLine: 8,
    variables: { return: String(total) },
    explanation: {
      uz: `Yig'indisi \`${k}\` ga teng barcha qism massivlar soni: \`${total}\`.`,
      ru: `Общее количество подмассивов с суммой \`${k}\`: \`${total}\`.`,
      en: `Total subarrays summing to \`${k}\`: \`${total}\`.`,
    },
    state: {
      stageTitle,
      items: nums.map((v, idx) => ({ label: `[${idx}]`, value: String(v), role: "default" })),
      secondaryLabel,
      secondaryItems: snapshotFreq(),
      resultBanner: {
        label: { uz: "Qism massivlar soni", ru: "Число подмассивов", en: "Subarray Count" },
        value: `return ${total}`,
        tone: "emerald",
      },
    },
  });

  return steps;
}
