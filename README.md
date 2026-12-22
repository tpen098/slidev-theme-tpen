# slidev-theme-tpen

A minimalist yet functional [Slidev](https://sli.dev) theme for technical teaching decks.

It gives every deck the same frame, type scale and colours, a small set of layouts, and around sixty components for code, traces, activities, diagrams and media. Colour schemes and fonts can be switched per deck or per slide, and decks can add their own components and layouts on top.

## Features

- **16:9 frame** with a section header, a progress line, a step control and "current / total" page numbers.
- **Six layouts:** title (cover, section, subsection, prompt, close), default, split, code, exercise and media, plus `cover` and `end` shortcuts.
- **Three code sizes** set per slide: regular (20px), dense (16px) and tight (14px), with line marks for added, removed and current lines.
- **Program state:** output, typed input, variable traces, memory diagrams, call stacks and data strips.
- **Activities:** exercise, challenge, hands-on, quiz and refactor, each with its own colour, plus multiple choice, true or false, ordering, matching, fill in the blank and lab briefs.
- **Diagrams as components:** flow, decision, chain, cycle, sequence, layers, hub, class relations and a grid fallback. No Mermaid.
- **Four colour schemes** (`tpen`, `graphite`, `classic`, `dark`), custom fonts and per-token colour overrides.
- **Light and dark mode for viewers:** students can press D to read the default scheme in dark.
- **Dark console output:** program output and the terminal share one dark style, with typed input still marked.
- **One spacing and type scale:** four gap sizes and a fixed type hierarchy, applied by every layout.

## Install

Install the theme in your deck's project:

```bash
npm install --save-dev slidev-theme-tpen
```

Then name it in the deck's headmatter:

```yaml
---
theme: tpen
---
```

To try changes to the theme before they're published, point a deck at a local copy instead:

```yaml
---
theme: ../slidev-theme-tpen
---
```

The installed package also carries the docs, `AGENTS.md` and the agent skill, under `node_modules/slidev-theme-tpen/`.

Slidev 53 or later and Node 22.12 or later are needed.

## Quick Start

~~~md
---
theme: tpen
layout: title
variant: cover
cue: Day 03
themeConfig:
  course: Python Fundamentals
defaults:
  session: Day 03 · Object-Oriented Programming
---

# Object-Oriented Programming

Keep data and the actions that change it together.

---
section: Classes
---

# Class Basics

A class is a blueprint for objects.

---
layout: code
section: Classes
file: employee.py
---

::heading::

# Object Creation

::default::

```python
class Employee:
    def __init__(self, name):
        self.name = name

print(Employee("Ana").name)
```

::output::

```text
Ana
```
~~~

## Template Gallery

The gallery deck shows every layout and component, in the default scheme and in the two alternates.

```bash
npm install
npm run gallery          # live preview
npm run build:gallery    # static build in dist-gallery/
npm run export:gallery   # PDF, needs Playwright Chromium
```

## Documentation

| Guide | What it covers |
| --- | --- |
| [Usage](docs/usage.md) | Deck setup, frontmatter options and every layout with its slots |
| [Components](docs/components.md) | Every component with its props and an example |
| [Theming](docs/theming.md) | Colour schemes, fonts, token overrides and the token list |
| [Extending](docs/extending.md) | Adding a deck's own components and layouts |
| [Design rules](docs/design-rules.md) | The rules every deck follows, from headlines to traces |
| [AGENTS.md](AGENTS.md) | Instructions for coding agents working in this repo or writing decks |
| [Deck-writing skill](skills/slidev-theme-tpen/SKILL.md) | A skill an agent can load to write decks with this theme |
| [Publishing](docs/publishing.md) | How to release a new version to npm |
| [Changelog](CHANGELOG.md) | What changed in each release |

## Development

```bash
npm install
npm run dev        # the small smoke-test deck in example.md
npm run gallery    # the full gallery
```

Each change goes in its own commit with a conventional commit message. Before opening a pull request, build the gallery and look through every slide it touches.

## License

[MIT](LICENSE)
