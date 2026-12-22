import { defineShikiSetup } from '@slidev/types'

/**
 * Syntax colours come from CSS variables (--tp-syn-*), so a colour scheme
 * can recolour code without a second Shiki theme.
 */
const v = (name: string) => `var(--tp-syn-${name})`

const tpenTheme = {
  name: 'tpen',
  type: 'light',
  colors: {
    'editor.foreground': v('fg'),
    'editor.background': v('bg'),
  },
  settings: [
    { settings: { foreground: v('fg'), background: v('bg') } },
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: v('comment') } },
    { scope: ['keyword', 'storage', 'keyword.control'], settings: { foreground: v('keyword') } },
    { scope: ['keyword.operator', 'punctuation'], settings: { foreground: v('punctuation') } },
    { scope: ['entity.name.type', 'entity.other.inherited-class', 'support.type', 'support.class', 'entity.name.class'], settings: { foreground: v('type') } },
    { scope: ['entity.name.function', 'meta.function-call.generic', 'entity.name.tag', 'variable.function'], settings: { foreground: v('function') } },
    { scope: ['support.function', 'variable.language', 'variable.parameter.function.language.special'], settings: { foreground: v('builtin') } },
    { scope: ['variable.parameter', 'meta.attribute', 'entity.other.attribute-name', 'constant.numeric', 'constant.language'], settings: { foreground: v('number') } },
    { scope: ['string', 'string punctuation.definition.string'], settings: { foreground: v('string') } },
    { scope: ['constant.character.escape', 'constant.character.format.placeholder', 'entity.name.function.decorator', 'meta.fstring.python storage.type.format'], settings: { foreground: v('type') } },
  ],
}

/**
 * Line marks: end a line with `# [!code ++]` (added), `# [!code --]`
 * (removed) or `# [!code hl]` (current). `//` comments work the same way.
 * The marker is removed from the rendered line.
 */
const marks: Record<string, string> = { '++': 'tp-line-added', '--': 'tp-line-removed', 'hl': 'tp-line-current' }
const markPattern = /\s*(?:#|\/\/|<!--)\s*\[!code (\+\+|--|hl)\]\s*(?:-->)?\s*$/

const lineMarks = {
  name: 'tpen-line-marks',
  preprocess(code: string, options: any) {
    const found: Record<number, string> = {}
    const lines = code.split('\n').map((line, i) => {
      const match = line.match(markPattern)
      if (!match)
        return line
      found[i + 1] = marks[match[1]]
      return line.replace(markPattern, '')
    })
    options.meta ??= {}
    options.meta.__tpMarks = found
    return lines.join('\n')
  },
  line(this: any, node: any, line: number) {
    const found = this.options?.meta?.__tpMarks?.[line]
    if (found)
      this.addClassToHast(node, found)
  },
}

export default defineShikiSetup(() => ({
  themes: {
    light: tpenTheme as any,
    dark: tpenTheme as any,
  },
  transformers: [lineMarks as any],
}))
