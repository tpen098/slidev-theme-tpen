---
name: slidev-theme-tpen
description: Write or revise Slidev decks that use the tpen theme (slidev-theme-tpen). Use when a deck's headmatter says `theme: tpen` or points at this theme, or when asked to make teaching slides in this style. Covers deck setup, picking a layout and component for each slide, the design rules, and how to check the result.
---

# Writing Decks with slidev-theme-tpen

This skill turns lesson content into slides that look like every other deck made with the theme. Read it fully before writing the first slide.

Reference files in this repo, to open when a detail is needed:

- `docs/usage.md`: headmatter, frontmatter keys and every layout with its slots
- `docs/components.md`: every component and its props
- `docs/design-rules.md`: the full rulebook, with reasons
- `gallery/pages/*.md`: a working example of every template. Copy from these.

## 1. Set Up the Deck

```yaml
---
theme: tpen
layout: title
variant: cover
cue: Day 03
title: Object-Oriented Programming
routerMode: hash
themeConfig:
  course: Python Fundamentals
defaults:
  session: Day 03 · Object-Oriented Programming
---

# Object-Oriented Programming

Keep data and the actions that change it together.
```

- `session` reads "header label · footer topic".
- Give every content slide a `section`, and a `subsection` when the section has parts. The header and progress line come from these.
- Start each section with `layout: title` and `variant: section`, and each subsection with `variant: subsection`.
- End with `layout: end`.

## 2. Plan Before Writing

List the slides first, one line each: headline, layout, main component. Check the list against these rules before writing any slide:

- One idea per slide. Anything that needs smaller text to fit becomes two slides.
- An example comes before each exercise.
- Code is cropped to the lines that matter.

## 3. Pick the Layout

| The slide shows | Layout | Notes |
| --- | --- | --- |
| Opening, section start, closing, a discussion question or a quote | `title` | `variant`: `cover`, `section`, `subsection`, `prompt`, `close` |
| Prose, a list, cards, numbered steps | `default` | `cols: 2/3/4` and the `items` slot for cards, `flow: sequence` for steps |
| Two things side by side | `split` | Slots `lead`, `left`, `right` |
| Code with output, a trace or a prediction | `code` | Slots `heading`, `default`, `output`, `visual` |
| An exercise, challenge, hands-on task, quiz or refactor | `exercise` | `activity` and `time`; slots `heading`, `default`, `starter`, `check` |
| A diagram, screenshot, picture or video | `media` | Slots `heading`, `visual`, `caption` |

Named slots are written on their own line: `::heading::`, `::default::`, `::output::`.

## 4. Pick the Component

| Need | Component |
| --- | --- |
| A note, tip, warning or fact | `Callout` |
| A term and its meaning | `Definition` |
| A table | `DataTable` around a markdown table |
| A program run with typed input | `ConsoleTranscript` (in the `output` slot) |
| A long run that scrolls | `ScrollingTranscript` |
| Runs that succeed and fail | `TraceCases` |
| Variable values changing step by step | `VariableState` (in the `visual` slot) |
| Names pointing at objects | `MemoryDiagram` |
| Function calls in progress | `CallStack` |
| Shell commands | `Terminal` |
| A fix or a common mistake | `BeforeAfter` |
| The parts of one line | `CodeAnatomy` |
| A traceback explained | `ErrorExplained` |
| Steps in order | `FlowDiagram` |
| One test, two outcomes | `DecisionDiagram` |
| `if`, `elif`, `else` | `ChainDiagram` |
| A loop of steps | `CycleDiagram` |
| Messages between parts | `SequenceDiagram` |
| Layers of a program | `LayerStack` |
| One thing used by many | `HubDiagram` |
| A class, objects, collections | `ClassCard`, `ObjectCard`, `ObjectCollection` |
| Inheritance or composition | `ClassTree`, `ClassRelation` |
| Lists, strings, grids, nested data, sets | `DataStrip`, `RecordTable`, `NestedTree`, `SetBox`, `SetVenn` |
| Folders and files | `FileTree` |
| Anything else with boxes and arrows | `GridDiagram` |
| Multiple choice, true or false | `Choices`, `TrueFalse` |
| Put lines in order, fill gaps, match pairs | `OrderLines`, `FillBlank`, `Matching` |
| A longer lab | `LabBrief` |
| An app or web page | `WindowFrame` around a real screenshot |
| A screenshot with numbered parts | `AnnotatedImage` |
| Logos | `LogoRow` |

Never use Mermaid. When nothing fits, use `GridDiagram`, or add a deck component as `docs/extending.md` describes.

## 5. Write Each Slide

Headlines:

- Title Case nouns: "Object Creation", "Loop Tracing". A question is fine for predictions: "What Prints?"
- Two to four words. No leading "The".
- Never start with code. Write "List Appending", not "`append()`".

Text:

- Subtext is one line, and only when it adds something the headline and visual don't.
- Never start a sentence with code. Write "Calling `area()` returns 12", not "`area()` returns 12".
- Don't repeat the headline or subtext in code comments.
- Exercise steps are bullets or one sentence.
- Say "Output", not "Console", and "Variables", not "Current Variable".

Code:

- Fenced blocks with a language. Add `{lines:true}` for line numbers.
- Set `codeSize: dense` for long lines and `codeSize: tight` only when a listing must stay whole. Never set font sizes.
- Set `file:` for the file label.
- Mark changes with `# [!code ++]`, `# [!code --]` and `# [!code hl]`.
- Output goes below. Use `outputPosition: aside` only for short output that compares better in columns.

Steps and traces:

- Drive values from `$clicks`, for example `:step="$clicks"` or `value: [0, 2, 7][$clicks] ?? 7`.
- Set `clicks: N` in the frontmatter when no other element creates the steps.
- Traces start blank. No "No output." placeholders.
- In long loops, one step is one full round of the loop.

Activities:

- Set `activity:` (`exercise`, `challenge`, `hands-on`, `quiz`, `refactor`) and `time:`. The label and colour follow.
- Every exercise has a `check` slot that says how a student knows they're done.
- Labs name the files, the expected behaviour and the checks.

Pictures:

- Put files in the deck's `images/` folder and write `<img src="/images/name.png" alt="...">`.
- Use real screenshots. Never fake an interface.
- Components take pictures through slots.

Spacing and size:

- Leave gaps to the layouts. They put 32px between the headline block and the content, 24px between blocks, 12px under the headline and 8px between items in a group.
- Nothing in the content may be as large as the headline. Use colour or weight to make something stand out.

Never:

- Inline `style=` attributes, per-slide classes or hex colours.
- Presenter notes, unless asked.

## 6. Check the Result

1. Build: `npx slidev build slides.md`. Fix every error.
2. Open the deck (`npx slidev slides.md`) and look at every slide, at every step. Check that nothing runs past the footer rule, nothing wraps badly and arrows meet their boxes.
3. Read every headline and the first word of every sentence against section 5.
4. Press D and look through the deck again in dark mode.
5. Run the checklist at the end of `docs/design-rules.md`.

When a slide fails a check, fix it by splitting or cutting, never by shrinking.
