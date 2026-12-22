<script setup lang="ts">
import SlideFrame from '../../components/SlideFrame.vue'

/**
 * An example of a deck's own layout. It lives in the deck's layouts/ folder
 * and is built on the theme's SlideFrame, so it keeps the header, footer,
 * activity colours and colour schemes. In a deck that installs the theme
 * from npm, import it from 'slidev-theme-tpen/components/SlideFrame.vue'.
 */
defineProps<{ tone?: string }>()
</script>

<template>
  <SlideFrame :tone="tone">
    <div class="statement"><slot /></div>
  </SlideFrame>
</template>

<style scoped>
.statement { display: grid; flex: 1; align-content: center; gap: var(--tp-space-2); max-width: 30ch; }
.statement :deep(h1) { font-size: var(--tp-type-section); }
.statement :deep(p) { color: var(--tp-muted); font-size: var(--tp-type-card-body); }
</style>
