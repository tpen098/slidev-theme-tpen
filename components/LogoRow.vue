<script setup lang="ts">
/**
 * Logos at one height in one row. Put the logos in the default slot as
 * images, or links around images. Use horizontal logos where a project has one.
 * `plate` sets the logos on a light plate so dark logos stay visible:
 * `auto` (default) only on a dark slide, `always`, or `never`.
 */
withDefaults(defineProps<{
  height?: number
  plate?: 'auto' | 'always' | 'never'
}>(), { height: 48, plate: 'auto' })
</script>

<template>
  <div class="tp-logo-row" :data-plate="plate" :style="{ '--logo-height': `${height}px` }">
    <slot />
  </div>
</template>
