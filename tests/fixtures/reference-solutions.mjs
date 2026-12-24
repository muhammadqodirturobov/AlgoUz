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
  "second-largest-distinct": `
def find_second_largest(scores):
    first = None
    second = None
    for x in scores:
        if first is None or x > first:
            second = first
            first = x
        elif x != first and (second is None or x > second):
            second = x
    return second
`,
  "majority-vote-candidate": `
def majority_candidate(votes):
    candidate = None
    count = 0
    for x in votes:
        if count == 0:
            candidate = x
        count += 1 if x == candidate else -1
    return candidate
`,
  "max-single-trade-profit": `
def max_trade_profit(prices):
    if not prices:
        return 0
    min_price = prices[0]
    best = 0
    for p in prices[1:]:
        if p - min_price > best:
            best = p - min_price
        if p < min_price:
            min_price = p
    return best
`,
  "merge-sorted-ledgers": `
def merge_sorted_ledgers(a, b):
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
    return out
`,
  "rotate-grid-clockwise": `
def rotate_grid_90(matrix):
    n = len(matrix)
    if n == 0:
        return []
    return [[matrix[n - 1 - r][c] for r in range(n)] for c in range(n)]
`,
  "next-lex-arrangement": `
def next_arrangement(nums):
    arr = list(nums)
    n = len(arr)
    i = n - 2
    while i >= 0 and arr[i] >= arr[i + 1]:
        i -= 1
    if i >= 0:
        j = n - 1
        while arr[j] <= arr[i]:
            j -= 1
        arr[i], arr[j] = arr[j], arr[i]
    left, right = i + 1, n - 1
    while left < right:
        arr[left], arr[right] = arr[right], arr[left]
        left += 1
        right -= 1
    return arr
`,
  "insert-maintenance-window": `
def insert_interval(intervals, new_interval):
    out = []
    ns, ne = new_interval
    i = 0
    n = len(intervals)
    while i < n and intervals[i][1] < ns:
        out.append(list(intervals[i]))
        i += 1
    while i < n and intervals[i][0] <= ne:
        ns = min(ns, intervals[i][0])
        ne = max(ne, intervals[i][1])
        i += 1
    out.append([ns, ne])
    while i < n:
        out.append(list(intervals[i]))
        i += 1
    return out
`,
  "minimum-platform-peaks": `
def min_station_platforms(arrivals, departures):
    arr = sorted(arrivals)
    dep = sorted(departures)
    i = j = 0
    cur = best = 0
    n = len(arr)
    while i < n:
        if arr[i] <= dep[j]:
            cur += 1
            if cur > best:
                best = cur
            i += 1
        else:
            cur -= 1
            j += 1
    return best
`,
  "max-circular-gain": `
def max_circular_subarray(nums):
    total = nums[0]
    cur_max = max_sum = nums[0]
    cur_min = min_sum = nums[0]
    for x in nums[1:]:
        total += x
        cur_max = max(x, cur_max + x)
        max_sum = max(max_sum, cur_max)
        cur_min = min(x, cur_min + x)
        min_sum = min(min_sum, cur_min)
    if max_sum < 0:
        return max_sum
    return max(max_sum, total - min_sum)
`,
  "check-subsequence-code": `
def is_subsequence(small, full):
    i = 0
    n = len(small)
    if n == 0:
        return True
    for ch in full:
        if ch == small[i]:
            i += 1
            if i == n:
                return True
    return False
`,
  "isomorphic-cipher-check": `
def are_isomorphic(a, b):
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
    return True
`,
  "count-palindromic-slices": `
def count_palindromes(s):
    n = len(s)
    total = 0
    for i in range(n):
        for l, r in ((i, i), (i, i + 1)):
            while l >= 0 and r < n and s[l] == s[r]:
                total += 1
                l -= 1
                r += 1
    return total
`,
  "compare-version-tags": `
def compare_versions(v1, v2):
    a = [int(x) for x in v1.split(".")]
    b = [int(x) for x in v2.split(".")]
    m = max(len(a), len(b))
    for i in range(m):
        x = a[i] if i < len(a) else 0
        y = b[i] if i < len(b) else 0
        if x < y:
            return -1
        if x > y:
            return 1
    return 0
`,
  "smallest-window-covering": `
from collections import Counter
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
    return "" if best_len > len(text) else text[best_l:best_l + best_len]
`,
  "check-anagram-pair": `
from collections import Counter
def are_anagrams(a, b):
    return len(a) == len(b) and Counter(a) == Counter(b)
`,
  "has-duplicate-ticket": `
def has_duplicate_ticket(tickets):
    seen = set()
    for x in tickets:
        if x in seen:
            return True
        seen.add(x)
    return False
`,
  "shared-unique-elements": `
def shared_unique(a, b):
    return sorted(set(a) & set(b))
`,
  "single-unpaired-badge": `
def find_single_badge(badges):
    acc = 0
    for x in badges:
        acc ^= x
    return acc
`,
  "longest-consecutive-run": `
def longest_consecutive(nums):
    num_set = set(nums)
    best = 0
    for x in num_set:
        if x - 1 not in num_set:
            y = x
            while y in num_set:
                y += 1
            if y - x > best:
                best = y - x
    return best
`,
  "longest-balanced-binary": `
def max_balanced_length(bits):
    first = {0: -1}
    bal = 0
    best = 0
    for i, b in enumerate(bits):
        bal += 1 if b == 1 else -1
        if bal in first:
            if i - first[bal] > best:
                best = i - first[bal]
        else:
            first[bal] = i
    return best
`,
  "group-anagram-counts": `
from collections import defaultdict
def max_anagram_group_size(words):
    if not words:
        return 0
    groups = defaultdict(int)
    base = ord("a")
    for w in words:
        counts = [0] * 26
        for ch in w:
            counts[ord(ch) - base] += 1
        groups[tuple(counts)] += 1
    return max(groups.values())
`,
  "count-k-diff-pairs": `
from collections import Counter
def count_distinct_k_diff_pairs(nums, k):
    if k < 0:
        return 0
    freq = Counter(nums)
    count = 0
    for x, cnt in freq.items():
        if k == 0:
            if cnt >= 2:
                count += 1
        elif x + k in freq:
            count += 1
    return count
`,
  "count-zero-sum-quads": `
from collections import Counter
def count_four_sum_zero(a, b, c, d):
    ab_sums = Counter(x + y for x in a for y in b)
    total = 0
    for z in c:
        for w in d:
            total += ab_sums.get(-(z + w), 0)
    return total
`,
  "sorted-pair-target": `
def sorted_two_sum(nums, target):
    left, right = 0, len(nums) - 1
    while left < right:
        s = nums[left] + nums[right]
        if s == target:
            return [left, right]
        if s < target:
            left += 1
        else:
            right -= 1
    return []
`,
  "deduplicate-sorted-length": `
def unique_sorted_count(nums):
    if not nums:
        return 0
    write = 0
    for read in range(1, len(nums)):
        if nums[read] != nums[read - 1]:
            write += 1
    return write + 1
`,
  "sorted-squares-array": `
def sorted_squares(nums):
    n = len(nums)
    out = [0] * n
    left, right = 0, n - 1
    pos = n - 1
    while left <= right:
        ls = nums[left] * nums[left]
        rs = nums[right] * nums[right]
        if ls >= rs:
            out[pos] = ls
            left += 1
        else:
            out[pos] = rs
            right -= 1
        pos -= 1
    return out
`,
  "max-water-basin": `
def max_water_area(heights):
    left, right = 0, len(heights) - 1
    best = 0
    while left < right:
        h = heights[left] if heights[left] < heights[right] else heights[right]
        area = h * (right - left)
        if area > best:
            best = area
        if heights[left] < heights[right]:
            left += 1
        else:
            right -= 1
    return best
`,
  "partition-three-colors": `
def sort_three_zones(codes):
    arr = list(codes)
    low = mid = 0
    high = len(arr) - 1
    while mid <= high:
        if arr[mid] == 0:
            arr[low], arr[mid] = arr[mid], arr[low]
            low += 1
            mid += 1
        elif arr[mid] == 1:
            mid += 1
        else:
            arr[mid], arr[high] = arr[high], arr[mid]
            high -= 1
    return arr
`,
  "count-unique-triplets-zero": `
def three_sum_zero_triplets(nums):
    arr = sorted(nums)
    n = len(arr)
    out = []
    for i in range(n - 2):
        if arr[i] > 0:
            break
        if i > 0 and arr[i] == arr[i - 1]:
            continue
        left, right = i + 1, n - 1
        while left < right:
            s = arr[i] + arr[left] + arr[right]
            if s < 0:
                left += 1
            elif s > 0:
                right -= 1
            else:
                out.append([arr[i], arr[left], arr[right]])
                left += 1
                right -= 1
                while left < right and arr[left] == arr[left - 1]:
                    left += 1
                while left < right and arr[right] == arr[right + 1]:
                    right -= 1
    return out
`,
  "rainwater-trapped-units": `
def trap_rainwater(heights):
    if len(heights) < 3:
        return 0
    left, right = 0, len(heights) - 1
    lmax = rmax = water = 0
    while left < right:
        if heights[left] <= heights[right]:
            if heights[left] >= lmax:
                lmax = heights[left]
            else:
                water += lmax - heights[left]
            left += 1
        else:
            if heights[right] >= rmax:
                rmax = heights[right]
            else:
                water += rmax - heights[right]
            right -= 1
    return water
`,
  "closest-triplet-sum": `
def three_sum_closest_val(nums, target):
    arr = sorted(nums)
    n = len(arr)
    best = arr[0] + arr[1] + arr[2]
    for i in range(n - 2):
        left, right = i + 1, n - 1
        while left < right:
            s = arr[i] + arr[left] + arr[right]
            if s == target:
                return target
            if (abs(s - target), s) < (abs(best - target), best):
                best = s
            if s < target:
                left += 1
            else:
                right -= 1
    return best
`,
  "max-window-sum-k": `
def max_sum_window(nums, k):
    if k <= 0 or k > len(nums):
        return 0
    cur = best = sum(nums[:k])
    for i in range(k, len(nums)):
        cur += nums[i] - nums[i - k]
        if cur > best:
            best = cur
    return best
`,
  "count-threshold-windows": `
def count_avg_at_least(nums, k, threshold):
    if k <= 0 or k > len(nums):
        return 0
    target = threshold * k
    cur = sum(nums[:k])
    count = 1 if cur >= target else 0
    for i in range(k, len(nums)):
        cur += nums[i] - nums[i - k]
        if cur >= target:
            count += 1
    return count
`,
  "max-vowels-in-window": `
def max_vowels_window(s, k):
    if k <= 0 or k > len(s):
        return 0
    vowels = set("aeiouAEIOU")
    cur = best = sum(1 for ch in s[:k] if ch in vowels)
    for i in range(k, len(s)):
        if s[i] in vowels:
            cur += 1
        if s[i - k] in vowels:
            cur -= 1
        if cur > best:
            best = cur
            if best == k:
                return best
    return best
`,
  "min-subarray-sum-ge": `
def min_length_subarray_sum(nums, target):
    left = cur = 0
    n = len(nums)
    best = n + 1
    for right, x in enumerate(nums):
        cur += x
        while cur >= target:
            if right - left + 1 < best:
                best = right - left + 1
            cur -= nums[left]
            left += 1
    return 0 if best > n else best
`,
  "max-consecutive-ones-flips": `
def longest_ones_with_flips(bits, k):
    left = zeros = best = 0
    for right, b in enumerate(bits):
        if b == 0:
            zeros += 1
        while zeros > k:
            if bits[left] == 0:
                zeros -= 1
            left += 1
        if right - left + 1 > best:
            best = right - left + 1
    return best
`,
  "longest-k-distinct-chars": `
def longest_k_distinct(s, k):
    if k <= 0 or not s:
        return 0
    freq = {}
    left = best = 0
    for right, ch in enumerate(s):
        freq[ch] = freq.get(ch, 0) + 1
        while len(freq) > k:
            lch = s[left]
            freq[lch] -= 1
            if freq[lch] == 0:
                del freq[lch]
            left += 1
        if right - left + 1 > best:
            best = right - left + 1
    return best
`,
  "has-anagram-window": `
def contains_permutation(pattern, text):
    m, n = len(pattern), len(text)
    if m == 0:
        return True
    if m > n:
        return False
    need = [0] * 26
    win = [0] * 26
    base = ord("a")
    for i in range(m):
        need[ord(pattern[i]) - base] += 1
        win[ord(text[i]) - base] += 1
    if need == win:
        return True
    for i in range(m, n):
        win[ord(text[i]) - base] += 1
        win[ord(text[i - m]) - base] -= 1
        if need == win:
            return True
    return False
`,
  "sliding-window-maximums": `
from collections import deque
def window_maximums(nums, k):
    if k <= 0 or k > len(nums):
        return []
    dq = deque()
    out = []
    for i, x in enumerate(nums):
        while dq and dq[0] <= i - k:
            dq.popleft()
        while dq and nums[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            out.append(nums[dq[0]])
    return out
`,
  "subarrays-exactly-k-distinct": `
def count_exact_k_distinct(nums, k):
    if k <= 0 or not nums:
        return 0
    def at_most(limit):
        freq = {}
        left = total = 0
        for right, x in enumerate(nums):
            freq[x] = freq.get(x, 0) + 1
            while len(freq) > limit:
                lx = nums[left]
                freq[lx] -= 1
                if freq[lx] == 0:
                    del freq[lx]
                left += 1
            total += right - left + 1
        return total
    return at_most(k) - at_most(k - 1)
`,
  "first-last-target-span": `
def find_target_span(nums, target):
    def lower_bound(val):
        lo, hi = 0, len(nums)
        while lo < hi:
            mid = (lo + hi) // 2
            if nums[mid] < val:
                lo = mid + 1
            else:
                hi = mid
        return lo
    left = lower_bound(target)
    if left == len(nums) or nums[left] != target:
        return [-1, -1]
    return [left, lower_bound(target + 1) - 1]
`,
  "integer-floor-sqrt": `
def floor_sqrt(n):
    lo, hi, ans = 0, n, 0
    while lo <= hi:
        mid = (lo + hi) // 2
        if mid * mid <= n:
            ans = mid
            lo = mid + 1
        else:
            hi = mid - 1
    return ans
`,
  "smallest-char-above": `
def next_letter_wrap(letters, target):
    lo, hi = 0, len(letters)
    while lo < hi:
        mid = (lo + hi) // 2
        if letters[mid] <= target:
            lo = mid + 1
        else:
            hi = mid
    return letters[lo % len(letters)]
`,
  "rotated-array-search": `
def search_rotated(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1
`,
  "mountain-ridge-peak": `
def find_mountain_peak(heights):
    if len(heights) < 3:
        return -1
    lo, hi = 0, len(heights) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if heights[mid] < heights[mid + 1]:
            lo = mid + 1
        else:
            hi = mid
    return lo
`,
  "min-shipping-capacity": `
def min_daily_capacity(weights, days):
    if not weights:
        return 0
    lo, hi = max(weights), sum(weights)
    while lo < hi:
        mid = (lo + hi) // 2
        used, cur = 1, 0
        for w in weights:
            if cur + w > mid:
                used += 1
                cur = 0
            cur += w
        if used <= days:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
  "kth-smallest-matrix-val": `
