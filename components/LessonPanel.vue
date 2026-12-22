<script setup lang="ts">
import { computed } from 'vue'
import { toTone } from '../utils/design'

/** A labelled panel: Output, Expected output, Example run, Variables. */
const props = withDefaults(defineProps<{
  label: string
  tone?: string
}>(), {
  tone: 'neutral',
})

const toneStyle = computed(() => {
  const tone = toTone(props.tone, 'neutral')
  return { '--panel-ink': `var(--tp-${tone}-ink)`, '--panel-wash': `var(--tp-${tone}-wash)` }
})
const tone = computed(() => toTone(props.tone, 'neutral'))
</script>

<template>
  <div class="lesson-panel" :data-tone="tone" :style="toneStyle">
    <div class="lesson-label">{{ label }}</div>
    <div class="lesson-panel-body">
      <slot />
    </div>
  </div>
</template>
