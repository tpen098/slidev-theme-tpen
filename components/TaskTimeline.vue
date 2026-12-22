<script setup lang="ts">
// Tasks drawn on a time axis: one row per task or worker, one bar per stretch of work or waiting.
type Span = { from: number, to: number, label?: string, kind?: 'wait' | 'work' | 'switch', at?: number }

const props = withDefaults(defineProps<{
  rows: readonly { label: string, spans: readonly Span[] }[]
  total: number
  tick?: number
  step?: number
  marker?: number
  markerLabel?: string
}>(), { tick: 1, step: Infinity })

const ticks = Array.from({ length: Math.floor(props.total / props.tick) + 1 }, (_, i) => i * props.tick)
const pct = (value: number) => `${(value / props.total) * 100}%`
</script>

<template>
  <figure class="task-timeline" :aria-label="`Timeline over ${total} seconds`">
    <div v-for="row in rows" :key="row.label" class="task-timeline-row">
      <span class="task-timeline-label">{{ row.label }}</span>
      <div class="task-timeline-track">
        <span
          v-for="(span, i) in row.spans" :key="i"
          class="task-timeline-span" :data-kind="span.kind ?? 'wait'"
          :style="{ left: pct(span.from), width: pct(span.to - span.from), visibility: step < (span.at ?? 0) ? 'hidden' : undefined }"
        >{{ span.label }}</span>
      </div>
    </div>
    <div class="task-timeline-row task-timeline-axis" aria-hidden="true">
      <span class="task-timeline-label" />
      <div class="task-timeline-track">
        <span v-for="t in ticks" :key="t" class="task-timeline-tick" :style="{ left: pct(t) }">{{ t }} s</span>
        <span v-if="marker !== undefined" class="task-timeline-marker" :style="{ left: pct(marker), visibility: step < 0 ? 'hidden' : undefined }">{{ markerLabel }}</span>
      </div>
    </div>
  </figure>
</template>
