<script setup lang="ts">
/**
 * A screenshot with numbered markers and the matching steps beside it.
 * Put the picture in the `image` slot and the steps, as an ordered list,
 * in the default slot. Marker `x` and `y` are percentages of the picture.
 */
withDefaults(defineProps<{
  markers: readonly { x: number, y: number }[]
  width?: number
}>(), { width: 520 })
</script>

<template>
  <div class="tp-annotated">
    <figure class="tp-annotated-figure" :style="{ width: `${width}px` }">
      <slot name="image" />
      <span v-for="(marker, i) in markers" :key="i" class="tp-annotated-marker" :style="{ left: `${marker.x}%`, top: `${marker.y}%` }">{{ i + 1 }}</span>
    </figure>
    <div class="tp-annotated-steps"><slot /></div>
  </div>
</template>