def kth_in_sorted_matrix(matrix, k):
    n = len(matrix)
    lo, hi = matrix[0][0], matrix[-1][-1]
    def count_le(val):
        r, c, total = n - 1, 0, 0
        while r >= 0 and c < n:
            if matrix[r][c] <= val:
                total += r + 1
                c += 1
            else:
                r -= 1
        return total
    while lo < hi:
        mid = (lo + hi) // 2
        if count_le(mid) >= k:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
  "median-two-sorted-arrays": `
def find_sorted_median(a, b):
    if len(a) > len(b):
        a, b = b, a
    m, n = len(a), len(b)
    half = (m + n + 1) // 2
    lo, hi = 0, m
    inf = float("inf")
    while lo <= hi:
        i = (lo + hi) // 2
        j = half - i
        a_left = a[i - 1] if i > 0 else -inf
        a_right = a[i] if i < m else inf
        b_left = b[j - 1] if j > 0 else -inf
        b_right = b[j] if j < n else inf
        if a_left <= b_right and b_left <= a_right:
            if (m + n) % 2 == 1:
                return float(max(a_left, b_left))
            return (max(a_left, b_left) + min(a_right, b_right)) / 2.0
        if a_left > b_right:
            hi = i - 1
        else:
            lo = i + 1
    return 0.0
`,
  "remove-adjacent-dupes": `
def collapse_adjacent_pairs(s):
    stack = []
    for ch in s:
        if stack and stack[-1] == ch:
            stack.pop()
        else:
            stack.append(ch)
    return "".join(stack)
`,
  "min-stack-queries": `
def run_min_stack(ops):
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
    return out
`,
  "eval-postfix-rpn": `
def evaluate_rpn(tokens):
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
    return stack[0]
`,
  "recent-pings-counter": `
from collections import deque
def count_recent_events(timestamps, window):
    dq = deque()
    ans = []
    for t in timestamps:
        dq.append(t)
        cutoff = t - window
        while dq and dq[0] < cutoff:
            dq.popleft()
        ans.append(len(dq))
    return ans
`,
  "warmer-day-wait": `
def days_until_warmer(temps):
    ans = [0] * len(temps)
    stack = []
    for i, t in enumerate(temps):
        while stack and t > temps[stack[-1]]:
            prev = stack.pop()
            ans[prev] = i - prev
        stack.append(i)
    return ans
`,
  "asteroid-row-collisions": `
def resolve_collisions(masses):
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
    return stack
`,
  "simplify-unix-route": `
def normalize_unix_path(path):
    stack = []
    for part in path.split("/"):
        if part == "" or part == ".":
            continue
        if part == "..":
            if stack:
                stack.pop()
        else:
            stack.append(part)
    return "/" + "/".join(stack)
`,
  "largest-bar-rectangle": `
def max_histogram_area(heights):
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
    return best
`,
  "calculate-infix-expr": `
def evaluate_infix(expr):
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
    return sum(stack)
`,
  "middle-node-value": `
class ListNode:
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
    return slow.val
`,
  "merge-two-sorted-lists": `
def merge_sorted_lists(a, b):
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
    return out
`,
  "dedupe-sorted-list-nodes": `
def remove_sorted_dupes(values):
    out = []
    for v in values:
        if not out or out[-1] != v:
            out.append(v)
    return out
`,
  "remove-nth-from-tail": `
class ListNode:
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
    return out
`,
  "detect-cycle-entry": `
class ListNode:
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
    return -1
`,
  "add-reversed-digit-lists": `
def add_digit_lists(a, b):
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
    return out
`,
  "reorder-list-zip": `
class ListNode:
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
    return out
`,
  "reverse-nodes-in-k-groups": `
class ListNode:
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
        group_prev = tmp
`,
  "merge-k-sorted-lists": `
import heapq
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
    return out
`,
  "tree-max-depth": `
from collections import deque
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val; self.left = left; self.right = right
def _bt(level):
    if not level or level[0] is None: return None
    root = TreeNode(level[0]); q = deque([root]); i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i]); q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i]); q.append(node.right)
        i += 1
    return root
def max_tree_depth(level):
    root = _bt(level)
    if not root: return 0
    q = deque([root]); d = 0
    while q:
        d += 1
        for _ in range(len(q)):
            n = q.popleft()
            if n.left: q.append(n.left)
            if n.right: q.append(n.right)
    return d
`,
  "invert-binary-tree": `
from collections import deque
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val; self.left = left; self.right = right
def _bt(level):
    if not level or level[0] is None: return None
    root = TreeNode(level[0]); q = deque([root]); i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i]); q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i]); q.append(node.right)
        i += 1
    return root
def _tl(root):
    if not root: return []
    out, q = [], deque([root])
    while q:
        n = q.popleft()
        if n is None: out.append(None)
        else: out.append(n.val); q.append(n.left); q.append(n.right)
    while out and out[-1] is None: out.pop()
    return out
def invert_tree(level):
    root = _bt(level)
    if not root: return []
    q = deque([root])
    while q:
        n = q.popleft()
        n.left, n.right = n.right, n.left
        if n.left: q.append(n.left)
        if n.right: q.append(n.right)
    return _tl(root)
`,
  "identical-trees-check": `
from collections import deque
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val; self.left = left; self.right = right
def _bt(level):
    if not level or level[0] is None: return None
    root = TreeNode(level[0]); q = deque([root]); i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i]); q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i]); q.append(node.right)
        i += 1
    return root
def are_trees_equal(a, b):
    q = deque([(_bt(a), _bt(b))])
    while q:
        p, r = q.popleft()
        if not p and not r: continue
        if not p or not r or p.val != r.val: return False
        q.append((p.left, r.left)); q.append((p.right, r.right))
    return True
`,
  "root-to-leaf-path-sum": `
from collections import deque
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val; self.left = left; self.right = right
def _bt(level):
    if not level or level[0] is None: return None
    root = TreeNode(level[0]); q = deque([root]); i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i]); q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i]); q.append(node.right)
        i += 1
    return root
def has_path_sum(level, target):
    def dfs(n, rem):
        if not n: return False
        rem -= n.val
        if not n.left and not n.right: return rem == 0
        return dfs(n.left, rem) or dfs(n.right, rem)
    return dfs(_bt(level), target)
`,
  "diameter-binary-tree": `
from collections import deque
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val; self.left = left; self.right = right
def _bt(level):
    if not level or level[0] is None: return None
    root = TreeNode(level[0]); q = deque([root]); i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i]); q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i]); q.append(node.right)
        i += 1
    return root
def binary_tree_diameter(level):
    best = 0
    def dfs(n):
        nonlocal best
        if not n: return 0
        l, r = dfs(n.left), dfs(n.right)
        if l + r > best: best = l + r
        return 1 + max(l, r)
    dfs(_bt(level))
    return best
`,
  "level-order-rows": `
from collections import deque
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val; self.left = left; self.right = right
def _bt(level):
    if not level or level[0] is None: return None
    root = TreeNode(level[0]); q = deque([root]); i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i]); q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i]); q.append(node.right)
        i += 1
    return root
def level_order_groups(level):
    root = _bt(level)
    if not root: return []
    q = deque([root]); rows = []
    while q:
        row = []
        for _ in range(len(q)):
            n = q.popleft(); row.append(n.val)
            if n.left: q.append(n.left)
            if n.right: q.append(n.right)
        rows.append(row)
    return rows
`,
  "right-side-view-nodes": `
from collections import deque
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val; self.left = left; self.right = right
def _bt(level):
    if not level or level[0] is None: return None
    root = TreeNode(level[0]); q = deque([root]); i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i]); q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i]); q.append(node.right)
        i += 1
    return root
def right_side_view(level):
    root = _bt(level)
    if not root: return []
    q = deque([root]); out = []
    while q:
        sz = len(q)
        for i in range(sz):
            n = q.popleft()
            if i == sz - 1: out.append(n.val)
            if n.left: q.append(n.left)
            if n.right: q.append(n.right)
    return out
`,
  "validate-bst-bounds": `
from collections import deque
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val; self.left = left; self.right = right
def _bt(level):
    if not level or level[0] is None: return None
    root = TreeNode(level[0]); q = deque([root]); i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i]); q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i]); q.append(node.right)
        i += 1
    return root
def is_valid_bst(level):
    def check(n, lo, hi):
        if not n: return True
        if not (lo < n.val < hi): return False
        return check(n.left, lo, n.val) and check(n.right, n.val, hi)
    return check(_bt(level), float("-inf"), float("inf"))
`,
  "kth-smallest-in-bst": `
from collections import deque
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val; self.left = left; self.right = right
def _bt(level):
    if not level or level[0] is None: return None
    root = TreeNode(level[0]); q = deque([root]); i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i]); q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i]); q.append(node.right)
        i += 1
    return root
def kth_smallest_bst(level, k):
    st = []; cur = _bt(level)
    while st or cur:
        while cur: st.append(cur); cur = cur.left
        cur = st.pop(); k -= 1
        if k == 0: return cur.val
        cur = cur.right
    return -1
`,
  "bst-lowest-common-ancestor": `
from collections import deque
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val; self.left = left; self.right = right
def _bt(level):
    if not level or level[0] is None: return None
    root = TreeNode(level[0]); q = deque([root]); i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i]); q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i]); q.append(node.right)
        i += 1
    return root
def bst_lca_value(level, p, q):
    cur = _bt(level)
    while cur:
        if p < cur.val and q < cur.val: cur = cur.left
        elif p > cur.val and q > cur.val: cur = cur.right
        else: return cur.val
    return -1
`,
  "count-good-path-nodes": `
from collections import deque
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val; self.left = left; self.right = right
def _bt(level):
    if not level or level[0] is None: return None
    root = TreeNode(level[0]); q = deque([root]); i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i]); q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i]); q.append(node.right)
        i += 1
    return root
def count_visible_nodes(level):
    root = _bt(level)
    if not root: return 0
    def dfs(n, mx):
        if not n: return 0
        good = 1 if n.val >= mx else 0
        nxt = max(mx, n.val)
        return good + dfs(n.left, nxt) + dfs(n.right, nxt)
    return dfs(root, root.val)
`,
  "max-tree-path-sum": `
from collections import deque
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val; self.left = left; self.right = right
def _bt(level):
    if not level or level[0] is None: return None
    root = TreeNode(level[0]); q = deque([root]); i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i]); q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i]); q.append(node.right)
        i += 1
    return root
def max_path_sum(level):
    best = float("-inf")
    def dfs(n):
        nonlocal best
        if not n: return 0
        lg = max(0, dfs(n.left)); rg = max(0, dfs(n.right))
        best = max(best, n.val + lg + rg)
        return n.val + max(lg, rg)
    dfs(_bt(level))
    return best
`,
  "construct-from-preorder-inorder": `
from collections import deque
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val; self.left = left; self.right = right
def _tl(root):
    if not root: return []
    out, q = [], deque([root])
    while q:
        n = q.popleft()
        if n is None: out.append(None)
        else: out.append(n.val); q.append(n.left); q.append(n.right)
    while out and out[-1] is None: out.pop()
    return out
def build_tree_level(preorder, inorder):
    pos = {v: i for i, v in enumerate(inorder)}; pi = 0
    def build(lo, hi):
        nonlocal pi
        if lo > hi: return None
        v = preorder[pi]; pi += 1
        mid = pos[v]
        node = TreeNode(v)
        node.left = build(lo, mid - 1)
        node.right = build(mid + 1, hi)
        return node
    return _tl(build(0, len(inorder) - 1))
`,
  "binary-tree-cameras": `
from collections import deque
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val; self.left = left; self.right = right
def _bt(level):
    if not level or level[0] is None: return None
    root = TreeNode(level[0]); q = deque([root]); i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i]); q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i]); q.append(node.right)
        i += 1
    return root
def min_tree_cameras(level):
    cams = 0
    def dfs(n):
        nonlocal cams
        if not n: return 2
        ls, rs = dfs(n.left), dfs(n.right)
        if ls == 0 or rs == 0: cams += 1; return 1
        if ls == 1 or rs == 1: return 2
        return 0
    rs = dfs(_bt(level))
    return cams + (1 if rs == 0 else 0)
`,
  "last-stone-survivor": `
import heapq
def last_stone_weight(stones):
    heap = [-s for s in stones]
    heapq.heapify(heap)
    while len(heap) > 1:
        y = -heapq.heappop(heap)
        x = -heapq.heappop(heap)
        if y > x:
            heapq.heappush(heap, -(y - x))
    return -heap[0] if heap else 0
`,
  "kth-largest-in-stream": `
import heapq
def kth_largest_stream(k, initial, adds):
    heap = list(initial)
    heapq.heapify(heap)
    while len(heap) > k:
        heapq.heappop(heap)
    out = []
    for x in adds:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
        out.append(heap[0])
    return out
`,
  "kth-largest-element": `
import heapq
def find_kth_largest(nums, k):
    heap = nums[:k]
    heapq.heapify(heap)
    for x in nums[k:]:
        if x > heap[0]:
            heapq.heappushpop(heap, x)
    return heap[0]
`,
  "top-k-frequent-items": `
from collections import Counter
import heapq
def top_k_frequent(nums, k):
    heap = []
    for val, cnt in Counter(nums).items():
        heapq.heappush(heap, (cnt, val))
        if len(heap) > k:
            heapq.heappop(heap)
    return sorted(val for _, val in heap)
`,
  "k-closest-origin-points": `
import heapq
def k_closest_points(points, k):
    if k <= 0:
        return []
    heap = []
    for x, y in points:
        d2 = x * x + y * y
        heapq.heappush(heap, (-d2, -x, -y, x, y))
        if len(heap) > k:
            heapq.heappop(heap)
    res = [[x, y] for _, _, _, x, y in heap]
    res.sort(key=lambda p: (p[0] * p[0] + p[1] * p[1], p[0], p[1]))
    return res
`,
  "task-cooldown-scheduler": `
from collections import Counter, deque
import heapq
def min_scheduler_time(tasks, cooldown):
    if not tasks:
        return 0
    heap = [-cnt for cnt in Counter(tasks).values()]
    heapq.heapify(heap)
    queue = deque()
    time = 0
    while heap or queue:
        time += 1
        if heap:
            rem = 1 + heapq.heappop(heap)
            if rem < 0:
                queue.append((rem, time + cooldown))
        if queue and queue[0][1] == time:
            heapq.heappush(heap, queue.popleft()[0])
    return time
`,
  "running-stream-medians": `
import heapq
def stream_medians(nums):
    low, high = [], []
    out = []
    for x in nums:
        heapq.heappush(low, -x)
        heapq.heappush(high, -heapq.heappop(low))
        if len(high) > len(low):
            heapq.heappush(low, -heapq.heappop(high))
        if len(low) > len(high):
            out.append(float(-low[0]))
        else:
            out.append((-low[0] + high[0]) / 2.0)
    return out
`,
  "ipo-max-capital": `
import heapq
def maximize_capital(k, start_cap, profits, capital):
    projects = sorted(zip(capital, profits))
    n = len(projects); idx = 0; cap = start_cap; heap = []
    for _ in range(k):
        while idx < n and projects[idx][0] <= cap:
            heapq.heappush(heap, -projects[idx][1])
            idx += 1
        if not heap:
            break
        cap += -heapq.heappop(heap)
    return cap
`,
  "find-town-judge": `
def find_town_trust_node(n, trust):
    score = [0] * (n + 1)
    for a, b in trust:
        score[a] -= 1
        score[b] += 1
    for p in range(1, n + 1):
        if score[p] == n - 1:
            return p
    return -1
`,
  "valid-graph-path": `
from collections import deque
def has_graph_path(n, edges, src, dst):
    if src == dst:
        return True
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    seen = {src}
    q = deque([src])
    while q:
        u = q.popleft()
        for v in adj[u]:
            if v == dst:
                return True
            if v not in seen:
                seen.add(v)
                q.append(v)
    return False
`,
  "flood-fill-canvas": `
from collections import deque
def flood_fill_grid(grid, sr, sc, color):
    res = [row[:] for row in grid]
    orig = res[sr][sc]
    if orig == color:
        return res
    R, C = len(res), len(res[0])
    res[sr][sc] = color
    q = deque([(sr, sc)])
    while q:
        r, c = q.popleft()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < R and 0 <= nc < C and res[nr][nc] == orig:
                res[nr][nc] = color
                q.append((nr, nc))
    return res
`,
  "island-count-grid": `
from collections import deque
def count_islands(grid):
    if not grid or not grid[0]:
        return 0
    g = [row[:] for row in grid]
    R, C = len(g), len(g[0])
    cnt = 0
    for r in range(R):
        for c in range(C):
            if g[r][c] == 1:
                cnt += 1
                g[r][c] = 0
                q = deque([(r, c)])
                while q:
                    cr, cc = q.popleft()
                    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        nr, nc = cr + dr, cc + dc
                        if 0 <= nr < R and 0 <= nc < C and g[nr][nc] == 1:
                            g[nr][nc] = 0
                            q.append((nr, nc))
    return cnt
`,
  "connected-components-count": `
def count_components(n, edges):
    parent = list(range(n)); rank = [0] * n
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]; x = parent[x]
        return x
    comps = n
    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru != rv:
            if rank[ru] < rank[rv]: ru, rv = rv, ru
            parent[rv] = ru
            if rank[ru] == rank[rv]: rank[ru] += 1
            comps -= 1
    return comps
`,
  "max-island-area": `
from collections import deque
def max_island_area(grid):
    if not grid or not grid[0]:
        return 0
    g = [row[:] for row in grid]
    R, C = len(g), len(g[0])
    best = 0
    for r in range(R):
        for c in range(C):
            if g[r][c] == 1:
                g[r][c] = 0; area = 0; q = deque([(r, c)])
                while q:
                    cr, cc = q.popleft(); area += 1
                    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        nr, nc = cr + dr, cc + dc
                        if 0 <= nr < R and 0 <= nc < C and g[nr][nc] == 1:
                            g[nr][nc] = 0; q.append((nr, nc))
                best = max(best, area)
    return best
`,
  "rotting-oranges-time": `
from collections import deque
def minutes_to_rot(grid):
    g = [row[:] for row in grid]
    R, C = len(g), len(g[0])
    q = deque(); fresh = 0
    for r in range(R):
        for c in range(C):
            if g[r][c] == 2: q.append((r, c))
            elif g[r][c] == 1: fresh += 1
    mins = 0
    while q and fresh > 0:
        mins += 1
        for _ in range(len(q)):
            r, c = q.popleft()
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < R and 0 <= nc < C and g[nr][nc] == 1:
                    g[nr][nc] = 2; fresh -= 1; q.append((nr, nc))
    return mins if fresh == 0 else -1
`,
  "course-schedule-check": `
from collections import deque
def can_finish_courses(n, prereqs):
    adj = [[] for _ in range(n)]; indeg = [0] * n
    for c, pre in prereqs:
        adj[pre].append(c); indeg[c] += 1
    q = deque([i for i in range(n) if indeg[i] == 0]); taken = 0
    while q:
        u = q.popleft(); taken += 1
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0: q.append(v)
    return taken == n
`,
  "course-order-kahn": `
import heapq
def find_course_order(n, prereqs):
    adj = [[] for _ in range(n)]; indeg = [0] * n
    for c, pre in prereqs:
        adj[pre].append(c); indeg[c] += 1
    heap = [i for i in range(n) if indeg[i] == 0]
    heapq.heapify(heap); order = []
    while heap:
        u = heapq.heappop(heap); order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0: heapq.heappush(heap, v)
    return order if len(order) == n else []
`,
  "bipartite-graph-check": `
from collections import deque
def is_bipartite(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v); adj[v].append(u)
    color = [-1] * n
    for i in range(n):
        if color[i] != -1: continue
        color[i] = 0; q = deque([i])
        while q:
            u = q.popleft()
            for v in adj[u]:
                if color[v] == color[u]: return False
                if color[v] == -1: color[v] = 1 - color[u]; q.append(v)
    return True
`,
  "redundant-edge-dsu": `
def find_redundant_edge(n, edges):
    parent = list(range(n + 1)); rank = [0] * (n + 1)
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]; x = parent[x]
        return x
    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru == rv: return [u, v]
        if rank[ru] < rank[rv]: ru, rv = rv, ru
        parent[rv] = ru
        if rank[ru] == rank[rv]: rank[ru] += 1
    return []
`,
  "network-delay-dijkstra": `
import heapq
def network_delay_time(n, times, src):
    adj = [[] for _ in range(n + 1)]
    for u, v, w in times:
        adj[u].append((v, w))
    inf = float("inf"); dist = [inf] * (n + 1); dist[src] = 0
    heap = [(0, src)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]: continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w; heapq.heappush(heap, (d + w, v))
    ans = max(dist[1:])
    return -1 if ans == inf else ans
`,
  "cheapest-flights-k-stops": `
def cheapest_flight_price(n, flights, src, dst, k):
    inf = float("inf"); dist = [inf] * n; dist[src] = 0
    for _ in range(k + 1):
        nxt = dist[:]
        for u, v, w in flights:
            if dist[u] != inf and dist[u] + w < nxt[v]:
                nxt[v] = dist[u] + w
        dist = nxt
    return -1 if dist[dst] == inf else dist[dst]
`,
  "mst-minimum-cable-cost": `
def min_spanning_cost(n, edges):
    parent = list(range(n)); rank = [0] * n
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]; x = parent[x]
        return x
    total = used = 0
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        ru, rv = find(u), find(v)
        if ru != rv:
            if rank[ru] < rank[rv]: ru, rv = rv, ru
            parent[rv] = ru
            if rank[ru] == rank[rv]: rank[ru] += 1
            total += w; used += 1
            if used == n - 1: break
    return total if used == n - 1 else -1
`,
  "word-ladder-length": `
from collections import defaultdict, deque
def shortest_word_ladder(begin, end, words):
    if begin == end: return 1
    wset = set(words)
    if end not in wset: return 0
    L = len(begin); buckets = defaultdict(list)
    for w in wset:
        for i in range(L):
            buckets[w[:i] + "*" + w[i + 1:]].append(w)
    seen = {begin}; q = deque([(begin, 1)])
    while q:
        word, dist = q.popleft()
        for i in range(L):
            pat = word[:i] + "*" + word[i + 1:]
            for nxt in buckets[pat]:
                if nxt == end: return dist + 1
                if nxt not in seen: seen.add(nxt); q.append((nxt, dist + 1))
            buckets[pat] = []
    return 0
`,
  "critical-network-bridges": `
def count_critical_bridges(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v); adj[v].append(u)
    tin = [-1] * n; low = [0] * n; timer = 0; bridges = 0
    def dfs(u, parent):
        nonlocal timer, bridges
        tin[u] = low[u] = timer; timer += 1
        for v in adj[u]:
            if v == parent: continue
            if tin[v] != -1: low[u] = min(low[u], tin[v])
            else:
                dfs(v, u); low[u] = min(low[u], low[v])
                if low[v] > tin[u]: bridges += 1
    for i in range(n):
        if tin[i] == -1: dfs(i, -1)
    return bridges
`,
  "assign-cookies-greedy": `
def max_satisfied_children(greed, cookies):
    g_s = sorted(greed); c_s = sorted(cookies)
    i = j = 0
    while i < len(g_s) and j < len(c_s):
        if c_s[j] >= g_s[i]: i += 1
        j += 1
    return i
`,
  "lemonade-change-check": `
def can_give_change(bills):
    five = ten = 0
    for b in bills:
        if b == 5: five += 1
        elif b == 10:
            if five == 0: return False
            five -= 1; ten += 1
        elif ten > 0 and five > 0:
            ten -= 1; five -= 1
        elif five >= 3:
            five -= 3
        else:
            return False
    return True
`,
  "max-nonoverlap-intervals": `
def max_meeting_rooms_solo(intervals):
    if not intervals: return 0
    ordered = sorted(intervals, key=lambda x: (x[1], x[0]))
    cnt = 1; last_end = ordered[0][1]
    for s, e in ordered[1:]:
        if s >= last_end:
            cnt += 1; last_end = e
    return cnt
`,
  "jump-game-min-steps": `
def min_jumps_to_end(nums):
    n = len(nums)
    if n <= 1: return 0
    jumps = cur_end = farthest = 0
    for i in range(n - 1):
        if i + nums[i] > farthest: farthest = i + nums[i]
        if i == cur_end:
            if farthest <= cur_end: return -1
            jumps += 1; cur_end = farthest
            if cur_end >= n - 1: return jumps
    return -1
`,
  "gas-station-circuit": `
def can_complete_circuit(gas, cost):
    total = tank = start = 0
    for i in range(len(gas)):
        diff = gas[i] - cost[i]
        total += diff; tank += diff
        if tank < 0:
            start = i + 1; tank = 0
    return start if total >= 0 else -1
`,
  "generate-unique-subsets": `
def all_subsets(nums):
    arr = sorted(nums); res = []; path = []
    def dfs(start):
        res.append(path[:])
        for i in range(start, len(arr)):
            path.append(arr[i]); dfs(i + 1); path.pop()
    dfs(0)
    return res
`,
  "combination-sum-targets": `
def find_combinations(candidates, target):
    arr = sorted(candidates); res = []; path = []
    def dfs(start, rem):
        if rem == 0:
            res.append(path[:]); return
        for i in range(start, len(arr)):
            c = arr[i]
            if c > rem: break
            path.append(c); dfs(i, rem - c); path.pop()
    dfs(0, target)
    return res
`,
  "n-queens-count": `
def count_n_queens(n):
    cols = set(); d1 = set(); d2 = set(); total = 0
    def dfs(r):
        nonlocal total
        if r == n:
            total += 1; return
        for c in range(n):
            if c in cols or (r - c) in d1 or (r + c) in d2: continue
            cols.add(c); d1.add(r - c); d2.add(r + c)
            dfs(r + 1)
            cols.remove(c); d1.remove(r - c); d2.remove(r + c)
    dfs(0)
    return total
`,
  "min-cost-stair-climb": `
def min_climbing_cost(cost):
    n = len(cost)
    if n <= 1: return 0
    prev2 = prev1 = 0
    for i in range(2, n + 1):
        cur = min(prev1 + cost[i - 1], prev2 + cost[i - 2])
        prev2, prev1 = prev1, cur
    return prev1
`,
  "house-robber-max": `
def max_non_adjacent_sum(nums):
    prev2 = prev1 = 0
    for x in nums:
        prev2, prev1 = prev1, max(prev1, prev2 + x)
    return prev1
`,
  "unique-grid-paths": `
def count_grid_paths(m, n):
    rows, cols = (m, n) if m >= n else (n, m)
    dp = [1] * cols
    for _ in range(1, rows):
        for c in range(1, cols):
            dp[c] += dp[c - 1]
    return dp[-1]
`,
  "longest-increasing-subseq": `
from bisect import bisect_left
def length_of_lis(nums):
    tails = []
    for x in nums:
        pos = bisect_left(tails, x)
        if pos == len(tails): tails.append(x)
        else: tails[pos] = x
    return len(tails)
`,
  "longest-common-subseq": `
def lcs_length(a, b):
    if len(b) > len(a): a, b = b, a
    n = len(b); dp = [0] * (n + 1)
    for ca in a:
        prev_diag = 0
        for j in range(1, n + 1):
            tmp = dp[j]
            if ca == b[j - 1]: dp[j] = prev_diag + 1
            elif dp[j - 1] > dp[j]: dp[j] = dp[j - 1]
            prev_diag = tmp
    return dp[n]
`,
  "partition-equal-subset": `
def can_partition_equal(nums):
    total = sum(nums)
    if total % 2 == 1: return False
    target = total // 2
    dp = [False] * (target + 1); dp[0] = True
    for x in nums:
        for s in range(target, x - 1, -1):
            if dp[s - x]: dp[s] = True
        if dp[target]: return True
    return dp[target]
`,
  "knapsack-max-value": `
def zero_one_knapsack(weights, values, cap):
    dp = [0] * (cap + 1)
    for w, v in zip(weights, values):
        for c in range(cap, w - 1, -1):
            cand = dp[c - w] + v
            if cand > dp[c]: dp[c] = cand
    return dp[cap]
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
  {
    slug: "second-largest-distinct",
    label: "Does not deduplicate max values (fails on [12, 35, 35])",
    code: `
