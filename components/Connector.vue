<script setup lang="ts">
import { computed } from 'vue'

/**
 * One arrow on its own, for joining pieces that are not in a diagram.
 * flow: data or control moves on. is-a: subclass to parent (hollow head).
 * has: owner to what it holds (diamond at the owner). built-by: object to its class (dashed).
 */
const props = withDefaults(defineProps<{
  kind?: 'flow' | 'is-a' | 'has' | 'built-by'
  label?: string
  direction?: 'right' | 'left' | 'down' | 'up'
  length?: number
}>(), { kind: 'flow', direction: 'right', length: 64 })

const vertical = computed(() => props.direction === 'down' || props.direction === 'up')
const L = computed(() => props.length)
/** The arrow is drawn pointing right, then turned to face its direction. */
const turn = computed(() => ({
  right: undefined,
  left: `translate(${L.value} 0) scale(-1 1)`,
  down: 'rotate(90)',
  up: `translate(0 ${L.value}) rotate(-90)`,
})[props.direction])
</script>

<template>
  <span class="tp-connector" :data-direction="direction" :data-kind="kind" role="img" :aria-label="label ?? kind">
    <span v-if="label">{{ label }}</span>
    <svg :width="vertical ? 16 : L" :height="vertical ? L : 16" :viewBox="vertical ? `-8 0 16 ${L}` : `0 -8 ${L} 16`" aria-hidden="true">
      <g :transform="turn">
        <path :d="`M ${kind === 'has' ? 12 : 0} 0 H ${kind === 'is-a' ? L - 12 : L - 2}`" :stroke-dasharray="kind === 'built-by' ? '6 5' : undefined" />
        <path v-if="kind === 'flow'" class="tp-connector-head-fill" :d="`M ${L - 10} -5 L ${L} 0 L ${L - 10} 5 z`" />
        <path v-if="kind === 'built-by'" :d="`M ${L - 9} -5 L ${L - 1} 0 L ${L - 9} 5`" />
        <path v-if="kind === 'is-a'" class="tp-connector-head-hollow" :d="`M ${L - 12} -6 L ${L} 0 L ${L - 12} 6 z`" />
        <path v-if="kind === 'has'" class="tp-connector-head-fill" d="M 0 0 L 6 -4 L 12 0 L 6 4 z" />
      </g>
    </svg>
  </span>
</template>
