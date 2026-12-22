<script setup lang="ts">
import { computed } from 'vue'

/**
 * A small horizontal bar chart from a few numbers, for comparing runs or
 * results. `display` overrides the printed value; `highlight` marks the bar
 * the slide is about.
 */
const props = withDefaults(defineProps<{
  bars: readonly { label: string, value: number, display?: string, highlight?: boolean }[]
  unit?: string
  max?: number
  label?: string
}>(), { unit: '' })

const top = computed(() => props.max ?? Math.max(...props.bars.map(bar => bar.value), 0))
</script>

<template>
  <figure class="tp-bar-chart" :aria-label="label">
    <div v-for="bar in bars" :key="bar.label" class="tp-bar-chart-row" :data-highlight="bar.highlight">
      <span class="tp-bar-chart-label">{{ bar.label }}</span>
      <span class="tp-bar-chart-track">
        <span class="tp-bar-chart-bar" :style="{ width: `${top ? (bar.value / top) * 100 : 0}%` }" />
      </span>
      <span class="tp-bar-chart-value">{{ bar.display ?? `${bar.value}${unit}` }}</span>
    </div>
  </figure>
</template>
