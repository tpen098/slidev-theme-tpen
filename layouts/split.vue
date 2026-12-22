<script setup lang="ts">
import SlideFrame from '../components/SlideFrame.vue'
import ActivityLabel from '../components/ActivityLabel.vue'

/**
 * Two things that compare: code beside code, text beside a visual, or a
 * stack of two. Use columns only when the two sides are read against each other.
 */
withDefaults(defineProps<{
  tone?: string
  activity?: string
  direction?: 'row' | 'stack'
  ratio?: 'equal' | 'lean-left' | 'wide-left' | 'wide-right'
}>(), { direction: 'row', ratio: 'equal' })
</script>

<template>
  <SlideFrame :tone="tone" :activity="activity">
    <div v-if="$slots.default" class="tp-heading">
      <slot />
      <ActivityLabel :activity="activity" />
    </div>
    <div v-if="$slots.lead" class="tp-lead"><slot name="lead" /></div>
    <div class="tp-split" :data-direction="direction" :data-ratio="ratio">
      <section><slot name="left" /></section>
      <section><slot name="right" /></section>
    </div>
    <slot name="bottom" />
  </SlideFrame>
</template>
