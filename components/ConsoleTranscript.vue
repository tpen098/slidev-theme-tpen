<script setup lang="ts">
withDefaults(defineProps<{
  lines: readonly { prompt?: string, input?: string, text?: string, at?: number, inputAt?: number }[]
  compactInputs?: boolean
  step?: number
}>(), { step: Infinity })
</script>

<template>
  <div class="console-transcript" :data-compact-inputs="compactInputs" aria-live="polite">
    <div v-for="(line, i) in lines" :key="i" class="console-transcript-line"
      :style="{ visibility: step < (line.at ?? 0) ? 'hidden' : undefined }"
      :data-has-input="line.input !== undefined">
      <span v-if="line.prompt">{{ line.prompt }}</span>
      <kbd v-if="line.input !== undefined" :style="{ visibility: step < Math.max(line.at ?? 0, line.inputAt ?? 0) ? 'hidden' : undefined }"><span class="sr-only">Typed input: </span>{{ line.input }}</kbd>
      <span v-if="line.text">{{ line.text }}</span>
    </div>
  </div>
</template>
