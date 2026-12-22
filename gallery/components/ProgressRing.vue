<script setup lang="ts">
import { computed } from 'vue'

/**
 * An example of a deck's own component. It lives in the deck's components/
 * folder, Slidev registers it by name, and it draws only with the theme's
 * tokens, so it follows every colour scheme.
 */
const props = withDefaults(defineProps<{ value: number, label: string }>(), {})
const dash = computed(() => `${(props.value / 100) * 251.3} 251.3`)
</script>

<template>
  <figure class="progress-ring">
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="40" class="progress-ring-track" />
      <circle cx="50" cy="50" r="40" class="progress-ring-value" :stroke-dasharray="dash" />
    </svg>
    <figcaption><strong>{{ value }}%</strong><span>{{ label }}</span></figcaption>
  </figure>
</template>

<style scoped>
.progress-ring { display: grid; justify-items: center; gap: var(--tp-space-1); margin: 0; }
.progress-ring svg { width: 160px; height: 160px; transform: rotate(-90deg); }
.progress-ring circle { fill: none; stroke-width: 10; }
.progress-ring-track { stroke: var(--tp-surface); }
.progress-ring-value { stroke: var(--accent-ink); stroke-linecap: round; }
.progress-ring figcaption { display: grid; justify-items: center; }
.progress-ring strong { font: 650 var(--tp-type-subhead) var(--tp-font-sans); }
.progress-ring span { color: var(--tp-muted); font-size: var(--tp-type-caption); }
</style>