def find_second_largest(scores):
    if len(scores) < 2:
        return None
    return sorted(scores)[-2]
`,
  },
  {
    slug: "minimum-platform-peaks",
    label: "Uses strict < instead of <= on arr==dep ties",
    code: `
def min_station_platforms(arrivals, departures):
    arr = sorted(arrivals)
    dep = sorted(departures)
    i = j = cur = best = 0
    while i < len(arr):
        if arr[i] < dep[j]:
            cur += 1
            best = max(best, cur)
            i += 1
        else:
            cur -= 1
            j += 1
    return best
`,
  },
  {
    slug: "max-circular-gain",
    label: "Forgets all-negative guard and returns 0 instead of max_sum",
    code: `
def max_circular_subarray(nums):
    total = sum(nums)
    cur_max = max_sum = cur_min = min_sum = nums[0]
    for x in nums[1:]:
        cur_max = max(x, cur_max + x)
        max_sum = max(max_sum, cur_max)
        cur_min = min(x, cur_min + x)
        min_sum = min(min_sum, cur_min)
    return max(max_sum, total - min_sum)
`,
  },
  {
    slug: "isomorphic-cipher-check",
    label: "Checks only one-way mapping a->b (fails on 'ab', 'aa')",
    code: `
def are_isomorphic(a, b):
    if len(a) != len(b):
        return False
    mp = {}
    for x, y in zip(a, b):
        if x in mp and mp[x] != y:
            return False
        mp[x] = y
    return True
