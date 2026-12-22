<script setup lang="ts">
import { computed } from 'vue'
import VClick from '@slidev/client/builtin/VClick.ts'
import SlideFrame from '../components/SlideFrame.vue'
import LessonPanel from '../components/LessonPanel.vue'
import ActivityLabel from '../components/ActivityLabel.vue'

/**
 * A code listing with its output, and optionally a visual such as a
 * variable trace. Code and output read top to bottom unless the output is
 * short and narrow enough to sit aside. `prediction` hides the output
 * behind a prompt until the first click.
 */
const props = withDefaults(defineProps<{
  tone?: string
  activity?: string
  file?: string
  prediction?: string
  outputLabel?: string
  outputTone?: string
  outputPosition?: 'below' | 'aside'
  outputWidth?: 'narrow' | 'medium' | 'wide' | number
  visualPosition?: 'below' | 'aside' | 'beside-output'
  variant?: 'listing' | 'focus'
}>(), {
  outputLabel: 'Output',
  outputTone: 'output',
  outputPosition: 'below',
  outputWidth: 'medium',
  visualPosition: 'below',
  variant: 'listing',
})

const widths = { narrow: 200, medium: 280, wide: 360 }
const width = computed(() => typeof props.outputWidth === 'number' ? props.outputWidth : widths[props.outputWidth] ?? widths.medium)
</script>

<template>
  <SlideFrame
    :tone="tone"
    :activity="activity"
    :class="`tp-code-${variant === 'focus' ? 'focus' : 'listing'}`"
    :data-output-position="outputPosition"
    :data-visual-position="visualPosition"
    :style="{ '--output-width': `${width}px` }"
  >
    <div v-if="$slots.heading" class="tp-heading">
      <slot name="heading" />
      <ActivityLabel :activity="activity" />
    </div>
    <section class="tp-code-example" aria-label="Code">
      <div v-if="file" class="tp-file">{{ file.split('/').pop() }}</div>
      <slot />
    </section>
    <div v-if="$slots.visual" class="tp-code-visual"><slot name="visual" /></div>
    <LessonPanel v-if="$slots.output" class="tp-code-output" :label="outputLabel" :tone="outputTone">
      <div v-if="prediction" class="tp-prediction">
        <VClick :at="1" hide><p class="tp-prediction-prompt">{{ prediction }}</p></VClick>
        <VClick :at="1"><div><slot name="output" /></div></VClick>
      </div>
      <slot v-else name="output" />
    </LessonPanel>
  </SlideFrame>
</template>
