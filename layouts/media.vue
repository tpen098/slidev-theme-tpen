<script setup lang="ts">
import SlideFrame from '../components/SlideFrame.vue'
import ActivityLabel from '../components/ActivityLabel.vue'

type CaptionPosition = `${'top' | 'center' | 'bottom'}-${'left' | 'center' | 'right'}`

/**
 * One figure, diagram or screenshot under the headline.
 * figure: centred, as wide as the header allows, keeping its shape.
 * split: text on the left, the figure on the right.
 * bleed: an edge-to-edge picture with the caption over it, no chrome.
 */
withDefaults(defineProps<{
  tone?: string
  activity?: string
  variant?: 'figure' | 'split' | 'bleed'
  captionPosition?: CaptionPosition
}>(), { variant: 'figure', captionPosition: 'bottom-left' })
</script>

<template>
  <SlideFrame :tone="tone" :activity="activity" :chrome="variant !== 'bleed'">
    <div v-if="variant !== 'bleed' && $slots.heading" class="tp-heading">
      <slot name="heading" />
      <ActivityLabel :activity="activity" />
    </div>
    <div class="tp-media" :data-variant="variant" :data-caption-position="variant === 'bleed' ? captionPosition : undefined">
      <div v-if="variant === 'split'" class="tp-media-copy"><slot /></div>
      <figure class="tp-figure">
        <div class="tp-figure-content"><slot name="visual" /></div>
        <figcaption v-if="$slots.caption"><slot name="caption" /></figcaption>
      </figure>
    </div>
  </SlideFrame>
</template>