`,
  },
  {
    slug: "compare-version-tags",
    label: "Compares version segments as strings instead of ints (fails on '1.10' vs '1.2')",
    code: `
def compare_versions(v1, v2):
    a = v1.split(".")
    b = v2.split(".")
    for i in range(max(len(a), len(b))):
        x = a[i] if i < len(a) else "0"
        y = b[i] if i < len(b) else "0"
        if x < y:
            return -1
        if x > y:
            return 1
    return 0
`,
  },
  {
    slug: "smallest-window-covering",
    label: "Ignores duplicate multiplicity in needed (fails on 'a', 'aa')",
    code: `
def min_covering_substring(text, needed):
    need = set(needed)
    best = ""
    for i in range(len(text)):
        seen = set()
        for j in range(i, len(text)):
            if text[j] in need:
                seen.add(text[j])
            if len(seen) == len(need) and need:
                cand = text[i:j + 1]
                if not best or len(cand) < len(best):
                    best = cand
                break
    return best
`,
  },
  {
    slug: "check-anagram-pair",
    label: "Compares sets instead of frequencies (fails on 'aacc', 'ccac')",
    code: `
def are_anagrams(a, b):
    return len(a) == len(b) and set(a) == set(b)
`,
  },
  {
    slug: "longest-balanced-binary",
    label: "Forgets to seed {0: -1} (fails on [1, 1, 0, 0])",
    code: `
