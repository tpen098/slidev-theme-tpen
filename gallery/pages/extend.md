---
layout: title
variant: section
section: Extending
---

# Extending

A deck adds its own components and layouts without forking the theme

---
layout: split
section: Extending
subsection: Deck Component
day: Example
---

# Course Progress

A deck’s own component, drawn with the theme’s tokens

::left::

<ProgressRing :value="75" label="Labs finished" />

::right::

- Lives in the deck’s `components/` folder
- Slidev registers it by its file name
- Uses `--tp-*` variables, so every scheme recolours it

---
layout: statement
section: Extending
subsection: Deck Layout
day: Example
---

# A Statement Slide

A deck’s own layout, built on the theme’s slide frame so the header and footer stay.
