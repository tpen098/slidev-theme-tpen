---
layout: title
variant: section
section: Inline Pieces
---

# Inline Pieces

Small parts that sit inside any template, and the chrome every slide shares

---
section: Inline Pieces
subsection: Header and Footer
day: Existing
---

# Slide Header and Footer

- The header numbers the section and subsection; the session sits on the right
- The footer rule fills by section as the deck goes on
- Page numbers read as current / total
- Header and footer type stays light, so the slide keeps the eye

---
layout: default
section: Inline Pieces
subsection: Activity Labels
day: Merged
---

# Activity Colours

Each activity type has a fixed colour, a top line and a label under the headline.

<DataTable>

| Label | Use |
| --- | --- |
| <ActivityLabel activity="exercise" time="5 min" /> | A short practice task |
| <ActivityLabel activity="challenge" /> | A stretch task for early finishers |
| <ActivityLabel activity="hands-on" time="20 min" /> | A longer build in the student’s own file |
| <ActivityLabel activity="quiz" /> | Questions with answers on click |
| <ActivityLabel activity="refactor" /> | Better code, same behaviour |

</DataTable>

---
section: Inline Pieces
subsection: Keyboard Keys
day: Existing
---

# Run and Debug

- Run: <Key>F5</Key>
- Breakpoint: <Key>F9</Key>
- Step over: <Key>F10</Key>
- Comment a line: <Key>Ctrl</Key> + <Key>/</Key>

---
section: Inline Pieces
subsection: Typed Input
day: Existing
---

# Typed Input

What the user typed is marked apart from what the program printed.

<ConsoleTranscript :lines="[{ prompt: 'Enter your age:', input: '17' }, { text: 'Not old enough to vote.' }]" />

---
section: Inline Pieces
subsection: Answer Marks
day: Existing
---

# Answer Marks

- <Answer :value="true" /> and <Answer :value="false" /> for true or false
- <Answer correct /> and <Answer wrong /> on quiz options

---
section: Inline Pieces
subsection: Tags
day: New
---

# Tags

Small labels on cards and members

- <Tag tone="new">new</Tag> a member a subclass adds
- <Tag tone="override">override</Tag> a member a subclass replaces
- <Tag>optional</Tag> a step students may skip
- <Tag tone="concept">today</Tag> what this session covers

---
layout: code
section: Inline Pieces
subsection: File Label
day: Existing
file: tracks/banking.py
---

::heading::

# File Label

The file a listing comes from, as a quiet tab above the code

::default::

```python {lines:true}
def deposit(self, amount):
    self.balance += amount
```

---
layout: code
section: Inline Pieces
subsection: Line Highlight
day: New
---

::heading::

# Line Marks

The current line, added lines and removed lines

::default::

```python {lines:true}
total = 0
for item in cart:  # [!code hl]
    total += item.price  # [!code ++]
    c += x[1]  # [!code --]
```

---
layout: code
section: Inline Pieces
subsection: Step Control
day: Existing
---

::heading::

# Step Control

Slides that build in clicks show back and play buttons in the footer.

::default::

```python {1|2|3}{lines:true}
name = "Ana"
greeting = f"Hello, {name}!"
print(greeting)
```
