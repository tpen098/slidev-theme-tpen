<script setup lang="ts">
import ConsoleTranscript from './ConsoleTranscript.vue'

defineProps<{
  label: string
  cases: readonly {
    label: string
    tone: 'success' | 'failure'
    lines: readonly { prompt?: string, input?: string, text?: string }[]
  }[]
  step?: number
  compactInputs?: boolean
}>()
</script>

<template>
  <section class="trace-cases" :aria-label="label">
    <h2 class="trace-cases-label">{{ label }}</h2>
    <div
      v-for="(example, i) in cases" :key="example.label"
      class="trace-case" :data-tone="example.tone"
      :style="{ visibility: step !== undefined && step <= i ? 'hidden' : undefined }"
      :data-active="step === i + 1"
      :data-muted="step !== undefined && step > 0 && step <= cases.length && step !== i + 1"
    >
      <h3>{{ example.label }}</h3>
      <ConsoleTranscript v-if="example.lines.length" :lines="example.lines" :compact-inputs="compactInputs" />
    </div>
  </section>
</template>
