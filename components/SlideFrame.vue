<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'
import { isActivity, toCodeSize, toTone, toneVars } from '../utils/design'
import { useDeckMap } from '../utils/deck-map'
import { useThemeConfig } from '../utils/theme-config'
import StepControl from './StepControl.vue'

/**
 * The frame every layout draws in: header, main area and footer.
 * Layouts pass a tone and an activity; the frame turns them into colours,
 * the activity top line and the footer progress colour.
 */
const props = withDefaults(defineProps<{
  tone?: string
  activity?: string
  chrome?: boolean
  footer?: boolean
  defaultCanvas?: string
}>(), {
  chrome: true,
  footer: true,
  defaultCanvas: 'white',
})

const { $page, $nav, $frontmatter } = useSlideContext()
const { sections, sectionOf, subsectionOf } = useDeckMap()
const { scheme, course, style } = useThemeConfig()

const activity = computed(() => {
  const value = props.activity ?? $frontmatter.activity
  return isActivity(value) ? value : undefined
})

const tone = computed(() => toTone(props.tone ?? $frontmatter.tone ?? $frontmatter.accent, activity.value ?? 'concept'))

const frameStyle = computed(() => ({
  ...style.value,
  ...toneVars(tone.value, 'accent'),
  '--progress-ink': `var(--tp-${tone.value}-ink)`,
}))

const sessionParts = computed(() => String($frontmatter.session ?? '').split(' · '))
const day = computed(() => $frontmatter.day ?? sessionParts.value[0])
const topic = computed(() => sessionParts.value.slice(1).join(' · '))
const courseName = computed(() => course.value)

const section = computed(() => sectionOf($frontmatter.section))
const subsection = computed(() => subsectionOf($frontmatter.section, $frontmatter.subsection))

const progress = computed(() => sections.value.map((entry) => {
  const size = entry.end - entry.start + 1
  let fill = 0
  if ($page.value > entry.end)
    fill = 1
  else if ($page.value >= entry.start)
    fill = ($page.value - entry.start + 1) / size
  return { name: entry.name, size, fill }
}))

</script>

<template>
  <div
    class="slidev-layout tp-slide"
    :class="{ 'tp-plain': !chrome, 'tp-header-only': chrome && !footer }"
    :data-scheme="scheme"
    :data-canvas="$frontmatter.canvas ?? defaultCanvas"
    :data-code-size="toCodeSize($frontmatter.codeSize)"
    :data-activity="activity"
    :style="frameStyle"
  >
    <div v-if="chrome && activity" class="tp-top-line" aria-hidden="true" />
    <header v-if="chrome" class="tp-header">
      <span v-if="$frontmatter.section" class="tp-location">
        <span v-if="section" class="tp-number">{{ section.label }}</span>
        <span class="tp-location-name">{{ $frontmatter.headerTitle ?? $frontmatter.section }}</span>
        <template v-if="$frontmatter.subsection">
          <span class="tp-breadcrumb-separator" aria-hidden="true">/</span>
          <span v-if="subsection" class="tp-number">{{ subsection.number }}</span>
          <span>{{ $frontmatter.subsection }}</span>
        </template>
      </span>
      <span v-else class="tp-location">{{ courseName }}</span>
      <span class="tp-day">{{ day }}</span>
    </header>
    <main class="tp-main">
      <slot />
    </main>
    <footer v-if="chrome && footer" class="tp-footer">
      <div v-if="progress.length" class="tp-progress" aria-hidden="true">
        <span
          v-for="segment in progress" :key="segment.name"
          class="tp-progress-segment"
          :style="{ flexGrow: segment.size, '--segment-fill': segment.fill }"
        />
      </div>
      <span>{{ courseName }}<template v-if="courseName && topic"> · </template>{{ topic }}</span>
      <StepControl />
      <span class="tp-page-number" :aria-label="`Slide ${$page} of ${$nav.total}`">{{ $page }} / {{ $nav.total }}</span>
    </footer>
  </div>
</template>
