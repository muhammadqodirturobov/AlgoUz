export type ExampleId =
  | "variables"
  | "conditions"
  | "loops"
  | "functions"
  | "recursion"
  | "lists"
  | "aliasing"
  | "binarySearch";

export interface BeginnerExample {
  id: ExampleId;
  code: string;
}

export const BEGINNER_EXAMPLES: BeginnerExample[] = [
  {
    id: "variables",
    code: `name = "AlgoUZ"
year = 2026
pi = 3.14
is_active = True
message = f"{name} ({year})"
print(message, is_active)`,
  },
  {
    id: "conditions",
    code: `score = 84

if score >= 90:
    grade = "A"
elif score >= 75:
    grade = "B"
elif score >= 60:
    grade = "C"
else:
    grade = "D"

print("Grade:", grade)`,
  },
  {
    id: "loops",
    code: `numbers = [3, 7, 2, 9]
total = 0

for num in numbers:
    total += num

print("Total:", total)`,
  },
  {
    id: "functions",
    code: `def rectangle_area(width, height):
    area = width * height
    return area

w = 6
h = 4
result = rectangle_area(w, h)
print("Area:", result)`,
  },
  {
    id: "recursion",
    code: `def factorial(n):
    if n <= 1:
        return 1
    sub = factorial(n - 1)
    return n * sub

ans = factorial(4)
print("4! =", ans)`,
  },
  {
    id: "lists",
    code: `nums = [12, 5, 18, 7, 24]
evens = []

for x in nums:
    if x % 2 == 0:
        evens.append(x)

print("Evens:", evens)`,
  },
  {
    id: "aliasing",
    code: `a = [10, 20]
b = a
c = a.copy()

b.append(30)
c.append(99)

print("a:", a)
print("b:", b)
print("c:", c)`,
  },
  {
    id: "binarySearch",
    code: `def binary_search(arr, target):
    left = 0
    right = len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

data = [2, 5, 8, 12, 16, 23, 38]
idx = binary_search(data, 23)
print("Found at index:", idx)`,
  },
];
