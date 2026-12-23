---
layout: title
variant: section
section: Activities
---

# Activities

Each activity type has one colour, and its label sits under the headline

---
layout: exercise
activity: exercise
time: 5 min
section: Activities
subsection: Exercise
day: Merged
---

::heading::

# Vowel Count

::default::

Write `count_vowels(text)`, which returns how many vowels the text has.

::check::

Calling `count_vowels("Python")` returns `1`.

---
layout: exercise
activity: challenge
activityLabel: Challenge · Optional
section: Activities
subsection: Challenge
day: Merged
---

::heading::

# Palindrome Checker

::default::

Ignore spaces and letter case. “Never odd or even” counts.

::check::

Calling `is_palindrome("Race car")` returns `True`.

---
layout: exercise
activity: hands-on
time: 20 min
file: tracks/game.py
section: Activities
subsection: Hands-on
day: Merged
---

::heading::

# Constructor Values

::default::

Store every constructor value on `self`.

::starter::

```python
class Character:
    def __init__(self, name, health):
        ...
```

::check::

Creating `Character("Ayla", 100)` gives a health of `100`.

---
layout: exercise
activity: refactor
time: 10 min
file: report.py
outputPosition: aside
section: Activities
subsection: Refactor
day: Merged
---

::heading::

# Report Tidy-Up

::default::

- Rename the single letters
- Pull the repeated `print` into a function
- Keep the output the same

::starter::

```python
c = 0
for x in d:
    c += x
print("Total:", c)
```

---
layout: exercise
activity: hands-on
file: exercise/bank.py
section: Activities
subsection: Hands-on
day: New
---

::heading::

# Protect the Balance

::default::

<CardRow>
<ClassCard compact name="BankAccount" :attributes="['owner', { name: '_balance', tag: 'protected' }]" :methods="['balance', 'deposit', 'withdraw']" />

<DataTable tight>

| Method | Change |
| --- | --- |
| `_balance` | Store the balance with a leading underscore so other code leaves it alone |
| `balance` | A read-only property that returns it |
| `withdraw(amount)` | Refuse an amount larger than the balance and print why |

</DataTable>
</CardRow>

---
layout: default
activity: quiz
section: Activities
subsection: Multiple Choice
day: New
---

# Which Line Creates an Object?

<Choices code :options="[{ text: 'class Employee:' }, { text: 'ana = Employee(&quot;Ana&quot;)', correct: true }, { text: 'def __init__(self):' }, { text: 'self.name = name' }]" />

---
layout: default
activity: quiz
section: Activities
subsection: True or False
day: Merged
---

# True or False?

<TrueFalse one-by-one :statements="[{ text: 'A class can have many objects', answer: true }, { text: 'self must be called self', answer: false, why: 'Any name works; self is the convention' }, { text: 'A method is a function inside a class', answer: true }]" />

---
layout: default
activity: exercise
time: 3 min
section: Activities
subsection: Put the Lines in Order
day: New
---

# Line Order

Arrange the lines into a program that prints the sum.

<OrderLines :lines="['total = 0', 'for n in numbers:', '    total += n', 'print(total)']" :shuffle="[3, 0, 2, 1]" />

---
layout: default
activity: exercise
time: 2 min
section: Activities
subsection: Fill in the Blank
day: New
---

# Method Completion

<FillBlank file="employee.py" :code="`def take_leave([[self]], days):\n    if days > self.[[leave_days]]:\n        raise [[ValueError]](&quot;Not enough days&quot;)\n    self.leave_days -= days`" />

---
layout: code
activity: challenge
section: Activities
subsection: Spot the Bug
day: New
file: average.py
---

::heading::

# Bug Hunt

Which line is wrong, and what does it return for `[2, 4]`?

::default::

```python {lines:true}
def average(nums):
    total = 0
    for n in nums:
        total += n
        return total / len(nums)
```

---
layout: default
activity: quiz
section: Activities
subsection: Matching
day: New
---

# Method Matching

<Matching code :pairs="[{ left: 'append(x)', right: 'Adds x at the end' }, { left: 'pop()', right: 'Removes and returns the last item' }, { left: 'sort()', right: 'Orders the list in place' }]" :order="[1, 0, 2]" />

---
layout: default
activity: hands-on
activityLabel: Hands-on · Lab
time: 90 min
section: Activities
subsection: Lab Brief
day: Merged
---

# Leave Tracker

<LabBrief :requirements="['List employees with their leave days', 'Take and add leave from the window', 'Show an error for invalid input']" :checkpoints="['Classes', 'Manager', 'Window', 'Errors']" />

---
layout: default
activity: hands-on
activityLabel: Hands-on · Same skills, your story
section: Activities
subsection: Track Choice
day: Merged
---

# Track Choice

<TrackChoice :tracks="[{ name: 'Banking', file: 'banking.py', text: 'Accounts, deposits, limits', icon: 'i-carbon-finance' }, { name: 'Game', file: 'game.py', text: 'Characters, skills, energy', icon: 'i-carbon-game-console' }, { name: 'Inventory', file: 'inventory.py', text: 'Items, stock, orders', icon: 'i-carbon-box' }]" />

---
layout: exercise
activity: hands-on
activityLabel: Hands-on · Checkpoint
section: Activities
subsection: Checkpoint
day: Merged
---

::heading::

# Manager Checkpoint

::default::

Your `Company` can add, find and remove employees by ID.

::check::

Calling `find("E002")` returns Ben, and `find("X")` returns `None`.

---
layout: default
activity: quiz
activityLabel: Quiz · Discussion
section: Activities
subsection: Think, Pair, Share
day: New
---

# Class Design

<ThinkPairShare :steps="[{ time: '1 min', text: 'List what a library book knows' }, { time: '2 min', text: 'Agree on attributes and methods' }, { time: '2 min', text: 'One pair presents' }]" />
