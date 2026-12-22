---
layout: title
variant: section
section: Code
---

# Code

Listings, output and the ways code is shown in class

---
layout: code
section: Code
subsection: Code with Output Beside
day: Existing
file: employee.py
outputPosition: aside
outputWidth: narrow
---

::heading::

# Object Creation

::default::

```python {lines:true}
class Employee:
    def __init__(self, name):
        self.name = name

ana = Employee("Ana")
print(ana.name)
```

::output::

```text
Ana
```

---
layout: code
section: Code
subsection: Code with Output Below
day: Existing
file: format.py
---

::heading::

# Text Formatting

::default::

```python {lines:true}
name, days = "Ana", 15
print(f"{name} has {days} leave days left this year")
```

::output::

```text
Ana has 15 leave days left this year
```

---
layout: code
variant: focus
section: Code
subsection: Focus Line
day: Existing
---

::heading::

# Integer Division

::default::

```python
print(7 // 2)  # 3
```

---
layout: code
section: Code
subsection: Code Size, Regular
day: Merged
codeSize: regular
file: company.py
---

::heading::

# Regular Code Size

20px, the default for every listing

::default::

```python {lines:true}
class Company:
    def __init__(self):
        self.items = []

    def add(self, employee):
        self.items.append(employee)
```

---
layout: code
section: Code
subsection: Code Size, Dense
day: Merged
codeSize: dense
file: company.py
---

::heading::

# Dense Code Size

16px, for long lines: about 80 characters fit across

::default::

```python {lines:true}
class Company:
    def __init__(self):
        self.items = []

    def add(self, employee):
        self.items.append(employee)

    def find(self, employee_id):
        matches = [e for e in self.items if e.employee_id == employee_id]
        return matches[0] if matches else None
```

---
layout: code
section: Code
subsection: Code Size, Tight
day: Merged
codeSize: tight
file: company.py
---

::heading::

# Tight Code Size

14px, only when a listing cannot be split

::default::

```python {lines:true}
class Company:
    def __init__(self):
        self.items = []

    def add(self, employee):
        if self.find(employee.employee_id) is not None:
            raise ValueError(f"{employee.employee_id} is already in the company")
        self.items.append(employee)

    def find(self, employee_id):
        matches = [e for e in self.items if e.employee_id == employee_id]
        return matches[0] if matches else None

    def remove(self, employee_id):
        self.items.remove(self.find(employee_id))
```

---
layout: default
section: Code
subsection: Before and After
day: New
---

# Clearer Names

<BeforeAfter>

<template #before>

```python
c = 0  # [!code --]
for x in l:  # [!code --]
    c += x[1]  # [!code --]
```

</template>
<template #after>

```python
total = 0  # [!code ++]
for item in cart:  # [!code ++]
    total += item.price  # [!code ++]
```

</template>

</BeforeAfter>

---
layout: split
section: Code
subsection: Side-by-Side Code
day: Existing
---

# Loop or Comprehension

::left::

## Loop

```python
squares = []
for n in range(5):
    squares.append(n ** 2)
```

::right::

## Comprehension

```python
squares = [
    n ** 2 for n in range(5)
]
```

---
layout: code
section: Code
subsection: Predict the Output
day: Merged
prediction: Write your answer, then click.
outputLabel: Output
---

::heading::

# What Prints?

::default::

```python {lines:true}
a = [1, 2]
b = a
b.append(3)
print(a)
```

::output::

```text
[1, 2, 3]
```

---
layout: code
section: Code
subsection: Step-Through Trace
day: Merged
visualPosition: aside
---

::heading::

# Loop Tracing

::default::

```python {1|2|3|2|3|4}{lines:true}
total = 0
for n in [2, 5]:
    total += n
print(total)
```

::visual::

<VariableState label="Variables" :groups="[{ label: 'Variables', variables: [{ name: 'total', value: [0, 0, 2, 2, 7, 7][$clicks] ?? 7 }, { name: 'n', value: ['', 2, 2, 5, 5, 5][$clicks] ?? 5 }] }]" />

::output::

<ConsoleTranscript :lines="[{ text: '7', at: 5 }]" :step="$clicks" />

---
layout: default
section: Code
subsection: Error Explained
day: New
---

# Traceback Reading

<ErrorExplained :parts="[{ label: 'Where', value: 'line 12' }, { label: 'Kind', value: 'ValueError' }, { label: 'Why', value: 'Not enough leave days' }]">

```text
Traceback (most recent call last):
  File "leave.py", line 12, in take_leave
ValueError: Not enough leave days
```

</ErrorExplained>

---
layout: default
section: Code
subsection: Code Anatomy
day: New
---

# Parts of a Method Call

<CodeAnatomy :parts="[{ code: 'ana', label: 'object' }, { code: '.' }, { code: 'take_leave', label: 'method', tone: 'good' }, { code: '(' }, { code: '3', label: 'argument', tone: 'wait' }, { code: ')' }]" />

---
layout: code
section: Code
subsection: Python Console
day: Existing
file: greet.py
---

::heading::

# Trying It Out

::default::

```python {lines:true}
name = input("Enter your name: ")
print(f"Hello, {name}!")
days = int(input("How many leave days? "))
print(f"Approved. {15 - days} days left.")
```

::output::

<ConsoleTranscript :lines="[{ prompt: 'Enter your name:', input: 'Ana' }, { text: 'Hello, Ana!' }, { prompt: 'How many leave days?', input: '3' }, { text: 'Approved. 12 days left.' }]" />


---
layout: code
section: Code
subsection: Test Cases
clicks: 2
day: Existing
file: ticket.py
visualPosition: aside
---

::heading::

# Two Runs

::default::

```python {lines:true}
age = int(input("Enter age: "))
if age >= 18:
    print("Old enough")
else:
    print("Too young")
```

::visual::

<TraceCases label="Output" :step="$clicks" :cases="[{ label: 'Age = 18', tone: 'success', lines: [{ prompt: 'Enter age:', input: '18' }, { text: 'Old enough' }] }, { label: 'Age = 16', tone: 'failure', lines: [{ prompt: 'Enter age:', input: '16' }, { text: 'Too young' }] }]" />


---
layout: code
section: Code
subsection: Scrolling Output
clicks: 3
day: Existing
file: expenses.py
codeSize: dense
outputPosition: aside
outputWidth: wide
---

::heading::

# Long Program Run

::default::

```python {lines:true}
expenses = []
while True:
    cmd = input("Command: ")
    if cmd == "spend":
        amount = float(input("Amount: "))
        expenses.append(amount)
        print(f"Added {amount}")
    elif cmd == "total":
        print(f"Total: {sum(expenses)}")
    else:
        break
```

::output::

<ScrollingTranscript :rows="6" :step="$clicks" :lines="[{ prompt: 'Command:', input: 'spend' }, { prompt: 'Amount:', input: '120' }, { text: 'Added 120.0' }, { prompt: 'Command:', input: 'spend', at: 1 }, { prompt: 'Amount:', input: '80.5', at: 1 }, { text: 'Added 80.5', at: 1 }, { prompt: 'Command:', input: 'total', at: 2 }, { text: 'Total: 200.5', at: 2 }, { prompt: 'Command:', input: 'exit', at: 3 }]" />


---
layout: default
section: Code
subsection: Terminal
day: New
---

# Package Installation

Run these in the terminal, not inside Python.

<Terminal title="Terminal" :lines="[{ cmd: 'pip install requests' }, { out: 'Successfully installed requests-2.32.3' }, { cmd: 'python rates.py' }, { out: 'USD to PHP: 58.12' }]" />
