import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'

export interface TpenThemeConfig {
  /** Colour scheme: tpen (default), graphite, classic or dark. */
  scheme?: string
  /** Course or event name, shown in the footer and header. */
  course?: string
  /** Font stacks. Load the fonts yourself (Slidev `fonts` or a deck stylesheet). */
  fonts?: { sans?: string, display?: string, mono?: string }
  /** Token overrides without the `--tp-` prefix, for example `{ 'concept-ink': '#0b5394' }`. */
  colors?: Record<string, string>
}

/** Reads the deck's themeConfig and the slide's frontmatter into CSS variables. */
export function useThemeConfig() {
  const { $slidev, $frontmatter } = useSlideContext()

  const config = computed<TpenThemeConfig>(() => ($slidev?.themeConfigs ?? {}) as TpenThemeConfig)

  const scheme = computed(() => String($frontmatter.scheme ?? config.value.scheme ?? 'tpen'))

  const course = computed(() => String($frontmatter.course ?? config.value.course ?? ''))

  const style = computed(() => {
    const vars: Record<string, string> = {}
    const fonts = config.value.fonts ?? {}
    if (fonts.sans)
      vars['--tp-font-sans'] = fonts.sans
    if (fonts.display)
      vars['--tp-font-display'] = fonts.display
    if (fonts.mono)
      vars['--tp-font-mono'] = fonts.mono
    for (const [key, value] of Object.entries(config.value.colors ?? {}))
      vars[`--tp-${key.replace(/^--tp-/, '')}`] = value
    return vars
  })

  return { config, scheme, course, style }
}
