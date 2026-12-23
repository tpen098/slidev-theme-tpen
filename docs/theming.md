# Theming

Every colour, font and size the theme draws with is a CSS variable (a token) named `--tp-*`. Colour schemes, fonts and overrides all work by changing those tokens, so every layout and component follows along.

## Colour Schemes

Three schemes ship with the theme.

| Scheme | Look |
| --- | --- |
| `tpen` | Default. Navy openings, blue sections, light blue subsections, white content. |
| `graphite` | Neutral greys with a warm orange accent. |
| `classic` | Burgundy openings and serif headlines. Shows a font switch. |
| `dark` | Dark canvas with the same navy family, for dim rooms. Tones and syntax colours are lightened to stay readable. |

Pick one for the whole deck:

```yaml
---
theme: tpen
themeConfig:
  scheme: graphite
---
```

Or for one slide:

```yaml
---
scheme: classic
---
```

The activity colours (exercise, challenge, hands-on, quiz, refactor) stay the same in every scheme, so students recognise them across decks.

### Adding a Scheme

A scheme is a set of token values under `.tp-slide[data-scheme='name']`. Put it in the deck's own stylesheet (`style.css` or `styles/index.css` next to `slides.md`) and set `scheme: name`:

```css
.tp-slide[data-scheme='forest'] {
  --tp-cover: #1d3a2b;
  --tp-cover-accent: #a8dcbc;
  --tp-section: #2f5e45;
  --tp-subsection: #edf6f0;
  --tp-subsection-rule: #c3dccb;
  --tp-concept-ink: #2f6b4b;
  --tp-concept-wash: #eaf4ee;
}
```

Only the tokens that differ need to be listed. To ship a scheme with the theme, add it to `styles/tokens.css` and show it on the schemes board of the gallery.

## Light and Dark Mode

Decks open in light mode. Anyone viewing a deck, students included, can switch to dark with the **D** key or the moon button in the slide controls. The default `tpen` scheme then uses the dark scheme's colours. The choice is remembered in that browser.

Slides with `scheme: graphite` or `scheme: classic` keep their own colours, and `scheme: dark` is always dark.

To lock a deck to one mode, set `colorSchema` in the headmatter:

```yaml
---
theme: tpen
colorSchema: light   # or dark; leave it out to let viewers choose
---
```

A PDF export uses light mode unless you pass `--dark`.

## Fonts

The theme bundles Inter for prose and Source Code Pro for code, so decks work offline. Change them with `themeConfig.fonts`:

```yaml
themeConfig:
  fonts:
    sans: "'IBM Plex Sans', system-ui, sans-serif"
    display: "'IBM Plex Serif', Georgia, serif"   # headlines only
    mono: "'IBM Plex Mono', ui-monospace, monospace"
```

The theme sets the stacks but doesn't load new fonts. Load them in the deck, for example with Fontsource:

```bash
npm install @fontsource-variable/ibm-plex-sans
```

```css
/* style.css next to slides.md */
@import '@fontsource-variable/ibm-plex-sans';
```

Or let Slidev load them from Google Fonts by setting `fonts.provider: google` in the headmatter.

## Token Overrides

Change single tokens for a deck with `themeConfig.colors`. Leave out the `--tp-` prefix:

```yaml
themeConfig:
  colors:
    concept-ink: '#0b5394'
    concept-wash: '#e8f0fa'
```

Overrides apply on top of the chosen scheme.

## Token Reference

### Fonts

| Token | Use |
| --- | --- |
| `--tp-font-sans` | Prose, labels, header and footer |
| `--tp-font-display` | Headlines. Defaults to the sans font. |
| `--tp-font-mono` | Code, output and inline code |

### Content Canvas

| Token | Use |
| --- | --- |
| `--tp-canvas` | Slide background |
| `--tp-ink` | Main text |
| `--tp-muted` | Secondary text, subtext |
| `--tp-rule` | Lines, borders, header and footer rules |
| `--tp-surface` | Panel and card fills |
| `--tp-line` | Diagram arrows and strokes |

### Openings, Sections and Subsections

| Token | Use |
| --- | --- |
| `--tp-cover`, `--tp-cover-ink`, `--tp-cover-muted`, `--tp-cover-rule`, `--tp-cover-accent` | Cover and close slides |
| `--tp-section`, `--tp-section-ink`, `--tp-section-muted`, `--tp-section-rule` | Section dividers |
| `--tp-subsection`, `--tp-subsection-rule` | Subsection dividers |

### Tones

Each tone has an `-ink` (text and lines) and a `-wash` (fills): `concept`, `exercise`, `challenge`, `hands-on`, `quiz`, `refactor`, `output`, `good`, `wait`, `bad` and `neutral`. For example `--tp-quiz-ink` and `--tp-quiz-wash`.

Inside a slide, `--accent-ink` and `--accent-wash` hold the slide's current tone.

### Typed Input

| Token | Use |
| --- | --- |
| `--tp-input-ink`, `--tp-input-wash`, `--tp-input-rule` | What the user types in a transcript |

### Plate

| Token | Use |
| --- | --- |
| `--tp-plate`, `--tp-plate-ink` | A light backing, and text on it, for logos drawn for a light page. `LogoRow` uses it on dark slides |

### Console

The output panel and the terminal draw with these, so they look the same.

| Token | Use |
| --- | --- |
| `--tp-console`, `--tp-console-ink`, `--tp-console-muted`, `--tp-console-rule`, `--tp-console-accent` | Console background, text, labels, lines and the prompt |
| `--tp-console-input-ink`, `--tp-console-input-wash`, `--tp-console-input-rule` | Typed input on the console |

### Syntax Colours

`--tp-syn-fg`, `--tp-syn-bg`, `--tp-syn-comment`, `--tp-syn-keyword`, `--tp-syn-punctuation`, `--tp-syn-type`, `--tp-syn-function`, `--tp-syn-builtin`, `--tp-syn-number`, `--tp-syn-string`, and for line marks `--tp-syn-added`, `--tp-syn-removed` and `--tp-syn-current`.

### Type Scale

| Token | Use |
| --- | --- |
| `--tp-type-cover` | Cover headline |
| `--tp-type-section` | Section divider headline |
| `--tp-type-subsection` | Subsection divider headline |
| `--tp-type-title` | Content slide headline |
| `--tp-type-subtitle` | Subtext under a headline |
| `--tp-type-subhead` | Headings inside the slide |
| `--tp-type-body` | Body text |
| `--tp-type-card-heading`, `--tp-type-card-body` | Cards |
| `--tp-type-caption`, `--tp-type-small`, `--tp-type-meta` | Captions, labels, small print |
| `--tp-type-chrome` | Header and footer |
| `--tp-type-prompt` | Discussion prompts and quotes |

### Code Sizes

| Token | Value |
| --- | --- |
| `--tp-code-regular` | 20px |
| `--tp-code-dense` | 16px |
| `--tp-code-tight` | 14px |
| `--tp-code-focus` | 32px, for the focus variant |

### Spacing and Shape

| Token | Use |
| --- | --- |
| `--tp-space-1` to `--tp-space-4` | The base steps: 8, 16, 24 and 32px |
| `--tp-gap-heading` | Headline block to content, 32px |
| `--tp-gap-block` | Between content blocks, 24px |
| `--tp-gap-label` | Headline to activity label or subtext, 12px |
| `--tp-gap-item` | Between items in one group, 8px |
| `--tp-gutter` | Slide side margins |
| `--tp-radius` | Corner radius |
| `--tp-stroke` | Line width |
