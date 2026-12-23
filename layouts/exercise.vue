<script setup lang="ts">
import { computed } from 'vue'
import SlideFrame from '../components/SlideFrame.vue'
import ActivityLabel from '../components/ActivityLabel.vue'

/**
 * An activity: the task, optional starter material and output, and a
 * "Check your work" box. `activity` sets both the label and the colour:
 * exercise, challenge, hands-on, quiz or refactor.
 * With the starter aside, `asideWidth` sizes its column: `narrow`,
 * `medium` (default), `wide`, `fit` (as wide as its content) or a width
 * in pixels, which keeps the column the same on every slide.
 */
const props = withDefaults(defineProps<{
  activity?: string
  file?: string
  outputPosition?: 'below' | 'aside'
  asideWidth?: 'narrow' | 'medium' | 'wide' | 'fit' | number
}>(), {
  activity: 'exercise',
  outputPosition: 'below',
  asideWidth: 'medium',
})

const asideColumns: Record<string, string> = {
  narrow: 'minmax(0, 1.45fr) minmax(0, 0.55fr)',
  medium: 'minmax(0, 1fr) minmax(0, 0.8fr)',
  wide: 'minmax(0, 0.55fr) minmax(0, 1.45fr)',
  fit: 'minmax(0, 1fr) auto',
}

const bodyStyle = computed(() => {
  const width = props.asideWidth
  const columns = typeof width === 'number' || /^\d+$/.test(String(width))
    ? `minmax(0, 1fr) ${width}px`
    : asideColumns[width] ?? asideColumns.medium
  return { '--aside-columns': columns }
})
</script>

<template>
  <SlideFrame :activity="activity">
    <div class="tp-heading">
      <slot name="heading" />
      <ActivityLabel :activity="activity" />
    </div>
    <div class="tp-exercise-body" :data-output-position="outputPosition" :style="bodyStyle">
      <section v-if="$slots.default"><slot /></section>
      <section v-if="file || $slots.starter || $slots.output" aria-label="Starter material">
        <div v-if="file" class="tp-file">{{ file.split('/').pop() }}</div>
        <slot name="starter" />
        <slot name="output" />
      </section>
    </div>
    <aside v-if="$slots.check" class="tp-check" aria-label="Check your work">
      <div class="tp-check-title"><span aria-hidden="true">✓</span> Check your work</div>
      <slot name="check" />
    </aside>
  </SlideFrame>
</template>
