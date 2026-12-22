<script setup lang="ts">
import { computed } from 'vue'

/**
 * A desktop app or browser window around a real screenshot.
 * Give `title` for an app window or `url` for a browser page.
 * `width` sets the screenshot width: small, medium, large, full or pixels.
 */
const props = withDefaults(defineProps<{
  title?: string
  url?: string
  width?: 'small' | 'medium' | 'large' | 'full' | number
}>(), { width: 'medium' })

const widths = { small: 320, medium: 440, large: 560, full: '100%' }
const size = computed(() => {
  const w = typeof props.width === 'number' ? props.width : widths[props.width] ?? widths.medium
  return typeof w === 'number' ? `${w}px` : w
})
</script>

<template>
  <figure class="window-frame" :data-kind="url ? 'browser' : 'app'" :style="{ '--window-width': size }">
    <header class="window-frame-bar">
      <span class="window-frame-controls" aria-hidden="true"><i /><i /><i /></span>
      <span v-if="url" class="window-frame-url">{{ url }}</span>
      <span v-else class="window-frame-title">{{ title }}</span>
    </header>
    <div class="window-frame-body"><slot /></div>
  </figure>
</template>
