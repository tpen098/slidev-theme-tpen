# Extending

Some slides need something the theme doesn't have. A deck can add its own components and layouts next to `slides.md`. Built on the theme's tokens and frame, they follow every colour scheme and keep the header and footer.

The gallery's last board shows one of each: [`gallery/components/ProgressRing.vue`](../gallery/components/ProgressRing.vue) and [`gallery/layouts/statement.vue`](../gallery/layouts/statement.vue).

## Before Adding Anything

Check the [component reference](components.md) and the gallery first. Many needs are covered by a layout option, a slot or `GridDiagram`. Add something new only when the same need will come up again, and keep it to one job.

## A Deck Component

Put a `.vue` file in the deck's `components/` folder. Slidev registers it by its file name.

```text
my-deck/
├── slides.md
└── components/
    └── ProgressRing.vue
```

Draw only with tokens, so the component follows the scheme:

```vue
<script setup lang="ts">
const props = defineProps<{ value: number, label: string }>()
</script>

<template>
  <figure class="progress">
    <strong>{{ value }}%</strong>
    <span>{{ label }}</span>
  </figure>
</template>

<style scoped>
.progress { display: grid; gap: var(--tp-space-1); margin: 0; }
.progress strong { color: var(--accent-ink); font: 650 var(--tp-type-subhead) var(--tp-font-sans); }
.progress span { color: var(--tp-muted); font-size: var(--tp-type-caption); }
</style>
```

Then use it on any slide:

```md
<ProgressRing :value="72" label="Exercises finished" />
```

## A Deck Layout

Put a `.vue` file in the deck's `layouts/` folder and build it on `SlideFrame`, which brings the header, footer, progress line, activity label and scheme.

```vue
<script setup lang="ts">
import SlideFrame from 'slidev-theme-tpen/components/SlideFrame.vue'

defineProps<{ tone?: string }>()
</script>

<template>
  <SlideFrame :tone="tone">
    <div class="statement"><slot /></div>
  </SlideFrame>
</template>

<style scoped>
.statement { display: grid; flex: 1; align-content: center; gap: var(--tp-space-2); max-width: 30ch; }
.statement :deep(h1) { font-size: var(--tp-type-section); }
</style>
```

A deck that points at a local copy of the theme imports the frame by path instead, such as `../../slidev-theme-tpen/components/SlideFrame.vue`.

Use it with `layout: statement` in the slide's frontmatter. A deck layout with the same name as a theme layout replaces it, so pick a new name.

### SlideFrame Props

| Prop | Type |
| --- | --- |
| `tone` | Accent tone. Defaults to the slide's `tone`, then its activity, then `concept`. |
| `activity` | Activity type. Defaults to the slide's `activity`. |
| `chrome` | `false` hides the header |
| `footer` | `false` hides the footer |
| `defaultCanvas` | Background when the slide sets no `canvas`: `white`, `subsection`, `cover` or `section` |

## Helpers

`slidev-theme-tpen/utils/design` exports the tone and activity lists and a few helpers:

| Export | What it does |
| --- | --- |
| `tones`, `activities` | The tone names, and the five activities with their default labels |
| `toTone(value, fallback)` | Turns a name or alias into a tone |
| `isActivity(value)` | Whether a name is one of the five activities |
| `toneVars(tone, prefix)` | CSS variables `--<prefix>-ink` and `--<prefix>-wash` for a tone, to bind with `:style` |
| `codeSizes`, `toCodeSize(value)` | The three code sizes |

`slidev-theme-tpen/utils/theme-config` exports `useThemeConfig()`, which returns the deck's `themeConfig`, the active scheme and the course name.

## Rules for Additions

- Tokens only: no hex colours, pixel font sizes or font names.
- No per-slide classes or inline styles in `slides.md`. Options belong in props.
- Pictures come in through slots, so decks can use `/images/...` paths.
- Step-driven parts take an `at` or a `step` prop, like the theme's components.
- When an addition proves useful across decks, move it into the theme, add a slide for it to the gallery and a section to the component reference.
