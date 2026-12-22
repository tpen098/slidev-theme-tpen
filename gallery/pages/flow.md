---
layout: title
variant: section
section: Flow Diagrams
---

# Flow Diagrams

Boxes and plain arrows, built as components

---
layout: media
section: Flow Diagrams
subsection: Flow
day: New
---

::heading::

# A Request, Step by Step

::visual::

<FlowDiagram :steps="[{ label: 'Browser', sub: 'GET /employees', link: 'request' }, { label: 'Flask', sub: 'list_employees()', tone: 'concept', link: 'response' }, { label: 'HTML page', sub: 'a table' }]" />

---
layout: media
section: Flow Diagrams
subsection: Flow with Inputs
day: New
---

::heading::

# Distance Between Points

::visual::

<FlowDiagram :inputs="[{ label: 'x1, x2', code: true }, { label: 'y1, y2', code: true }]" :steps="[{ label: 'subtract and square', link: 'sum' }, { label: 'square root', link: 'print' }, { label: 'distance', tone: 'good' }]" />

---
layout: media
section: Flow Diagrams
subsection: Decision
day: New
---

::heading::

# If Statement

::visual::

<DecisionDiagram input="Height in cm" question="At least 138 cm?" :outcomes="[{ when: '138+', label: 'True', sub: 'can ride', tone: 'good' }, { when: '137', label: 'False', sub: 'cannot ride', tone: 'bad' }]" />

---
layout: media
section: Flow Diagrams
subsection: Chain
day: New
---

::heading::

# Traffic Light

::visual::

<ChainDiagram :tests="[{ test: 'green?', label: 'Go' }, { test: 'yellow?', label: 'Wait', tone: 'wait' }, { test: 'red?', label: 'Stop', tone: 'bad' }]" :fallback="{ label: 'Malfunction' }" />

---
layout: media
section: Flow Diagrams
subsection: Cycle
day: New
---

::heading::

# The Event Loop

::visual::

<CycleDiagram center="app.display()" :current="0" :steps="[{ label: 'Wait', sub: 'nothing runs', link: 'click' }, { label: 'Event', sub: 'click, type', link: 'calls' }, { label: 'React', sub: 'run command', link: 'done' }]" />

---
layout: media
section: Flow Diagrams
subsection: Sequence
day: New
---

::heading::

# Browser and Server

::visual::

<SequenceDiagram :actors="['Browser', 'Flask']" :messages="[{ from: 0, to: 1, label: 'GET /employees' }, { from: 1, to: 0, label: 'HTML page' }, { from: 0, to: 1, label: 'POST /leave' }, { from: 1, to: 0, label: 'redirect to /employees' }]" />

---
layout: media
section: Flow Diagrams
subsection: Grid Diagram
day: New
---

::heading::

# Function Composition

::visual::

<GridDiagram :columns="4" :nodes="[{ id: 'x', label: 'x1, x2', code: true, row: 1, col: 1 }, { id: 'y', label: 'y1, y2', code: true, row: 2, col: 1 }, { id: 'sx', label: 'sub', row: 1, col: 2 }, { id: 'sy', label: 'sub', row: 2, col: 2 }, { id: 'px', label: 'pow', row: 1, col: 3 }, { id: 'py', label: 'pow', row: 2, col: 3 }, { id: 'add', label: 'add → sqrt', tone: 'concept', row: 1, col: 4, rowSpan: 2 }]" :edges="[{ from: 'x', to: 'sx' }, { from: 'y', to: 'sy' }, { from: 'sx', to: 'px' }, { from: 'sy', to: 'py' }, { from: 'px', to: 'add' }, { from: 'py', to: 'add' }]" />


---
layout: media
section: Flow Diagrams
subsection: Free Layout Diagram
day: New
---

::heading::

# Request Path

::visual::

<Diagram layout="absolute" :height="300" :nodes="[{ id: 'user', label: 'Browser', x: 12, y: 50 }, { id: 'app', label: 'Flask app', tone: 'concept', x: 50, y: 50 }, { id: 'db', label: 'employees.json', code: true, x: 88, y: 20 }, { id: 'tpl', label: 'list.html', code: true, x: 88, y: 80 }]" :edges="[{ from: 'user', to: 'app', label: 'GET /' }, { from: 'app', to: 'db', label: 'reads' }, { from: 'app', to: 'tpl', label: 'renders' }]" />

---
layout: media
section: Flow Diagrams
subsection: Layers
day: New
---

::heading::

# Three Layers

::visual::

<LayerStack :layers="[{ label: 'Window', sub: 'desktop.py' }, { label: 'Manager', sub: 'company.py', tone: 'concept' }, { label: 'Records', sub: 'employee.py' }]" />

---
layout: media
section: Flow Diagrams
subsection: Hub
day: Merged
---

::heading::

# One Core, Three Faces

::visual::

<HubDiagram :core="{ label: 'Company and Employee classes', sub: 'written on Day 3' }" :spokes="[{ label: 'Desktop', sub: 'guizero window', tag: 'Day 3' }, { label: 'Tests', sub: 'pytest checks', tag: 'Today', highlight: true }, { label: 'Website', sub: 'Flask forms', tag: 'Today', highlight: true }]" />

---
layout: default
section: Flow Diagrams
subsection: Connectors
day: New
---

# Arrow Kinds

The one arrow set every diagram shares

<DataTable>

| Arrow | Kind | Meaning |
| --- | --- | --- |
| <Connector kind="flow" /> | Flow | Data or control moves on |
| <Connector kind="is-a" /> | Is a | Subclass to parent, hollow head |
| <Connector kind="has" /> | Has | Owner to what it holds, diamond at the owner |
| <Connector kind="built-by" /> | Built by | Object to its class, dashed |

</DataTable>
