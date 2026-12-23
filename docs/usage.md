# Usage

How to set up a deck, which frontmatter options the theme reads, and how each layout is filled.

## Deck Setup

The first slide's frontmatter (the headmatter) sets the theme and the deck-wide options.

```yaml
---
theme: tpen                 # or a path such as ../slidev-theme-tpen
layout: title
variant: cover
cue: Day 03
title: Object-Oriented Programming
routerMode: hash            # works on any static host
themeConfig:
  course: Python Fundamentals
  scheme: tpen              # tpen, graphite, classic or dark
defaults:
  session: Day 03 · Object-Oriented Programming
---
```

The theme already sets a 16:9 frame, a 960px canvas, no slide transitions and self-hosted fonts. Decks open in light mode and viewers can switch to dark with the D key; set `colorSchema: light` or `colorSchema: dark` to lock it. See [Theming](theming.md#light-and-dark-mode).

### themeConfig

| Key | Type | What it does |
| --- | --- | --- |
| `course` | string | Course or event name, shown in the footer. |
| `scheme` | string | Colour scheme for the whole deck: `tpen` (default), `graphite`, `classic` or `dark`. |
| `fonts` | `{ sans, display, mono }` | Font stacks. See [Theming](theming.md#fonts). |
| `colors` | object | Token overrides without the `--tp-` prefix. See [Theming](theming.md#token-overrides). |

## Slide Frontmatter

Every layout reads these keys. Put repeated values in `defaults` in the headmatter.

| Key | Example | What it does |
| --- | --- | --- |
| `section` | `Classes` | Section name in the header. Starts a new segment of the progress line. |
| `subsection` | `Attributes` | Subsection name in the header, after the section. |
| `session` | `Day 03 · OOP` | The part before ` · ` shows on the right of the header, the rest in the footer. |
| `day` | `Day 03` | Overrides the right side of the header. |
| `headerTitle` | `Recap` | Overrides the section name in the header. |
| `codeSize` | `dense` | `regular` (20px), `dense` (16px) or `tight` (14px). `compact` is read as `dense`. |
| `activity` | `exercise` | Marks the slide as an activity: `exercise`, `challenge`, `hands-on`, `quiz` or `refactor`. Sets the label and the colour. |
| `activityLabel` | `Challenge · Optional` | Replaces the label text. |
| `time` | `10 min` | Shown in the activity label. |
| `mode` | `Pairs` | Shown in the activity label. |
| `tone` | `good` | Accent tone for the slide. See [Tones](#tones). |
| `scheme` | `graphite` | Colour scheme for this slide only. |
| `canvas` | `subsection` | Background: `white`, `subsection`, `cover` or `section`. Layouts set this for you. |

### Tones

Tones give a slide or a component its accent colour. Pick them by meaning.

| Tone | Meaning |
| --- | --- |
| `concept` | Default accent, explanations |
| `exercise`, `challenge`, `hands-on`, `quiz`, `refactor` | The five activity types |
| `output` | Program output panels |
| `good`, `wait`, `bad` | Success, in progress, failure |
| `neutral` | Grey, for inputs and secondary items |

The aliases `practice` (exercise), `state` and `info` (concept), `result` (output) and `warning` (bad) also work.

## Layouts

Layouts with named areas use Slidev's slot sugar: `::heading::`, `::default::`, `::output::` and so on, each on its own line.

### title

Opening, dividing and closing slides.

| Option | Values |
| --- | --- |
| `variant` | `section` (blue divider, default), `subsection` (light blue divider), `cover` (navy opening slide), `close` (navy closing slide), `prompt` (a question or quote on white) |
| `cue` | Small line above the headline on cover and close slides, such as `Day 03`. |

```md
---
layout: title
variant: section
section: Classes
---

# Classes

One line on what this section covers
```

`cover` and `end` are aliases for `title` with the cover and close variants.

### default

Prose, lists and grids of cards.

| Option | Values |
| --- | --- |
| `cols` | `2`, `3` (default) or `4`: columns for the `items` slot |
| `flow` | `row` (cards side by side), `stack` (one item per line, divided by rules) or `sequence` (numbered steps). Two columns stack by default, three or four use cards. |

Slots: `default` (headline and prose), `items` (each `<section>` or `<li>` becomes a card), `bottom` (a line under the items).

```md
---
cols: 3
section: Recap
---

# Day 2 Recap

::items::

<section>

## Lists

Items in order, by index

</section>
<section>

## Dictionaries

Lookup by key

</section>
<section>

## Files

Read and write saved data

</section>
```

### split

Two columns side by side.

| Option | Values |
| --- | --- |
| `direction` | `row` (default) or `stack` |
| `ratio` | `equal` (default), `lean-left`, `wide-left` or `wide-right` |

Slots: `lead` (headline above both columns), `left`, `right`, `bottom`.

### code

A listing with its output and an optional visual.

| Option | Values |
| --- | --- |
| `file` | File name shown in the label above the code |
| `variant` | `listing` (default) or `focus` (one large line) |
| `prediction` | A prompt such as `What prints?`. Hides the output until the first step. |
| `outputLabel` | Panel title, default `Output` |
| `outputTone` | Panel tone. The default, `output`, draws a dark console panel like the terminal. Any other tone draws a light panel. |
| `outputPosition` | `below` (default) or `aside` |
| `outputWidth` | `narrow`, `medium`, `wide` or a number of pixels, for `aside` |
| `visualPosition` | `below` (default), `aside` or `beside-output` |

Slots: `heading`, `default` (the code), `output`, `visual` (such as `VariableState`).

Line marks go at the end of a line as a comment: `# [!code ++]` (added), `# [!code --]` (removed) and `# [!code hl]` (current line). `//` and `<!-- -->` comments work too.

### exercise

An activity slide with a task, optional starter code and a check.

| Option | Values |
| --- | --- |
| `activity` | Default `exercise` |
| `file` | File name for the starter code. With no starter, it shows as a small file chip that names the file to work in |
| `outputPosition` | `below` or `aside`, for an expected output panel |
| `asideWidth` | With `aside`, the starter column: `narrow`, `medium` (default), `wide`, `fit` (as wide as its content) or a number of pixels for a fixed width |

Slots: `heading`, `default` (the task), `starter`, `output`, `check`.

```md
---
layout: exercise
activity: exercise
time: 5 min
---

::heading::

# Vowel Count

::default::

Write a `count_vowels(text)` function that returns how many vowels the text has.

::check::

Calling `count_vowels("Python")` returns `1`.
```

### media

A picture, screenshot or video with a caption.

| Option | Values |
| --- | --- |
| `variant` | `figure` (default), `split` (text beside the visual) or `bleed` (fills the frame) |
| `captionPosition` | Where the caption sits over a `bleed` picture: `top`, `center` or `bottom`, then `left`, `center` or `right`, such as `bottom-left` (default) |

Slots: `heading`, `default` (text for the split variant), `visual`, `caption`.

## Images

Put pictures in the deck's `images/` folder and reference them from the root:

```md
<img src="/images/lab-employee.png" alt="The employee lab running in a terminal">
```

Slidev bundles the file. Components that show pictures, such as `AnnotatedImage`, `ImagePair` and `LogoRow`, take them through slots, so the same path works inside them.

## Exporting

```bash
npx slidev export slides.md --with-clicks
```

PDF export needs Playwright's Chromium (`npx playwright install chromium`).
