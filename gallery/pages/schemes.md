---
layout: title
variant: section
section: Colour Schemes
---

# Colour Schemes

The default scheme is tpen. Graphite, Classic and Dark follow, each set with one line.

---
layout: title
variant: cover
cue: Day 03
scheme: graphite
section: Colour Schemes
subsection: Graphite, Cover
day: Graphite
---

# Object-Oriented Programming

Keep data and the actions that change it together.

---
layout: title
variant: subsection
scheme: graphite
section: Colour Schemes
subsection: Graphite, Subsection
---

# Inheritance

A class that starts from another class

---
layout: code
scheme: graphite
section: Colour Schemes
subsection: Graphite, Code
day: Graphite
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
print(ana.name)  # [!code hl]
```

::output::

```text
Ana
```

---
layout: exercise
activity: hands-on
time: 20 min
scheme: graphite
section: Colour Schemes
subsection: Graphite, Hands-on
day: Graphite
---

::heading::

# Constructor Values

::default::

Store every constructor value on `self`.

::check::

Creating `Character("Ayla", 100)` gives a health of `100`.

---
layout: media
scheme: graphite
section: Colour Schemes
subsection: Graphite, Diagram
day: Graphite
---

::heading::

# If Statement

::visual::

<DecisionDiagram input="Height in cm" question="At least 138 cm?" :outcomes="[{ when: '138+', label: 'True', tone: 'good' }, { when: '137', label: 'False', tone: 'bad' }]" />

---
layout: default
scheme: graphite
section: Colour Schemes
subsection: Graphite, Callouts
day: Graphite
---

# Callouts

<Callout type="note">

The name `self` is a convention; Python passes the object in for you.

</Callout>
<Callout type="tip">

Name methods with verbs: `take_leave`, `add_leave`.

</Callout>

---
layout: title
variant: cover
cue: Day 03
scheme: classic
section: Colour Schemes
subsection: Classic, Cover
day: Classic
---

# Object-Oriented Programming

Keep data and the actions that change it together.

---
layout: title
variant: subsection
scheme: classic
section: Colour Schemes
subsection: Classic, Subsection
---

# Inheritance

A class that starts from another class

---
layout: code
scheme: classic
section: Colour Schemes
subsection: Classic, Code
day: Classic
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
print(ana.name)  # [!code hl]
```

::output::

```text
Ana
```

---
layout: exercise
activity: quiz
scheme: classic
section: Colour Schemes
subsection: Classic, Quiz
day: Classic
---

::heading::

# Which Line Creates an Object?

::default::

<Choices code :options="[{ text: 'class Employee:' }, { text: 'ana = Employee(&quot;Ana&quot;)', correct: true }, { text: 'def __init__(self):' }, { text: 'self.name = name' }]" />

---
layout: media
scheme: classic
section: Colour Schemes
subsection: Classic, Class Relations
day: Classic
---

::heading::

# Inheritance

::visual::

<ClassRelation kind="is-a">
<template #from><ClassCard name="Character" :methods="['use_skill']" /></template>
<ClassCard name="Knight" parent="Character" :methods="[{ name: 'use_skill', tag: 'override', state: 'override' }]" />
<ClassCard name="Mage" parent="Character" :methods="[{ name: 'use_skill', tag: 'override', state: 'override' }]" />
</ClassRelation>

---
layout: title
variant: cover
cue: Day 03
scheme: dark
section: Colour Schemes
subsection: Dark, Cover
day: Dark
---

# Object-Oriented Programming

Keep data and the actions that change it together.

---
layout: title
variant: subsection
scheme: dark
section: Colour Schemes
subsection: Dark, Subsection
---

# Inheritance

A class that starts from another class

---
layout: code
scheme: dark
section: Colour Schemes
subsection: Dark, Code
day: Dark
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
print(ana.name)  # [!code hl]
```

::output::

```text
Ana
```

---
layout: exercise
activity: hands-on
time: 20 min
scheme: dark
section: Colour Schemes
subsection: Dark, Hands-on
day: Dark
---

::heading::

# Constructor Values

::default::

Store every constructor value on `self`.

::check::

Creating `Character("Ayla", 100)` gives a health of `100`.

---
layout: media
scheme: dark
section: Colour Schemes
subsection: Dark, Diagram
day: Dark
---

::heading::

# If Statement

::visual::

<DecisionDiagram input="Height in cm" question="At least 138 cm?" :outcomes="[{ when: '138+', label: 'True', tone: 'good' }, { when: '137', label: 'False', tone: 'bad' }]" />

---
layout: default
scheme: dark
section: Colour Schemes
subsection: Dark, Callouts
day: Dark
---

# Callouts

<Callout type="note">

The name `self` is a convention; Python passes the object in for you.

</Callout>
<Callout type="tip">

Name methods with verbs: `take_leave`, `add_leave`.

</Callout>
