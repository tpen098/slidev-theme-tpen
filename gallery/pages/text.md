---
layout: title
variant: section
section: Text and Content
---

# Text and Content

Words, lists and tables on one type scale

---
section: Text and Content
subsection: Prose
day: Existing
---

# Why Classes?

One name groups the data and what you can do with it.

- Related data stays in one place
- The actions that change it sit beside it
- Many objects can share one blueprint

---
layout: default
section: Text and Content
subsection: Icon Card Grid
day: Merged
---

# Two Kinds of Work

::items::

<IconCard icon="i-carbon-hourglass" title="Waiting">

A page, a file or a database result

</IconCard>
<IconCard icon="i-carbon-chip" title="Working">

The processor adds, sorts or resizes

</IconCard>
<IconCard icon="i-carbon-arrows-horizontal" title="Both">

Most real programs mix the two

</IconCard>

---
layout: default
flow: sequence
section: Text and Content
subsection: Numbered Steps
day: Existing
---

# Python Installation

::items::

<li>

## Download

The latest stable release from python.org

</li>
<li>

## Tick PATH

“Add python.exe to PATH” on the first screen

</li>
<li>

## Install

Run the installer with the default options

</li>
<li>

## Check

Running `python --version` prints the version

</li>

---
layout: split
section: Text and Content
subsection: Comparison
day: Existing
---

# Flask or Django?

::left::

## Flask

- Small core, add what you need
- One file to start
- Used in this course

::right::

## Django

- Batteries included
- Project structure from day one
- Admin panel built in

---
layout: default
section: Text and Content
subsection: Definition
day: New
---

# Vocabulary

<Definition term="Object" kind="noun" example='ana = Employee("E001", "Ana")' contrast="Class, the blueprint it is built from">

One thing built from a class, holding its own values.

</Definition>

---
layout: default
section: Text and Content
subsection: Callouts
day: New
---

# Callout Types

<Callout type="note">

The name `self` is a convention; Python passes the object in for you.

</Callout>
<Callout type="tip">

Name methods with verbs: `take_leave`, `add_leave`.

</Callout>
<Callout type="warning">

Forgetting `self` raises a `TypeError`.

</Callout>
<Callout type="fact">

Everything in Python is an object, even an `int`.

</Callout>


---
layout: default
section: Text and Content
subsection: Labelled Panel
day: Existing
---

# Example Run

<LessonPanel label="Output · one possible order" tone="output">

```text
Task 2 done
Task 1 done
Task 3 done
```

</LessonPanel>

---
layout: default
section: Text and Content
subsection: Big Number
day: New
---

# Python’s Reach

<BigNumber value="#1" label="Most used language on GitHub" source="Your figure and its source go here" />

---
layout: default
section: Text and Content
subsection: Table
day: Merged
---

# String Methods

<DataTable code>

| Method | Returns | Example |
| --- | --- | --- |
| `upper()` | All caps | `"HI"` |
| `strip()` | No edge spaces | `"hi"` |
| `split()` | A list of words | `["a", "b"]` |
| `replace(a, b)` | `a` swapped for `b` | `"ho"` |

</DataTable>

---
layout: default
section: Text and Content
subsection: Table, Tight
day: Merged
---

# Leave Rules

<DataTable tight>

| Case | Days | Check |
| --- | --- | --- |
| Take leave | 1 to 5 | Enough days left |
| Take leave | 0 or fewer | Raise `ValueError` |
| Add leave | 1 to 10 | Under the yearly cap |
| Add leave | More than 10 | Raise `ValueError` |
| Rename | Any | Name is not empty |
| Remove | Any | ID exists |
| Find | Any | Returns `None` if missing |

</DataTable>

---
layout: default
section: Text and Content
subsection: Checklist
day: New
---

# Before You Start

<Checklist :items="['Python 3.13 installed', 'VS Code with the Python extension', { text: 'Course repository cloned' }, { text: 'Day 3 folder open' }]" />

---
layout: default
section: Text and Content
subsection: Common Mistake
day: New
---

# Forgetting `self`

<BeforeAfter variant="mistake">

<template #before>

```python
def rest():
    energy = 100
```

</template>
<template #after>

```python
def rest(self):
    self.energy = 100
```

</template>
<template #why>Without self, the value only lives inside the method.</template>

</BeforeAfter>
