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
  "equilibrium-district-index": `
def find_equilibrium_index(loads):
    total = sum(loads)
    left = 0
    for i, x in enumerate(loads):
        if left == total - left - x:
            return i
        left += x
    return -1
`,
  "daily-temp-peaks": `
def count_strict_peaks(temps):
    peaks = 0
    for i in range(1, len(temps) - 1):
        if temps[i] > temps[i - 1] and temps[i] > temps[i + 1]:
            peaks += 1
    return peaks
`,
  "rotate-shelf-codes": `
def rotate_right(codes, k):
    n = len(codes)
    if n == 0:
        return []
    shift = k % n
    if shift == 0:
        return list(codes)
    return codes[-shift:] + codes[:-shift]
`,
  "missing-parcel-id": `
def find_missing_parcel(ids):
    n = len(ids)
    return n * (n + 1) // 2 - sum(ids)
`,
  "longest-upward-streak": `
def longest_upward_streak(temps):
    if not temps:
        return 0
    cur = best = 1
    for i in range(1, len(temps)):
        if temps[i] > temps[i - 1]:
            cur += 1
            if cur > best:
                best = cur
        else:
            cur = 1
    return best
`,
  "product-except-station": `
def product_except_self(factors):
    n = len(factors)
    out = [1] * n
    left = 1
    for i in range(n):
        out[i] = left
        left *= factors[i]
    right = 1
    for i in range(n - 1, -1, -1):
        out[i] *= right
        right *= factors[i]
    return out
`,
  "spiral-matrix-scan": `
def spiral_scan(grid):
    if not grid or not grid[0]:
        return []
    top, bottom = 0, len(grid) - 1
    left, right = 0, len(grid[0]) - 1
    out = []
    while top <= bottom and left <= right:
        for c in range(left, right + 1):
            out.append(grid[top][c])
        top += 1
        for r in range(top, bottom + 1):
            out.append(grid[r][right])
        right -= 1
        if top <= bottom:
            for c in range(right, left - 1, -1):
                out.append(grid[bottom][c])
            bottom -= 1
        if left <= right:
            for r in range(bottom, top - 1, -1):
                out.append(grid[r][left])
            left += 1
    return out
`,
  "min-jump-platforms": `
def min_jumps(steps):
    n = len(steps)
    if n <= 1:
        return 0
    jumps = 0
    end = 0
    farthest = 0
    for i in range(n - 1):
        if i > farthest:
            return -1
        if i + steps[i] > farthest:
            farthest = i + steps[i]
        if i == end:
            if farthest == i:
                return -1
            jumps += 1
            end = farthest
            if end >= n - 1:
                return jumps
    return jumps if end >= n - 1 else -1
`,
  "first-missing-ticket": `
def first_missing_positive(tickets):
    arr = list(tickets)
    n = len(arr)
    i = 0
    while i < n:
        val = arr[i]
        if 1 <= val <= n and arr[val - 1] != val:
            arr[i], arr[val - 1] = arr[val - 1], arr[i]
        else:
            i += 1
    for i, val in enumerate(arr):
        if val != i + 1:
            return i + 1
    return n + 1
`,
  "run-length-badge-encode": `
def encode_runs(s):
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
    return "".join(parts)
`,
  "check-rotation-password": `
def is_rotation(a, b):
    return len(a) == len(b) and b in (a + a)
`,
  "longest-shared-prefix": `
def longest_shared_prefix(routes):
    if not routes:
        return ""
    first = routes[0]
    for i, ch in enumerate(first):
        for word in routes[1:]:
            if i >= len(word) or word[i] != ch:
                return first[:i]
    return first
`,
  "decode-nested-repeat": `
def decode_schedule(encoded):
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
    return "".join(curr)
`,
  "format-message-lines": `
def wrap_message_lines(text, width):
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
    return lines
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
  {
    slug: "daily-temp-peaks",
    label: "Uses >= instead of strict >, counting flat plateaus as peaks",
    code: `
def count_strict_peaks(temps):
    return sum(
        1 for i in range(1, len(temps) - 1)
        if temps[i] >= temps[i - 1] and temps[i] >= temps[i + 1]
    )
`,
  },
  {
    slug: "check-rotation-password",
    label: "Checks b in (a + a) without verifying equal lengths",
    code: `
def is_rotation(a, b):
    return b in (a + a)
`,
  },
  {
    slug: "decode-nested-repeat",
    label: "Treats repeat count as a single digit (fails on '12[x]')",
    code: `
def decode_schedule(encoded):
    stack = []
    curr = []
    num = 0
    for ch in encoded:
        if ch.isdigit():
            num = int(ch)
        elif ch == "[":
            stack.append((curr, num))
            curr = []
            num = 0
        elif ch == "]":
            prev, k = stack.pop()
            curr = prev + curr * k
        else:
            curr.append(ch)
    return "".join(curr)
`,
  },
  {
    slug: "format-message-lines",
    label: "Forgets the separating space (+1) when checking line width",
    code: `
def wrap_message_lines(text, width):
    words = text.split()
    if not words:
        return []
    lines = []
    cur = words[0]
    for w in words[1:]:
        if len(cur) + len(w) <= width:
            cur = cur + " " + w
        else:
            lines.append(cur)
            cur = w
    lines.append(cur)
    return lines
`,
  },
  {
    slug: "run-length-badge-encode",
    label: "Uses global Counter instead of consecutive runs (fails on 'ABA')",
    code: `
from collections import Counter
def encode_runs(s):
    return "".join(f"{ch}{cnt}" for ch, cnt in Counter(s).items())
`,
  },
];
