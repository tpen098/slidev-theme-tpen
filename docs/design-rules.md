# Design Rules

The rules every deck made with this theme follows. They come from building and reviewing the Python Fundamentals decks, slide by slide. Each rule has a short reason so it can be applied to cases it doesn't name.

When a rule and a request disagree, the request wins for that slide. When two rules disagree, the one higher in this file wins.

## Contents

1. [Slide Size and Splitting](#slide-size-and-splitting)
2. [Spacing and Type Hierarchy](#spacing-and-type-hierarchy)
3. [Headlines](#headlines)
4. [Subtext and Body Text](#subtext-and-body-text)
5. [Code](#code)
6. [Output, Input and Traces](#output-input-and-traces)
7. [Activities](#activities)
8. [Callouts](#callouts)
9. [Diagrams](#diagrams)
10. [Images, Screenshots and Logos](#images-screenshots-and-logos)
11. [Frame, Header and Footer](#frame-header-and-footer)
12. [Colour and Visual Weight](#colour-and-visual-weight)
13. [Navigation and Reveals](#navigation-and-reveals)
14. [Labs and Hands-On Work](#labs-and-hands-on-work)
15. [Styling in Decks](#styling-in-decks)
16. [Checklist Before Sharing a Deck](#checklist-before-sharing-a-deck)

## Slide Size and Splitting

**Split a cramped or overflowing slide into more slides. Don't shrink it.**
A slide that needs smaller text to fit is carrying two ideas. Give each idea its own slide. Nothing may run past the footer rule or out of the frame.

**One idea per slide.**
The headline names that idea. Anything that doesn't serve it moves to another slide or goes.

**Crop long listings to the lines that matter.**
Show only the method or block that changed, not the whole class again. When a listing still doesn't fit at the dense or tight size, split it across slides.

**Leave space.**
The layouts already set the gaps. Don't fill empty areas with extra boxes, icons or text.

## Spacing and Type Hierarchy

**Space follows meaning.**
The bigger the step in meaning, the bigger the gap. Four gaps cover every slide:

| Gap | Size | Token |
| --- | --- | --- |
| Headline block to the content | 32px | `--tp-gap-heading` |
| Between content blocks, such as code and its output | 24px | `--tp-gap-block` |
| Headline to its activity label or subtext | 12px | `--tp-gap-label` |
| Between items in one group, such as stacked callouts | 8px | `--tp-gap-item` |

**The headline block reads as one unit.**
The headline, its activity label and its subtext sit close together. The content starts clearly below them, never right under the label.

**Type size follows rank.**
Only the headline uses the title size (40px). Headings inside the content use the subhead size (26px) or smaller, body text 24px or smaller, and labels, captions and the frame are smallest. Nothing inside the content is as large as the headline. The exceptions are deliberate focus pieces, such as a big number or a single focus line of code.

**Make something stand out with colour or weight, not size.**
A term, a name or a key value inside the content gets the accent colour or a heavier weight. Making it bigger competes with the headline.

**Use the tokens for every gap and size.**
Hand-set margins and font sizes drift apart from slide to slide. The layouts and components already apply the gaps above.

## Headlines

**Headlines are nouns, in Title Case.**
"Object Creation", "Loop Tracing", "Day 2 Recap". A noun headline names what the slide is about and stays short.

**A question is fine when it fits better.**
"What Prints?" or "Which Line Runs First?" work for prediction and discussion slides. Use questions sparingly.

**Never start a headline or a sentence with a code piece.**
Write "The `append` Method" as "List Appending", and "`self` refers to the object" as "The object is passed in as `self`". A sentence that opens with code has no capital letter and reads badly.

**Avoid a leading "The".**
"Constructor", not "The Constructor". It adds a word and nothing else.

**Keep headlines short and concrete.**
Two to four words is usual. If a headline needs a colon or a second clause, the slide probably holds two ideas.

**Don't repeat the headline elsewhere on the slide.**
Not in the subtext, not in a code comment, not in a callout title.

## Subtext and Body Text

**Subtext is one line.**
It adds something the headline doesn't say. If it wraps, cut it.

**Drop the subtext when the heading or the visual already says it.**
A slide with a clear headline and a self-explaining diagram needs no subtext.

**Don't repeat the subtext in the code or its comments.**
Say a thing once, in the place it reads best.

**Exercise steps are bullets or one sentence, not numbered steps.**
Numbering suggests a fixed order and adds noise. Use a numbered list only when the order really matters, such as setup steps.

**Use course words consistently.**
"Output", not "Console". "Variables", not "Current Variable".

**No presenter notes are needed.**
Slides carry what the class needs to see. Speaking points stay with the presenter.

## Code

**Three code sizes, chosen per slide with `codeSize`.**
`regular` (20px) is the default. `dense` (16px) is for long lines. `tight` (14px) is for the rare listing that must stay whole. Never set a font size by hand.

**Code is left aligned and starts at the top of its area.**
It is never centred vertically.

**Code then output, top to bottom.**
Use `outputPosition: aside` only when the output is short and columns make the comparison clearer.

**File names go in the subtle file label.**
Use the `file` option on the code and exercise layouts, not a heading or comment.

**Comments explain, they don't repeat.**
A comment that restates the headline or the line next to it goes.

**Mark changed lines instead of retyping the listing.**
Use the line marks (`# [!code ++]`, `# [!code --]`, `# [!code hl]`) to show what was added, removed or is running.

**Show a refactor or mistake with Before and After.**
Use the `BeforeAfter` component with a one-line reason, not two separate slides that the class has to compare from memory.

## Output, Input and Traces

**Program output looks like a terminal.**
The output panel and the terminal share one dark console style, because that is where the output appears when students run the code.

**Typed input looks different from output.**
Use `ConsoleTranscript` or `Terminal`, which style what the user types apart from what the program prints.

**Trace states start truly blank.**
No "No output." or "(empty)" placeholders. An empty panel is the honest starting state.

**State changes don't flash.**
Values change in place. The theme outlines a value only when it changes.

**Memory boxes are coloured by role.**
Variables blue, inside a call green, expression or input grey and dashed, return value amber. Strings show their quotes so `"5"` and `5` look different.

**Loops start blank and take one round per step.**
In a long trace, each step moves one full loop round, not one line, so the trace stays short.

**Predictions hide the output until the reveal.**
Use the `prediction` option on the code layout. The output appears on the first step.

## Activities

**Show an example before the exercise.**
The class sees the pattern worked once before trying it.

**The activity label sits below the headline.**
Set `activity` in the frontmatter. It sets both the label and its colour.

**Each activity type has its own colour.**
Exercise, challenge, hands-on, quiz and refactor each keep one colour across every deck, so the class recognises them at a glance.

**Answers get clear styling.**
True and false, correct and wrong answers use the `Answer` component or the quiz components, never plain text.

**Every exercise has a check.**
Say how a student knows they are done, such as a call and what it returns.

## Callouts

**Notes and facts use full-width callouts.**
Use `Callout` with `note`, `tip`, `warning` or `fact`. They span the content width, like Obsidian callouts.

**One callout per slide at most.**
Two callouts compete. Move the second to another slide or into the body.

## Diagrams

**Diagrams are components only. No Mermaid.**
Use `FlowDiagram`, `DecisionDiagram`, `ChainDiagram`, `CycleDiagram`, `ClassRelation`, `MemoryDiagram` and the others, with `GridDiagram` as the fallback. Components keep the look consistent and the layout predictable.

**Arrows are plain.**
Straight or elbow lines with standard heads. No decorative arrows.

**Relationship arrows follow one notation.**
Is-a uses a hollow head, has uses a filled diamond at the owner, built-by is dashed with an open head.

**Diagrams have presence.**
A diagram is the main content of its slide, sized to the space, not a small picture in a corner.

## Images, Screenshots and Logos

**Use real screenshots, never faked ones.**
A screenshot shows the real interface, current when the data matters. Don't recreate an app or a website by hand.

**Images fit the header width and keep their aspect ratio.**
The media layout scales an image to the space it has. Never stretch or crop it to fill.

**No decorative frames.**
No dotted rules under images, oversized background boxes or ornamental borders. `WindowFrame` is for showing that something is an app or a web page, not for decoration.

**Logos are horizontal and the same height.**
Use `LogoRow`, which sets one height for every logo.

## Frame, Header and Footer

**Header and footer type is lighter than the content.**
The frame stays in the background.

**The footer rule matches the header rule.**
Same weight, same colour.

**Page numbers read "current / total".**
The theme sets this. Don't add slide numbers elsewhere.

**Section and subsection come from frontmatter.**
Set `section` and `subsection` and the header and progress line follow. Don't type them into the slide body.

## Colour and Visual Weight

**White content slides, dark text, few accents.**
Colour carries meaning: a tone, an activity, a changed value. It is never decoration.

**Navy for opening and closing slides, light blue for subsections.**
The title layout handles this through its variants.

**Flat, with minimal shadows.**
Code blocks may have a modest shadow. Nothing else does.

**Every slide works in light and dark.**
Students can switch the default scheme to dark with the D key or the moon button. Colours come from tokens, so a slide that uses only tokens works in both. Check both before sharing.

**Tones come from the token set.**
Concept, exercise, challenge, hands-on, quiz, refactor, output, good, wait, bad and neutral. Pick the tone by meaning, not by look.

## Navigation and Reveals

**Arrow keys move whole slides.**
Space, period and comma step through reveals on the current slide. The footer shows "Step n of N" with its own controls.

**Reveal only what the class needs to predict.**
A reveal should hide an answer or the next state, not text that could have been shown at once.

## Labs and Hands-On Work

**Lab instructions name everything a student needs.**
The task, the file names, the expected behaviour and how to check the result. Use `LabBrief` for longer labs.

**Starter code, expected output and answer keys stay in sync with the slides.**
When one changes, the others change in the same commit.

## Styling in Decks

**No per-slide classes or inline styles.**
Layouts, options and components cover the look. When a deck needs something new, add a component or a layout that reads the tokens.

**Tokens only.**
Colours, fonts, sizes and spacing come from `--tp-*` variables. No hex values in decks or deck components.

## Checklist Before Sharing a Deck

- Every headline is a noun or a question, in Title Case, and doesn't open with code or "The".
- No slide overflows the frame or runs past the footer rule.
- The headline block sits clearly apart from the content, and nothing in the content is as large as the headline.
- Subtext is one line or absent, and nothing is said twice.
- Code uses a set size, starts at the top and shows output below unless columns compare better.
- Typed input is styled as input, and traces start blank.
- Every exercise has an example before it, an activity label below the headline and a check.
- Diagrams are theme components, with plain arrows.
- Screenshots are real and images keep their aspect ratio.
- No inline styles, per-slide classes or hex colours.
- The deck reads well with dark mode switched on (press D).
- The deck builds without warnings and every slide has been looked at in the browser.
