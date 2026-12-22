<script setup lang="ts">
import SlideFrame from '../components/SlideFrame.vue'
import ActivityLabel from '../components/ActivityLabel.vue'

/**
 * The plain content slide: a headline, subtext and prose. With an `items`
 * slot it lays out peer boxes in 2 to 4 columns, a stack, or a numbered
 * sequence.
 */
withDefaults(defineProps<{
  tone?: string
  activity?: string
  cols?: 2 | 3 | 4
  flow?: 'stack' | 'row' | 'sequence'
}>(), { cols: 3 })
</script>

<template>
  <SlideFrame :tone="tone" :activity="activity">
    <div v-if="$slots.default" class="tp-heading" :class="{ 'tp-prose': !$slots.items }">
      <slot />
      <ActivityLabel :activity="activity" />
    </div>
    <ol v-if="$slots.items && flow === 'sequence'" class="tp-sequence" role="list">
      <slot name="items" />
    </ol>
    <section v-else-if="$slots.items" class="tp-grid" :data-columns="cols" :data-flow="flow ?? (cols === 2 ? 'stack' : 'row')">
      <slot name="items" />
    </section>
    <slot name="bottom" />
  </SlideFrame>
</template>