def max_balanced_length(bits):
    first = {}
    bal = 0
    best = 0
    for i, b in enumerate(bits):
        bal += 1 if b == 1 else -1
        if bal in first:
            best = max(best, i - first[bal])
        else:
            first[bal] = i
    return best
`,
  },
  {
    slug: "count-k-diff-pairs",
    label: "Fails to require count >= 2 when k == 0",
    code: `
def count_distinct_k_diff_pairs(nums, k):
    if k < 0:
        return 0
    s = set(nums)
    return sum(1 for x in s if x + k in s)
`,
  },
  {
    slug: "count-zero-sum-quads",
    label: "Stores pair sums in a set instead of Counter, losing multiplicities",
    code: `
def count_four_sum_zero(a, b, c, d):
    ab = {x + y for x in a for y in b}
    return sum(1 for z in c for w in d if -(z + w) in ab)
`,
  },
  {
    slug: "partition-three-colors",
    label: "Advances mid after swapping with high, skipping unexamined values",
    code: `
def sort_three_zones(codes):
    arr = list(codes)
    low = mid = 0
    high = len(arr) - 1
    while mid <= high:
        if arr[mid] == 0:
            arr[low], arr[mid] = arr[mid], arr[low]
            low += 1
            mid += 1
        elif arr[mid] == 1:
            mid += 1
        else:
            arr[mid], arr[high] = arr[high], arr[mid]
            high -= 1
            mid += 1
    return arr
