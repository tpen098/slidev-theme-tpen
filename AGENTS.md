# AGENTS.md

Instructions for coding agents that work in this repository or write decks with this theme.

## What This Repo Is

`slidev-theme-tpen` is a Slidev theme for technical teaching decks. Decks install it from npm and use it with `theme: tpen`, or point at a local copy with `theme: <path to this repo>`.

| Path | Contents |
| --- | --- |
| `layouts/` | The eight layouts: `title`, `cover`, `end`, `default`, `split`, `code`, `exercise`, `media` |
| `components/` | Every component, one `.vue` file each. `SlideFrame.vue` is the frame all layouts use. |
| `styles/` | `tokens.css` (all variables and schemes), `frame.css`, `layouts.css`, `code.css` and `components/*.css` |
| `setup/` | Shiki theme and line marks, keyboard shortcuts, UnoCSS icons |
| `utils/` | Tones, activities, code sizes and theme config helpers |
| `gallery/` | A deck that shows every template. The preview for review. |
| `example.md` | A small smoke-test deck |
| `docs/` | Usage, components, theming, extending and the design rules |
| `skills/slidev-theme-tpen/SKILL.md` | How to write a deck with this theme |

## Writing a Deck

Load [`skills/slidev-theme-tpen/SKILL.md`](skills/slidev-theme-tpen/SKILL.md) and follow it. Every slide must also follow [`docs/design-rules.md`](docs/design-rules.md). The short version:

- Headlines are Title Case nouns, sometimes a question. Never start a headline or a sentence with code. No leading "The".
- One idea per slide. Split a cramped slide; never shrink text to fit.
- Subtext is one line or nothing. Say each thing once.
- Code then output, top to bottom. Pick `codeSize` (`regular`, `dense`, `tight`) per slide.
- Typed input is styled as input. Traces start blank.
- Diagrams are theme components. No Mermaid.
- Spacing and type follow one hierarchy: 32px headline block to content, 24px between blocks, nothing in the content as large as the headline.
- No inline styles, per-slide classes or hex colours.

## Changing the Theme

- Use tokens (`var(--tp-*)`) for every colour, font, size and space. Add a token to `styles/tokens.css` before using a new value.
- A new component gets: the `.vue` file in `components/`, its CSS in `styles/components/<group>.css`, a slide on the matching gallery board, and a section in `docs/components.md`.
- Pictures go in through slots, never as `src` props, so decks can use `/images/...` paths that Slidev bundles.
- Step-driven parts take `at` (reveal on that step) or `step` (current step, usually `$clicks`).
- Keep layouts thin. Shared behaviour belongs in `SlideFrame` or a component.
- Keep the gallery honest: every component and layout option appears in it, and its sentences follow the design rules too.

## Checking a Change

```bash
npm install
npm run build:gallery          # must build with no errors
npm run gallery                # look at every slide you touched, at every step
```

Look for overflow past the footer rule, text that wraps badly, arrows that miss their nodes, and states that flash on a step change. A build that passes is not enough; look at the slides.

PDF export (`npm run export:gallery`) needs Playwright's Chromium.

## Commits and Pull Requests

- Conventional commits (`feat:`, `fix:`, `docs:`, `refactor:`, `chore:`), with a scope for the gallery (`feat(gallery): ...`).
- One step per commit, one feature per pull request.
- Pull request descriptions have four parts: summary, list of changes, notes, and tests or verification done.
- Don't publish to npm or change the package version unless asked. The steps are in `docs/publishing.md`.
