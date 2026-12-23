# Components

Every component the theme registers, grouped as in the gallery. Slidev registers them by name, so a deck uses them without imports.

Props marked `at` take a step number: the item appears on that step. Props marked `step` take the current step, usually `$clicks`. A `tone` prop takes one of the [tones](usage.md#tones).

Array and object props are written with Vue binding (`:items="[...]"`). Inside a double-quoted attribute, write inner strings with single quotes, and a literal double quote as `&quot;`.

## Contents

- [Text and Content](#text-and-content)
- [Code](#code)
- [Program State](#program-state)
- [Activities](#activities)
- [Flow Diagrams](#flow-diagrams)
- [Data Diagrams](#data-diagrams)
- [Media](#media)
- [Inline Pieces](#inline-pieces)
- [Frame Parts](#frame-parts)

## Text and Content

### Callout

A full-width note, tip, warning or fact.

| Prop | Type |
| --- | --- |
| `type` | `note` (default), `tip`, `warning` or `fact` |
| `title` | Replaces the type name |

```md
<Callout type="tip">

Name methods with verbs: `take_leave`, `add_leave`.

</Callout>
```

### LessonPanel

A labelled panel, used by the layouts for output. Use it for an example run or any boxed block with a title.

| Prop | Type |
| --- | --- |
| `label` | Panel title |
| `tone` | Default `neutral` |

### IconCard

A card with an icon, title and text. Put several in a `default` layout's `items` slot or a `CardRow`.

| Prop | Type |
| --- | --- |
| `icon` | An icon class, such as `i-carbon-hourglass` ([Carbon icons](https://icones.js.org/collection/carbon)) |
| `title` | Card title |
| `tag` | Small label in the corner |

### Definition

A term with its kind, an example and a contrast.

| Prop | Type |
| --- | --- |
| `term` | The word being defined |
| `kind` | Such as `noun` |
| `example` | Shown as code |
| `contrast` | What it is not |

The slot holds the definition.

### BigNumber

One figure with a label and a source.

| Prop | Type |
| --- | --- |
| `value` | The figure |
| `label` | What it measures |
| `source` | Where it comes from |

### DataTable

Styles a markdown table placed in its slot.

| Prop | Type |
| --- | --- |
| `tight` | Smaller rows for longer tables, in every layout including exercises |
| `code` | Monospace first column |

### Checklist

A list with check marks.

| Prop | Type |
| --- | --- |
| `items` | Strings, or `{ text, done, code }` |
| `all` | Marks every item done |

### Agenda

A session timetable.

| Prop | Type |
| --- | --- |
| `items` | `{ time, label, kind: 'break', current }[]` |

### ProfileCard

A speaker card. Put the photo in the slot as an `<img>`.

| Prop | Type |
| --- | --- |
| `name` | Name |
| `role` | Role or title |

### ContactLinks

A list of links with readable addresses.

| Prop | Type |
| --- | --- |
| `links` | `{ label, href, address }[]` |

### CardRow

Lays out cards or objects side by side. Cards keep their size; a `DataTable` in the row takes the room left and wraps its text to fit.

| Prop | Type |
| --- | --- |
| `align` | `start`, `center` or `end` |
| `wrap` | Lets cards wrap to a second row |

## Code

Listings themselves are fenced code blocks in the `code` layout. These components add to them.

### BeforeAfter

Two versions of the same code with a reason.

| Prop | Type |
| --- | --- |
| `variant` | `refactor` (default), `mistake` or `compare` |
| `left`, `right` | Replace the column titles |
| `direction` | `row` (default) or `stack` |

Slots: `before`, `after`, `why`.

~~~md
<BeforeAfter variant="mistake">
<template #before>

```python
total = total + n
```

</template>
<template #after>

```python
total += n
```

</template>
<template #why>Same result, shorter to read.</template>
</BeforeAfter>
~~~

### CodeAnatomy

One line of code with each part labelled.

| Prop | Type |
| --- | --- |
| `parts` | `{ code, label, tone }[]`. Parts without a label are plain glue such as `.` or `(` |
| `size` | `regular` (default) or `large` |

### ErrorExplained

A traceback (in the slot) with its parts explained.

| Prop | Type |
| --- | --- |
| `parts` | `{ label, value }[]`, such as Where, Kind and Why |

### Terminal

A dark terminal window with commands and their output.

| Prop | Type |
| --- | --- |
| `lines` | `{ cmd }` or `{ out }`, each with an optional `at` |
| `title` | Window title |
| `prompt` | Default `$` |
| `step` | Current step |

## Program State

### ConsoleTranscript

A program run, with typed input styled apart from output.

| Prop | Type |
| --- | --- |
| `lines` | `{ prompt, input, text, at, inputAt }[]` |
| `step` | Current step. Lines with a later `at` stay hidden. |
| `compactInputs` | Puts several prompts on one line |

### ScrollingTranscript

A long run that scrolls up as steps advance, keeping a fixed number of rows.

| Prop | Type |
| --- | --- |
| `lines` | As in `ConsoleTranscript` |
| `step` | Current step |
| `rows` | Rows shown, default 8 |

### TraceCases

Several example runs, one per step, marked as success or failure.

| Prop | Type |
| --- | --- |
| `label` | Panel title |
| `cases` | `{ label, tone: 'success' \| 'failure', lines }[]` |
| `step` | Current step |
| `compactInputs` | As in `ConsoleTranscript` |

### VariableState

Variables and their values, grouped by role. A value is outlined only when it changes.

| Prop | Type |
| --- | --- |
| `label` | Panel title, usually `Variables` |
| `groups` | `{ label, variables: { name, value }[] }[]` |

Drive the values from `$clicks` for a trace:

```md
<VariableState label="Variables" :groups="[{ label: 'Variables', variables: [{ name: 'total', value: [0, 2, 7][$clicks] ?? 7 }] }]" />
```

### DataStrip

A list or string as indexed cells.

| Prop | Type |
| --- | --- |
| `label` | Variable name |
| `values` | The items |
| `active` | Indices to highlight |
| `start`, `stop` | A slice to mark |
| `variant` | `compact` or `sequence` |
| `negative` | Shows negative indices too |

### RecordTable

A list of rows as a grid with indices.

| Prop | Type |
| --- | --- |
| `label` | Variable name |
| `rows` | Rows of values |
| `activeRow` | Row to highlight |
| `activeCell` | `[row, column]` to highlight |
| `hideIndices` | Hides the index labels |

## Activities

### ActivityLabel

The coloured label under an activity's headline. The layouts add it from the `activity` frontmatter, so use the component directly only inside tables or cards.

| Prop | Type |
| --- | --- |
| `activity` | `exercise`, `challenge`, `hands-on`, `quiz` or `refactor` |
| `label` | Replaces the text |
| `time` | Such as `5 min` |
| `mode` | Such as `Pairs` |

### Choices

Multiple choice. The correct answer is revealed on its step.

| Prop | Type |
| --- | --- |
| `options` | `{ text, correct }[]` |
| `code` | Shows options as code |
| `at` | Step that reveals the answer, default 1 |
| `columns` | `1` or `2` (default) |

### TrueFalse

Statements answered true or false, with an optional reason.

| Prop | Type |
| --- | --- |
| `statements` | `{ text, answer, why }[]` |
| `at` | Step that reveals the answers |
| `oneByOne` | Reveals one answer per step |

### OrderLines

Shuffled lines that are put back in order on the reveal.

| Prop | Type |
| --- | --- |
| `lines` | The lines in their correct order |
| `shuffle` | The order to show them in, as indices |
| `label` | Panel title |
| `at` | Step that reveals the order |

### FillBlank

Code with gaps. Write each gap as `[[answer]]`.

| Prop | Type |
| --- | --- |
| `code` | The code with gaps |
| `file` | File label |
| `at` | Step that fills the gaps |

### Matching

Two columns to match.

| Prop | Type |
| --- | --- |
| `pairs` | `{ left, right }[]` in matching order |
| `order` | The order to show the right column in |
| `code` | Shows the left column as code |
| `at` | Step that reveals the matches |

### LabBrief

A longer lab: the task in the slot, requirements and checkpoints.

| Prop | Type |
| --- | --- |
| `requirements` | What the finished program does |
| `checkpoints` | Stages to reach in order |

### TrackChoice

A choice between parallel project tracks.

| Prop | Type |
| --- | --- |
| `tracks` | `{ name, file, text, icon }[]` |

### ThinkPairShare

Timed steps for a group activity.

| Prop | Type |
| --- | --- |
| `steps` | `{ time, text, label }[]` |

## Flow Diagrams

All diagrams draw plain arrows and size to the space they have. Step props (`at`) on nodes and edges reveal them one by one.

### FlowDiagram

Steps joined by arrows, in a row or a column.

| Prop | Type |
| --- | --- |
| `steps` | `{ label, sub, tone, shape, link, code, at }[]`. `link` labels the arrow to the next step. |
| `inputs` | Extra steps that merge into one step |
| `into` | Index of the step the inputs merge into |
| `direction` | `row` (default) or `column` |
| `label` | Accessible description |

### DecisionDiagram

An input, a question and its outcomes.

| Prop | Type |
| --- | --- |
| `input`, `inputSub` | The value going in |
| `question` | The test |
| `outcomes` | `{ when, label, sub, tone, at }[]` |

### ChainDiagram

An `if`, `elif`, `else` chain.

| Prop | Type |
| --- | --- |
| `tests` | `{ test, label, tone }[]` in order |
| `fallback` | `{ label, tone }` for the `else` branch |
| `yes`, `no` | Arrow labels, default `True` and `False` |

### CycleDiagram

Steps in a loop, such as an event loop.

| Prop | Type |
| --- | --- |
| `steps` | `{ label, sub, tone, link }[]` |
| `center` | Text in the middle |
| `current` | Index of the highlighted step |
| `height` | Height in pixels, default 300 |

### SequenceDiagram

Messages between actors over time.

| Prop | Type |
| --- | --- |
| `actors` | Actor names |
| `messages` | `{ from, to, label, kind: 'request' \| 'response', at }[]` with actor indices |

### LayerStack

Layers of a program, top to bottom.

| Prop | Type |
| --- | --- |
| `layers` | `{ label, sub, tone }[]` |
| `link` | Label on the arrows between layers |

### HubDiagram

One core with spokes around it.

| Prop | Type |
| --- | --- |
| `core` | `{ label, sub }` |
| `spokes` | `{ label, sub, tag, highlight }[]` |

### GridDiagram

The fallback for any other diagram: nodes on a grid, joined by edges.

| Prop | Type |
| --- | --- |
| `nodes` | See below |
| `edges` | See below |
| `columns` | Number of grid columns |
| `gapX`, `gapY` | Gaps in pixels |

A node is `{ id, label, sub, items, tone, shape, code, row, col, rowSpan, colSpan, at, active }`. Shapes are `box` (default), `pill`, `decision`, `io`, `plain` and `frame`.

An edge is `{ from, to, label, kind, tone, dashed, curve, fromSide, toSide, at }`. Kinds are `flow` (default), `is-a`, `has`, `built-by` and `link`. `curve` is `true` or `arc`. Sides are `top`, `right`, `bottom` and `left`.

A slot named `node-<id>` replaces a node's content with anything, such as a `ClassCard`.

### Diagram

The engine under `GridDiagram`. Use it directly with `layout="absolute"` to place nodes by percentage (`x`, `y`) inside a box of a set `height`.

### Connector

A single arrow of one kind, for legends and inline use.

| Prop | Type |
| --- | --- |
| `kind` | `flow`, `is-a`, `has` or `built-by` |
| `label` | Text on the arrow |
| `direction` | `right`, `left`, `down` or `up` |
| `length` | Length in pixels |

## Data Diagrams

### ClassCard

A class with its attributes and methods.

| Prop | Type |
| --- | --- |
| `name` | Class name |
| `parent` | Parent class, shown in the title |
| `attributes`, `methods` | Strings, or `{ name, tag, state }` with state `inherited`, `new`, `override` or `hidden` |
| `abstract` | Marks the class abstract |
| `active` | Member names to highlight |
| `compact`, `wide` | Size variants |

### ObjectCard

An object with its field values.

| Prop | Type |
| --- | --- |
| `name` | Variable name |
| `type` | Class name |
| `fields` | `{ name, value, private, extra }[]` |
| `methods` | Strings, or `{ name, extra, label }` |
| `active`, `hidden`, `compact`, `callable` | State and size variants |

### ObjectCollection

An object that holds other objects, such as a team of employees.

| Prop | Type |
| --- | --- |
| `name`, `type` | Variable and class name |
| `rows` | `{ id, label, type, detail }[]` |
| `idLabel`, `detailLabel` | Column titles |
| `active`, `added`, `removed`, `missing` | Row ids to mark |
| `showType` | Shows a type column |

### ClassRelation

Two or more classes joined by one relationship. The owner or parent goes in the `from` slot, the others in the default slot.

| Prop | Type |
| --- | --- |
| `kind` | `is-a`, `has-one`, `has-many` or `built-by` |
| `direction` | `down` (default) or `right` |
| `label` | Text on the link |

### ClassTree

A parent class (in the `parent` slot) above its subclasses (in the default slot). With `direction="right"` the parent sits on the left and the subclasses stack on the right, which suits many subclasses or long class names. `--tree-gap` sets the space between subclasses.

| Prop | Type |
| --- | --- |
| `direction` | `down` (default) or `right` |
| `relation` | Text on the link |
| `label` | Accessible description |

### MemoryDiagram

Names pointing at objects, to show references and copies.

| Prop | Type |
| --- | --- |
| `names` | `{ name, to, at }[]`, where `to` is an object id |
| `objects` | `{ id, type, value, items, tone }[]` |

### CallStack

Function frames, newest on top.

| Prop | Type |
| --- | --- |
| `frames` | `{ name, vars, note, state: 'active' \| 'waiting' \| 'done' }[]` |

### TaskTimeline

Tasks over time, for waiting and concurrency.

| Prop | Type |
| --- | --- |
| `rows` | `{ label, spans: { from, to, label, kind, at }[] }[]` |
| `total` | Length of the time axis |
| `tick` | Axis step |
| `step` | Current step |
| `marker`, `markerLabel` | A time to mark |

### FileTree

A folder layout written as an indented outline.

| Prop | Type |
| --- | --- |
| `tree` | One item per line, indented by two spaces per level. End folders with `/`. Start a line with `+ ` to mark it new or `~ ` to dim it, and end it with two spaces, `# ` and a note. |

### NestedTree

Nested dictionaries and lists, with an optional path highlighted.

| Prop | Type |
| --- | --- |
| `value` | The data |
| `path` | Keys and indices to highlight |

### SetVenn

Two sets as a Venn diagram.

| Prop | Type |
| --- | --- |
| `label` | Accessible description |
| `leftLabel`, `rightLabel` | Set names |
| `leftOnly`, `both`, `rightOnly` | Items in each region |
| `shade` | Regions to shade: `left`, `both`, `right` |

### SetBox

One set as a box of items, showing additions and removals.

| Prop | Type |
| --- | --- |
| `name` | Variable name |
| `items` | The items |
| `active` | Item just added |
| `removed` | Item just removed |
| `hidden` | Hides the box |

## Media

### WindowFrame

Marks content as an app window or a web page.

| Prop | Type |
| --- | --- |
| `title` | Window title |
| `url` | Shows an address bar instead |
| `width` | `small`, `medium`, `large`, `full` or pixels |

### AnnotatedImage

A screenshot with numbered markers. The picture goes in the `image` slot, the steps in the default slot as a list.

| Prop | Type |
| --- | --- |
| `markers` | `{ x, y }[]` in percent |
| `width` | Picture width in pixels |

### ImagePair

Two pictures side by side, in the `left` and `right` slots.

| Prop | Type |
| --- | --- |
| `captions` | `[left, right]` |

### LogoRow

Logos (as `<img>` in the slot) at one height. On a dark slide the row sits on a light plate, so dark logos such as Django's stay visible.

| Prop | Type |
| --- | --- |
| `height` | Height in pixels |
| `plate` | `auto` (default: a light plate on dark slides only), `always` or `never` |

### LessonVideo

A YouTube video. It shows a still with a play button and plays in place during the talk. Put the still in the slot as an `<img>`.

| Prop | Type |
| --- | --- |
| `video` | YouTube video id |
| `title` | Title |
| `start` | Start time in seconds |

### ResourceLink

A link with a QR code.

| Prop | Type |
| --- | --- |
| `href` | The address |
| `label` | Link text |
| `address` | Readable address shown under the label |
| `size` | `regular` or `small` |

### BarChart

A simple bar chart.

| Prop | Type |
| --- | --- |
| `bars` | `{ label, value, display, highlight }[]` |
| `unit` | Unit after each value |
| `max` | Axis maximum |
| `label` | Accessible description |

## Inline Pieces

### Tag

A small coloured label inside text. Takes a `tone`.

### Key

A keyboard key: `<Key>F5</Key>`.

### Answer

A true, false, correct or wrong mark.

| Prop | Type |
| --- | --- |
| `value` | `true` or `false`, shown as True or False |
| `correct`, `wrong` | Shows a correct or try-again mark instead |

## Frame Parts

### SlideFrame

The frame every layout is built on: header, footer, progress line, activity label and colour scheme. Use it in a deck's own layouts (see [Extending](extending.md)).

| Prop | Type |
| --- | --- |
| `tone` | Accent tone |
| `activity` | Activity type |
| `chrome` | `false` hides the header |
| `footer` | `false` hides the footer |
| `defaultCanvas` | Background when the slide sets none |

### StepControl

The "Step n of N" control in the footer. The frame adds it.

### NestedTreeBranch

Used inside `NestedTree`.
