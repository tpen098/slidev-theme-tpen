---
layout: title
variant: section
section: Data Diagrams
---

# Data Diagrams

Classes, objects, memory, collections and time

---
layout: media
section: Data Diagrams
subsection: Class Card
day: Existing
---

::heading::

# A Class

::visual::

<ClassCard name="Employee" :attributes="['employee_id', 'name', '_leave_days']" :methods="['take_leave', 'add_leave', 'rename']" />

---
layout: media
section: Data Diagrams
subsection: Object Card
day: Existing
---

::heading::

# Two Objects

::visual::

<CardRow>
<ObjectCard name="ana" type="Employee" :fields="[{ name: 'name', value: '&quot;Ana&quot;' }, { name: 'leave', value: 12 }]" />
<ObjectCard name="ben" type="Employee" active :fields="[{ name: 'name', value: '&quot;Ben&quot;' }, { name: 'leave', value: 15 }]" />
</CardRow>


---
layout: media
section: Data Diagrams
subsection: Object Collection
day: Existing
---

::heading::

# A Team of Employees

::visual::

<ObjectCollection name="team" type="Team" id-label="employee_id" detail-label="leave" :rows="[{ id: 'E001', label: 'Ana', detail: 12 }, { id: 'E002', label: 'Ben', detail: 15 }, { id: 'E003', label: 'Cy', detail: 9 }]" added="E003" />

---
layout: media
section: Data Diagrams
subsection: Class Relations, Is a
day: Merged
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
layout: media
section: Data Diagrams
subsection: Class Tree
day: Existing
---

::heading::

# One Parent, Two Subclasses

::visual::

<ClassTree direction="right" label="Square and Circle inherit from the abstract class Shape">
  <template #parent>
    <ClassCard compact name="Shape" abstract :methods="[{ name: 'area', tag: 'abstract' }]" />
  </template>
  <ClassCard compact name="Square" parent="Shape" :attributes="[{ name: 'side', state: 'new', tag: 'new' }]" :methods="[{ name: 'area', state: 'override', tag: 'side × side' }]" />
  <ClassCard compact name="Circle" parent="Shape" :attributes="[{ name: 'radius', state: 'new', tag: 'new' }]" :methods="[{ name: 'area', state: 'override', tag: '3.14 × r × r' }]" />
</ClassTree>

---
layout: media
section: Data Diagrams
subsection: Class Relations, Has Many
day: Merged
---

::heading::

# Composition

::visual::

<ClassRelation kind="has-many" direction="right">
<template #from><ClassCard name="Company" :attributes="['items']" :methods="['add', 'find', 'remove']" /></template>
<ClassCard name="Employee" :attributes="['employee_id', 'name']" />
</ClassRelation>

---
layout: media
section: Data Diagrams
subsection: Class Relations, Built By
day: Merged
---

::heading::

# One Class, Many Objects

::visual::

<ClassRelation kind="built-by" direction="right">
<template #from><ClassCard name="Employee" :attributes="['name', 'leave']" /></template>
<ObjectCard name="ana" type="Employee" compact :fields="[{ name: 'name', value: '&quot;Ana&quot;' }, { name: 'leave', value: 12 }]" />
<ObjectCard name="ben" type="Employee" compact :fields="[{ name: 'name', value: '&quot;Ben&quot;' }, { name: 'leave', value: 15 }]" />
</ClassRelation>

---
layout: media
section: Data Diagrams
subsection: Memory Diagram
day: New
---

::heading::

# Two Names, One List

::visual::

<MemoryDiagram :names="[{ name: 'a', to: 'list' }, { name: 'b', to: 'list' }]" :objects="[{ id: 'list', type: 'list', items: [1, 2, 3] }]" />

::caption::

Writing `b = a` copies the arrow, not the list.

---
layout: media
section: Data Diagrams
subsection: Call Stack
day: New
---

::heading::

# Recursion

::visual::

<CallStack :frames="[{ name: '<module>', vars: 'result = ?' }, { name: 'factorial(3)', vars: 'n = 3', note: 'waiting' }, { name: 'factorial(2)', vars: 'n = 2', note: 'waiting' }, { name: 'factorial(1)', vars: 'n = 1', note: '→ 1' }]" />

---
layout: media
section: Data Diagrams
subsection: Task Timeline
day: Existing
---

::heading::

# Three Downloads at Once

::visual::

<TaskTimeline :total="2" :rows="[{ label: 'task 1', spans: [{ from: 0, to: 1.2, label: 'wait' }] }, { label: 'task 2', spans: [{ from: 0.05, to: 1.1, label: 'wait' }] }, { label: 'task 3', spans: [{ from: 0.1, to: 1.3, label: 'wait' }, { from: 1.3, to: 1.6, label: 'work', kind: 'work' }] }]" />

---
layout: media
section: Data Diagrams
subsection: File Tree
day: New
---

::heading::

# Project Layout

::visual::

<FileTree :tree="`
06_web/
  templates/
    base.html
    + list.html  # new
  static/
    base.css
  app.py  # routes live here
`" />

---
layout: media
section: Data Diagrams
subsection: Set Box
clicks: 4
day: Existing
---

::heading::

# Set Changes

::visual::

<SetBox name="attendees" :items="[[], ['Ana'], ['Ana', 'Ben'], ['Ana', 'Ben'], ['Ben']][$clicks] ?? ['Ben']" :active="[undefined, 'Ana', 'Ben', 'Ana', undefined][$clicks]" :removed="[undefined, undefined, undefined, undefined, 'Ana'][$clicks]" />


::caption::

Adding `"Ana"` a second time changes nothing.

---
layout: media
section: Data Diagrams
subsection: Venn
day: Existing
---

::heading::

# Intersection

::visual::

<SetVenn label="set1 and set2" :left-only="['a', 'b']" :both="['c']" :right-only="['d', 'e']" :shade="['both']" />

::caption::

The intersection `set1 & set2` keeps `{"c"}`.

---
layout: media
section: Data Diagrams
subsection: Index Strip
day: Existing
---

::heading::

# Indexing

::visual::

<DataStrip label="scores" variant="sequence" negative :values="[10, 20, 30, 40, 50]" :active="[3]" />

---
layout: media
section: Data Diagrams
subsection: Record Grid
day: Existing
---

::heading::

# Rows and Columns

::visual::

<RecordTable label="staff" :rows="[['&quot;Ana&quot;', '&quot;HR&quot;', 15], ['&quot;Ben&quot;', '&quot;IT&quot;', 9], ['&quot;Cy&quot;', '&quot;Ops&quot;', 12]]" :active-cell="[1, 1]" />

::caption::

The cell `staff[1][1]` holds `"IT"`.

---
layout: media
section: Data Diagrams
subsection: Nested Data Tree
day: New
---

::heading::

# A Nested Dictionary

::visual::

<NestedTree :value="{ name: 'Ana', leave: { used: 3, left: 12 }, skills: ['Python'] }" :path="['leave', 'left']" />

::caption::

The path `emp["leave"]["left"]` leads to `12`.

---
layout: code
section: Data Diagrams
subsection: Variable State
day: Existing
visualPosition: aside
---

::heading::

# Inside a Call

::default::

```python {lines:true}
def withdraw(amount):
    return balance - amount

balance = 500
balance = withdraw(200)
```

::visual::

<VariableState label="Variables" :groups="[{ label: 'Variables', variables: [{ name: 'balance', value: 500 }] }, { label: 'Inside withdraw', variables: [{ name: 'amount', value: 200 }] }, { label: 'Return value', variables: [{ name: 'result', value: 300 }] }]" />
