<script setup lang="ts">
import { computed } from 'vue'
import ConsoleTranscript from './ConsoleTranscript.vue'

type Line = { prompt?: string, input?: string, text?: string, at?: number, inputAt?: number }

const props = withDefaults(defineProps<{
  lines: readonly Line[]
  step?: number
  rows?: number
}>(), { step: Infinity, rows: 8 })

const shown = computed(() => props.lines.filter(line => (line.at ?? 0) <= props.step).length)
const offset = computed(() => Math.max(0, shown.value - props.rows))
</script>

<template>
  <div class="scrolling-transcript" :style="{ '--rows': rows }" :data-scrolled="offset > 0">
    <ConsoleTranscript :lines="lines" :step="step" :style="{ transform: `translateY(calc(${-offset} * var(--transcript-line)))` }" />
  </div>
</template>
