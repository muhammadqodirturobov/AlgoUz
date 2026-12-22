export const REFERENCE_SOLUTIONS = {
  "sum-of-positives": `
def sum_positives(nums):
    return sum(x for x in nums if x > 0)
`,
  "count-vowels": `
def count_vowels(s):
    vowels = set("aeiouAEIOU")
    return sum(1 for ch in s if ch in vowels)
`,
  "reverse-words-order": `
def reverse_words(s):
    return " ".join(reversed(s.split()))
`,
  "is-palindrome-clean": `
def is_palindrome(s):
    cleaned = [ch.lower() for ch in s if ch.isalnum()]
    return cleaned == cleaned[::-1]
`,
  "first-unique-char": `
from collections import Counter
def first_unique_char(s):
    counts = Counter(s)
    for i, ch in enumerate(s):
        if counts[ch] == 1:
            return i
    return -1
`,
  "two-sum-indices": `
def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
    return []
`,
  "move-zeros-end": `
def move_zeros(nums):
    non_zero = [x for x in nums if x != 0]
    return non_zero + [0] * (len(nums) - len(non_zero))
`,
  "binary-search-index": `
def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
`,
  "climbing-stairs-ways": `
def climb_stairs(n):
    if n <= 2:
        return n
    a, b = 1, 2
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b
`,
  "valid-brackets": `
def is_valid_brackets(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack[-1] != pairs[ch]:
                return False
            stack.pop()
    return len(stack) == 0
`,
  "max-subarray-kadane": `
def max_subarray(nums):
    best = cur = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best
`,
  "longest-unique-substring": `
def longest_unique_substring(s):
    last = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1
        last[ch] = right
        best = max(best, right - left + 1)
    return best
`,
  "merge-overlapping-intervals": `
def merge_intervals(intervals):
    if not intervals:
        return []
    ordered = sorted(intervals, key=lambda iv: (iv[0], iv[1]))
    merged = [list(ordered[0])]
    for start, end in ordered[1:]:
        if start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged
`,
  "coin-change-min": `
def coin_change(coins, amount):
    dp = [amount + 1] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return dp[amount] if dp[amount] <= amount else -1
`,
  "lower-bound-insert": `
def search_insert(nums, target):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo
`,
  "subarray-sum-equals-k": `
from collections import defaultdict
def subarray_sum_k(nums, k):
    freq = defaultdict(int)
    freq[0] = 1
    prefix = 0
    total = 0
    for x in nums:
        prefix += x
        total += freq[prefix - k]
        freq[prefix] += 1
    return total
`,
  "reverse-linked-list": `
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverse_linked_list(values):
    dummy = ListNode()
    tail = dummy
    for v in values:
        tail.next = ListNode(v)
        tail = tail.next
    prev = None
    curr = dummy.next
    while curr:
        next_node = curr.next
        curr.next = prev
        prev = curr
        curr = next_node
    out = []
    while prev:
        out.append(prev.val)
        prev = prev.next
    return out
`,
};

/**
 * Plausible incorrect implementations that MUST be rejected by each problem's test suite.
 */
export const BUGGY_SOLUTIONS = [
  {
    slug: "longest-unique-substring",
    label: "Moves left backward without checking last[ch] >= left (caught by 'abba')",
    code: `
def longest_unique_substring(s):
    last = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        if ch in last:
            left = last[ch] + 1
        last[ch] = right
        best = max(best, right - left + 1)
    return best
`,
  },
  {
    slug: "valid-brackets",
    label: "Forgets to verify stack is empty at end (caught by '(((')",
    code: `
def is_valid_brackets(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in "([{":
            stack.append(ch)
        elif not stack or stack.pop() != pairs[ch]:
            return False
    return True
`,
  },
  {
    slug: "is-palindrome-clean",
    label: "Uses regex \\w which mistakenly treats '_' as alphanumeric (caught by 'ab_a')",
    code: `
import re
def is_palindrome(s):
    cleaned = re.sub(r"[^\\w]", "", s).lower()
    return cleaned == cleaned[::-1]
`,
  },
  {
    slug: "coin-change-min",
    label: "Uses greedy largest-coin-first instead of DP (caught by [1, 3, 4], 6)",
    code: `
def coin_change(coins, amount):
    rem = amount
    count = 0
    for c in sorted(coins, reverse=True):
        take = rem // c
        count += take
        rem -= take * c
    return count if rem == 0 else -1
`,
  },
  {
    slug: "subarray-sum-equals-k",
    label: "Forgets to seed prefix frequency map with {0: 1} (caught by prefix == k)",
    code: `
from collections import defaultdict
def subarray_sum_k(nums, k):
    freq = defaultdict(int)
    prefix = 0
    total = 0
    for x in nums:
        prefix += x
        total += freq[prefix - k]
        freq[prefix] += 1
    return total
`,
  },
  {
    slug: "max-subarray-kadane",
    label: "Initializes best = 0, failing all-negative arrays",
    code: `
def max_subarray(nums):
    best = 0
    cur = 0
    for x in nums:
        cur = max(0, cur + x)
        best = max(best, cur)
    return best
`,
  },
];