`,
  },
  {
    slug: "max-window-sum-k",
    label: "Initializes best = 0, failing all-negative windows",
    code: `
def max_sum_window(nums, k):
    if k <= 0 or k > len(nums):
        return 0
    cur = sum(nums[:k])
    best = 0
    for i in range(k, len(nums)):
        cur += nums[i] - nums[i - k]
        best = max(best, cur)
    return best
`,
  },
  {
    slug: "longest-k-distinct-chars",
    label: "Leaves zero-count keys in freq map, breaking len(freq)",
    code: `
def longest_k_distinct(s, k):
    if k <= 0:
        return 0
    freq = {}
    left = best = 0
    for right, ch in enumerate(s):
        freq[ch] = freq.get(ch, 0) + 1
        while len(freq) > k and left <= right:
            freq[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
`,
  },
  {
    slug: "closest-triplet-sum",
    label: "Picks larger sum on tie instead of smaller sum",
    code: `
def three_sum_closest_val(nums, target):
    arr = sorted(nums)
    best = arr[0] + arr[1] + arr[2]
    for i in range(len(arr) - 2):
        l, r = i + 1, len(arr) - 1
        while l < r:
            s = arr[i] + arr[l] + arr[r]
            if abs(s - target) < abs(best - target) or (abs(s - target) == abs(best - target) and s > best):
                best = s
            if s < target:
                l += 1
            else:
                r -= 1
    return best
`,
  },
  {
    slug: "subarrays-exactly-k-distinct",
    label: "Adds 1 instead of right - left + 1 inside at_most",
    code: `
def count_exact_k_distinct(nums, k):
    if k <= 0:
        return 0
    def at_most(limit):
        freq = {}
        left = total = 0
        for right, x in enumerate(nums):
            freq[x] = freq.get(x, 0) + 1
            while len(freq) > limit:
                lx = nums[left]
                freq[lx] -= 1
                if freq[lx] == 0:
                    del freq[lx]
                left += 1
            total += 1
        return total
    return at_most(k) - at_most(k - 1)
`,
  },
  {
    slug: "smallest-char-above",
    label: "Uses < instead of <=, returning target itself on duplicate match",
    code: `
def next_letter_wrap(letters, target):
    lo, hi = 0, len(letters)
    while lo < hi:
        mid = (lo + hi) // 2
        if letters[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return letters[lo % len(letters)]
`,
  },
  {
    slug: "rotated-array-search",
    label: "Uses strict nums[lo] < nums[mid], failing 2-element rotated [3, 1]",
    code: `
def search_rotated(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] < nums[mid]:
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1
`,
  },
  {
    slug: "eval-postfix-rpn",
    label: "Uses floor division // instead of int(a / b) for negative division",
    code: `
def evaluate_rpn(tokens):
    stack = []
    for tok in tokens:
        if tok in "+-*/":
            b = stack.pop()
            a = stack.pop()
            if tok == "+": stack.append(a + b)
            elif tok == "-": stack.append(a - b)
            elif tok == "*": stack.append(a * b)
            else: stack.append(a // b)
        else:
            stack.append(int(tok))
    return stack[0]
`,
  },
  {
    slug: "recent-pings-counter",
    label: "Uses <= cutoff instead of < cutoff, dropping exact boundary events",
    code: `
from collections import deque
def count_recent_events(timestamps, window):
    dq = deque()
    ans = []
    for t in timestamps:
        dq.append(t)
        while dq and dq[0] <= t - window:
            dq.popleft()
        ans.append(len(dq))
    return ans
`,
  },
  {
    slug: "warmer-day-wait",
    label: "Uses >= instead of strict >, treating equal temps as warmer",
    code: `
def days_until_warmer(temps):
    ans = [0] * len(temps)
    stack = []
    for i, t in enumerate(temps):
        while stack and t >= temps[stack[-1]]:
            prev = stack.pop()
            ans[prev] = i - prev
        stack.append(i)
    return ans
`,
  },
  {
    slug: "simplify-unix-route",
    label: "Checks '..' in part instead of exact match, breaking '..hidden'",
    code: `
def normalize_unix_path(path):
    stack = []
    for part in path.split("/"):
        if part == "" or part == ".":
            continue
        if ".." in part:
            if stack:
                stack.pop()
        else:
            stack.append(part)
    return "/" + "/".join(stack)
`,
  },
  {
    slug: "largest-bar-rectangle",
    label: "Omits trailing sentinel 0, failing strictly increasing histograms",
    code: `
def max_histogram_area(heights):
    stack = []
    best = 0
    for i, cur in enumerate(heights):
        while stack and cur < heights[stack[-1]]:
            h = heights[stack.pop()]
            width = i if not stack else i - stack[-1] - 1
            best = max(best, h * width)
        stack.append(i)
    return best
`,
  },
  {
    slug: "calculate-infix-expr",
    label: "Uses floor division // instead of int(a / b) on negative numerator",
    code: `
def evaluate_infix(expr):
    def apply_op(st, op, val):
        if op == "+": st.append(val)
        elif op == "-": st.append(-val)
        elif op == "*": st.append(st.pop() * val)
        elif op == "/": st.append(st.pop() // val)
    frames = []
    stack, num, op = [], 0, "+"
    for ch in expr + "+":
        if ch == " ": continue
        if ch.isdigit(): num = num * 10 + int(ch)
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
    return sum(stack)
`,
  },
  {
    slug: "middle-node-value",
    label: "Returns first middle node instead of second middle on even lengths",
    code: `
def middle_node_value(values):
    if not values:
        return None
    return values[(len(values) - 1) // 2]
`,
  },
  {
    slug: "add-reversed-digit-lists",
    label: "Forgets trailing carry after both lists end (fails on [9,9,9] + [1])",
    code: `
def add_digit_lists(a, b):
    i = j = carry = 0
    out = []
    while i < len(a) or j < len(b):
        s = carry
        if i < len(a):
            s += a[i]
            i += 1
        if j < len(b):
            s += b[j]
            j += 1
        out.append(s % 10)
        carry = s // 10
    return out
`,
  },
  {
    slug: "detect-cycle-entry",
    label: "Returns phase-1 meeting node instead of running phase 2 from head",
    code: `
class ListNode:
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
            return slow.idx
    return -1
`,
  },
  {
    slug: "reverse-nodes-in-k-groups",
    label: "Reverses trailing partial group shorter than k",
    code: `
def reverse_k_groups(values, k):
    out = []
    for i in range(0, len(values), k):
        out.extend(values[i:i + k][::-1])
    return out
`,
  },
  {
    slug: "validate-bst-bounds",
    label: "Checks only immediate children instead of ancestor (low, high) bounds",
    code: `
from collections import deque
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val; self.left = left; self.right = right
def _bt(level):
    if not level or level[0] is None: return None
    root = TreeNode(level[0]); q = deque([root]); i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i]); q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i]); q.append(node.right)
        i += 1
    return root
def is_valid_bst(level):
    def check(n):
        if not n: return True
        if n.left and n.left.val >= n.val: return False
        if n.right and n.right.val <= n.val: return False
        return check(n.left) and check(n.right)
    return check(_bt(level))
`,
  },
  {
    slug: "right-side-view-nodes",
    label: "Follows only right pointers, missing deeper visible left subtree nodes",
    code: `
from collections import deque
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val; self.left = left; self.right = right
def _bt(level):
    if not level or level[0] is None: return None
    root = TreeNode(level[0]); q = deque([root]); i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i]); q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i]); q.append(node.right)
        i += 1
    return root
