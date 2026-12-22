<script setup lang="ts">
/**
 * A screenshot with numbered markers and the matching steps beside it.
 * Marker `x` and `y` are percentages of the picture. Put the steps, as an
 * ordered list, in the default slot.
 */
withDefaults(defineProps<{
  src: string
  alt?: string
  markers: readonly { x: number, y: number }[]
  width?: number
}>(), { alt: '', width: 520 })
</script>

<template>
  <div class="tp-annotated">
    <figure class="tp-annotated-figure" :style="{ width: `${width}px` }">
      <img :src="src" :alt="alt">
      <span v-for="(marker, i) in markers" :key="i" class="tp-annotated-marker" :style="{ left: `${marker.x}%`, top: `${marker.y}%` }">{{ i + 1 }}</span>
    </figure>
    <div class="tp-annotated-steps"><slot /></div>
  </div>
</template>
