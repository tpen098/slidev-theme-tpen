---
layout: title
variant: section
section: Structure
---

# Structure

Opening, dividing and closing a session

---
layout: title
variant: cover
cue: Day 03
section: Structure
subsection: Cover
day: Existing
---

# Object-Oriented Programming

Keep data and the actions that change it together.

---
layout: title
variant: subsection
section: Structure
subsection: Subsection Divider
---

# Subsection Divider

Starts a subsection inside a section, on the light canvas

---
layout: default
section: Structure
subsection: Agenda
day: New
---

# Today

<Agenda :items="[{ time: '9:00', label: 'Opening and recap' }, { time: '9:30', label: 'Classes and Objects', current: true }, { time: '10:45', label: 'Break', kind: 'break' }, { time: '11:00', label: 'Relationships' }, { time: '12:30', label: 'Lunch', kind: 'break' }, { time: '1:30', label: 'Lab session' }]" />

---
layout: default
flow: sequence
section: Structure
subsection: Learning Objectives
day: New
---

# By the End, You Can

::items::

<li>

## Write

A class with attributes and methods

</li>
<li>

## Change

Objects and their state through methods

</li>
<li>

## Reuse

A class through inheritance

</li>

---
layout: default
cols: 4
section: Structure
subsection: Recap
day: Existing
---

# Day 2 Recap

What can we already do?

::items::

<section>

## Lists & Tuples

Items in order, by index

</section>
<section>

## Dictionary & Set

Lookup by key, unique items

</section>
<section>

## Strings

Slice, format and split text

</section>
<section>

## Files

Read and write saved data

</section>

---
layout: title
variant: prompt
section: Structure
subsection: Discussion Prompt
day: Existing
---

# What do a bank account and a game character have in common?

Think for a minute, then share with your neighbour.

---
layout: title
variant: prompt
section: Structure
subsection: Quote
day: Existing
---

> Water drops pierce the stone.

<cite>Filipino proverb</cite>

---
layout: title
variant: prompt
section: Structure
subsection: Break
day: New
---

# Break

15 minutes · back at 10:45

---
layout: default
section: Structure
subsection: Questions
day: New
---

# Questions?

Anything unclear about classes before we add inheritance?

<Callout type="note" title="If the room is quiet">

What is the difference between a class and an object?

</Callout>

---
layout: default
section: Structure
subsection: About the Instructor
day: New
---

# Your Instructor

<ProfileCard name="Stephen Singer" role="Software Engineer · Tech Educator">

Two lines about your background go here, kept short.

</ProfileCard>

---
layout: default
section: Structure
subsection: Key Takeaways
day: New
---

# Key Takeaways

<Checklist all :items="['A class describes; an object holds the values', 'Methods change an object through self', 'A subclass adds or overrides, never copies']" />

---
layout: end
section: Structure
subsection: Closing
day: Merged
---

# Thank You!

Stephen Singer · contact@example.com

<ContactLinks :links="[{ label: 'LinkedIn', href: 'https://www.linkedin.com/', address: 'linkedin.com/in/your-name' }, { label: 'GitHub', href: 'https://github.com/tpen098', address: 'github.com/tpen098' }]" />