def right_side_view(level):
    cur = _bt(level); out = []
    while cur:
        out.append(cur.val); cur = cur.right
    return out
`,
  },
  {
    slug: "max-tree-path-sum",
    label: "Initializes best = 0, failing all-negative trees",
    code: `
from collections import deque
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val; self.left = left; self.right = right
def _bt(level):
    if not level or level[0] is None: return None
    root = TreeNode(level[0]); q = deque([root]); i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i]); q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i]); q.append(node.right)
        i += 1
    return root
def max_path_sum(level):
    best = 0
    def dfs(n):
        nonlocal best
        if not n: return 0
        lg = max(0, dfs(n.left)); rg = max(0, dfs(n.right))
        best = max(best, n.val + lg + rg)
        return n.val + max(lg, rg)
    dfs(_bt(level))
    return best
`,
  },
  {
    slug: "binary-tree-cameras",
    label: "Forgets final +1 camera when root finishes uncovered (state 0)",
    code: `
from collections import deque
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val; self.left = left; self.right = right
def _bt(level):
    if not level or level[0] is None: return None
    root = TreeNode(level[0]); q = deque([root]); i = 1
    while q and i < len(level):
        node = q.popleft()
        if i < len(level) and level[i] is not None:
            node.left = TreeNode(level[i]); q.append(node.left)
        i += 1
        if i < len(level) and level[i] is not None:
            node.right = TreeNode(level[i]); q.append(node.right)
        i += 1
    return root
