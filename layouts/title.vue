<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'
import SlideFrame from '../components/SlideFrame.vue'
import { useDeckMap } from '../utils/deck-map'

/**
 * Opening, divider and closing slides.
 * cover and close: the navy canvas that frames a session.
 * section: starts a numbered section; the bar shows where it sits in the deck.
 * subsection: starts a subsection on the light canvas.
 * prompt: one centred question, quote or pause on a plain canvas.
 */
const canvases = {
  cover: 'cover',
  close: 'cover',
  section: 'section',
  subsection: 'subsection',
  prompt: 'white',
} as const

type Variant = keyof typeof canvases

const props = withDefaults(defineProps<{
  variant?: Variant
  cue?: string
  tone?: string
}>(), { variant: 'section' })

const { $frontmatter } = useSlideContext()
const { sections, sectionOf, subsectionOf } = useDeckMap()

const divider = computed(() => props.variant === 'section' || props.variant === 'subsection')
const section = computed(() => sectionOf($frontmatter.section))
const subsection = computed(() => subsectionOf($frontmatter.section, $frontmatter.subsection))

const bar = computed(() => {
  if (props.variant === 'section' && section.value) {
    return {
      segments: sections.value.map(entry => entry.number === section.value!.number),
      label: `${section.value.label} / ${String(sections.value.length).padStart(2, '0')}`,
    }
  }
  if (props.variant === 'subsection' && section.value && subsection.value) {
    return {
      segments: section.value.subsections.map(entry => entry.number === subsection.value!.number),
      label: `${subsection.value.number} · ${section.value.name}`,
    }
  }
  return undefined
})
</script>

<template>
  <SlideFrame
    :tone="tone"
    :default-canvas="canvases[variant] ?? 'white'"
    :chrome="!divider"
    class="tp-title-frame"
    :class="{ 'tp-divider-frame': divider }"
  >
    <div class="tp-hero" :data-variant="variant">
      <p v-if="cue && !divider && variant !== 'prompt'" class="tp-cue">
        {{ cue }}
      </p>
      <slot />
      <div v-if="bar" class="tp-divider-bar">
        <span class="tp-divider-bar-segments" aria-hidden="true">
          <span v-for="(current, i) in bar.segments" :key="i" :data-current="current" />
        </span>
        <span class="tp-divider-bar-label">{{ bar.label }}</span>
      </div>
    </div>
  </SlideFrame>
</template>
