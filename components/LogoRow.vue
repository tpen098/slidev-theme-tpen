<script setup lang="ts">
/**
 * Logos at one height in one row. Put the logos in the default slot as
 * images, or links around images. Use horizontal logos where a project has one.
 */
withDefaults(defineProps<{
  height?: number
}>(), { height: 48 })
</script>

<template>
  <div class="tp-logo-row" :style="{ '--logo-height': `${height}px` }">
    <slot />
  </div>
</template>