def min_tree_cameras(level):
    cams = 0
    def dfs(n):
        nonlocal cams
        if not n: return 2
        ls, rs = dfs(n.left), dfs(n.right)
        if ls == 0 or rs == 0: cams += 1; return 1
        if ls == 1 or rs == 1: return 2
        return 0
    dfs(_bt(level))
    return cams
`,
  },
  {
    slug: "kth-largest-element",
    label: "Deduplicates values with set(), breaking duplicate rank counts",
    code: `
def find_kth_largest(nums, k):
    u = sorted(set(nums))
    return u[-k] if k <= len(u) else u[0]
`,
  },
  {
    slug: "task-cooldown-scheduler",
    label: "Adds +1 extra tick to cooldown ready time (off-by-one)",
    code: `
from collections import Counter, deque
import heapq
def min_scheduler_time(tasks, cooldown):
    if not tasks: return 0
    heap = [-c for c in Counter(tasks).values()]
    heapq.heapify(heap); q = deque(); t = 0
    while heap or q:
        t += 1
        if heap:
            rem = 1 + heapq.heappop(heap)
            if rem < 0: q.append((rem, t + cooldown + 1))
        if q and q[0][1] == t:
            heapq.heappush(heap, q.popleft()[0])
    return t
`,
  },
  {
    slug: "running-stream-medians",
    label: "Omits low -> high relay, allowing max(low) > min(high)",
    code: `
import heapq
def stream_medians(nums):
    low, high, out = [], [], []
    for x in nums:
        heapq.heappush(low, -x)
        if len(low) > len(high) + 1:
            heapq.heappush(high, -heapq.heappop(low))
        if len(low) > len(high):
            out.append(float(-low[0]))
        else:
            out.append((-low[0] + high[0]) / 2.0)
    return out
`,
  },
  {
    slug: "ipo-max-capital",
    label: "Picks cheapest affordable project instead of highest profit",
    code: `
def maximize_capital(k, start_cap, profits, capital):
    projects = sorted(zip(capital, profits))
    cap = start_cap; taken = 0
    for req, prof in projects:
        if taken == k: break
        if req <= cap:
            cap += prof; taken += 1
    return cap
`,
  },
  {
    slug: "cheapest-flights-k-stops",
    label: "Relaxes dist in place without snapshot copy, chaining extra stops",
    code: `
def cheapest_flight_price(n, flights, src, dst, k):
    inf = float("inf"); dist = [inf] * n; dist[src] = 0
    for _ in range(k + 1):
        for u, v, w in flights:
            if dist[u] != inf and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    return -1 if dist[dst] == inf else dist[dst]
`,
  },
  {
    slug: "bipartite-graph-check",
    label: "Starts BFS only at node 0, missing disconnected odd cycles",
    code: `
from collections import deque
def is_bipartite(n, edges):
    if n == 0: return True
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v); adj[v].append(u)
    color = [-1] * n; color[0] = 0; q = deque([0])
    while q:
        u = q.popleft()
        for v in adj[u]:
            if color[v] == color[u]: return False
            if color[v] == -1: color[v] = 1 - color[u]; q.append(v)
    return True
`,
  },
  {
    slug: "course-order-kahn",
    label: "Uses FIFO deque instead of min-heap, violating lexicographical order",
    code: `
from collections import deque
def find_course_order(n, prereqs):
    adj = [[] for _ in range(n)]; indeg = [0] * n
    for c, pre in prereqs:
        adj[pre].append(c); indeg[c] += 1
    q = deque([i for i in range(n) if indeg[i] == 0]); order = []
    while q:
        u = q.popleft(); order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0: q.append(v)
    return order if len(order) == n else []
`,
  },
  {
    slug: "critical-network-bridges",
    label: "Uses >= instead of strict >, counting cycle edges as bridges",
    code: `
def count_critical_bridges(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v); adj[v].append(u)
    tin = [-1] * n; low = [0] * n; timer = 0; bridges = 0
    def dfs(u, parent):
        nonlocal timer, bridges
        tin[u] = low[u] = timer; timer += 1
        for v in adj[u]:
            if v == parent: continue
            if tin[v] != -1: low[u] = min(low[u], tin[v])
            else:
                dfs(v, u); low[u] = min(low[u], low[v])
                if low[v] >= tin[u]: bridges += 1
    for i in range(n):
        if tin[i] == -1: dfs(i, -1)
    return bridges
`,
  },
  {
    slug: "lemonade-change-check",
    label: "Spends 5+5+5 before 10+5 when giving change for 20 (fails [5,5,5,5,10,20,10,10])",
    code: `
def can_give_change(bills):
    five = ten = 0
    for b in bills:
        if b == 5: five += 1
        elif b == 10:
            if five == 0: return False
            five -= 1; ten += 1
        elif five >= 3:
            five -= 3
        elif ten > 0 and five > 0:
            ten -= 1; five -= 1
        else:
            return False
    return True
`,
  },
  {
    slug: "combination-sum-targets",
    label: "Passes i + 1 instead of i, preventing candidate reuse",
    code: `
def find_combinations(candidates, target):
    arr = sorted(candidates); res = []; path = []
    def dfs(start, rem):
        if rem == 0:
            res.append(path[:]); return
        for i in range(start, len(arr)):
            c = arr[i]
            if c > rem: break
            path.append(c); dfs(i + 1, rem - c); path.pop()
    dfs(0, target)
    return res
`,
  },
  {
    slug: "longest-increasing-subseq",
    label: "Uses bisect_right instead of bisect_left, accepting equal values",
    code: `
from bisect import bisect_right
def length_of_lis(nums):
    tails = []
    for x in nums:
        pos = bisect_right(tails, x)
        if pos == len(tails): tails.append(x)
        else: tails[pos] = x
    return len(tails)
`,
  },
  {
    slug: "partition-equal-subset",
    label: "Iterates subset sum forward instead of backward, reusing items twice",
    code: `
def can_partition_equal(nums):
    total = sum(nums)
    if total % 2 == 1: return False
    target = total // 2
    dp = [False] * (target + 1); dp[0] = True
    for x in nums:
        for s in range(x, target + 1):
            if dp[s - x]: dp[s] = True
    return dp[target]
`,
  },
  {
    slug: "knapsack-max-value",
    label: "Iterates capacity forward instead of backward, solving unbounded knapsack",
    code: `
def zero_one_knapsack(weights, values, cap):
    dp = [0] * (cap + 1)
    for w, v in zip(weights, values):
        for c in range(w, cap + 1):
            if dp[c - w] + v > dp[c]: dp[c] = dp[c - w] + v
    return dp[cap]
`,
  },
];
