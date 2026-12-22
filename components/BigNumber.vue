<script setup lang="ts">
/** One figure that makes the point, with what it measures and where it comes from. */
defineProps<{
  value: string | number
  label?: string
  source?: string
}>()
</script>

<template>
  <figure class="tp-big-number">
    <div class="tp-big-number-value">{{ value }}</div>
    <figcaption>
      <span v-if="label">{{ label }}</span>
      <slot />
      <cite v-if="source">{{ source }}</cite>
    </figcaption>
  </figure>
</template>
