---
theme: ./
layout: cover
cue: Theme check
title: slidev-theme-tpen
routerMode: hash
themeConfig:
  course: Theme Check
defaults:
  session: Demo · Smoke Test
---

# A Theme for Teaching Decks

Plain, readable slides for technical lessons.

---
layout: title
variant: section
section: Basics
---

# Basics

---
section: Basics
---

# Prose Slide

One line of subtext under the heading.

- A first point
- A second point

---
layout: code
section: Basics
file: hello.py
outputPosition: aside
---

::heading::

# A Listing

::default::

```python {lines:true}
name = input("Name: ")
print(f"Hello, {name}!")  # [!code hl]
```

::output::

<ConsoleTranscript :lines="[{ prompt: 'Name:', input: 'Ana' }, { text: 'Hello, Ana!' }]" />

---
layout: exercise
section: Basics
activity: challenge
time: 5 min
---

::heading::

# Count the Vowels

::default::

Write `count_vowels(text)` that returns how many vowels the text has.

::check::

`count_vowels("Python")` returns `1`.
