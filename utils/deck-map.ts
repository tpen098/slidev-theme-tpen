import { useNav } from '@slidev/client'
import { computed } from 'vue'

export interface SubsectionEntry {
  name: string
  number: string
}

export interface SectionEntry {
  name: string
  number: number
  label: string
  start: number
  end: number
  subsections: SubsectionEntry[]
}

const pad = (n: number) => String(n).padStart(2, '0')

const isDivider = (fm: Record<string, any>, variant: string) =>
  ['title', 'cover', 'end'].includes(fm.layout) && fm.variant === variant

/**
 * Numbers sections and subsections from the deck's own divider slides,
 * so the header, footer progress and divider bars never need hand-numbering.
 *
 * A section starts at a `layout: title` slide with `variant: section` and a
 * `section` name. A subsection starts at `variant: subsection` with the same
 * `section` and its own `subsection` name.
 */
export function useDeckMap() {
  const { slides } = useNav()

  const sections = computed<SectionEntry[]>(() => {
    const list: SectionEntry[] = []
    slides.value.forEach((route, index) => {
      const fm = route.meta?.slide?.frontmatter ?? {}
      const no = index + 1
      if (isDivider(fm, 'section') && fm.section) {
        const last = list.at(-1)
        if (last)
          last.end = no - 1
        list.push({
          name: fm.section,
          number: list.length + 1,
          label: pad(list.length + 1),
          start: no,
          end: slides.value.length,
          subsections: [],
        })
        return
      }
      const current = list.at(-1)
      if (!current)
        return
      if (fm.section && fm.section !== current.name && fm.layout === 'title') {
        current.end = no - 1
        return
      }
      if (isDivider(fm, 'subsection') && fm.subsection && fm.section === current.name)
        current.subsections.push({ name: fm.subsection, number: `${current.number}.${current.subsections.length + 1}` })
    })
    return list
  })

  const sectionOf = (name?: string) => sections.value.find(s => s.name === name)

  const subsectionOf = (section?: string, subsection?: string) =>
    sectionOf(section)?.subsections.find(s => s.name === subsection)

  return { sections, sectionOf, subsectionOf }
}
