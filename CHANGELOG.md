# Changelog

## 0.2.0

Fixes for layout gaps found while moving a course onto the theme.

- `LogoRow` sets its logos on a light plate on dark slides, so dark logos stay visible. A `plate` prop shows the plate always or never, and new `--tp-plate` tokens hold its colours.
- The exercise layout takes `asideWidth` to size the starter column beside the task: `narrow`, `medium`, `wide`, `fit` or a fixed width in pixels.
- An exercise that names a file but has no starter code shows a small file chip instead of an empty tab.
- `ClassTree` with `direction="right"` puts the parent on the left and stacks the subclasses on the right.
- In a `CardRow`, cards keep their size and a table beside them shrinks and wraps.
- `DataTable tight` keeps its tight size inside an exercise.
- Long lines in an output panel beside the code wrap at the panel edge.

## 0.1.0

First release.

- Six layouts (title, default, split, code, exercise and media), plus `cover` and `end` shortcuts. The title layout covers cover, section, subsection, prompt and close slides.
- Components for code and program output, activities and quizzes, diagrams, classes and objects, tables, media and resources.
- Four colour schemes (`tpen`, `graphite`, `classic`, `dark`), custom fonts and per-token colour overrides.
- Light and dark mode for viewers: decks open light, and pressing D switches the default scheme to dark.
- Dark console styling shared by program output and the terminal, with typed input still marked.
- One spacing scale and type hierarchy applied by every layout.
- A template gallery, a design rulebook, docs for people, `AGENTS.md` and an agent skill.
