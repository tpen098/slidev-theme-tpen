<script setup lang="ts">
import { computed } from 'vue'

/** A timed discussion in three steps. Give a time and a task for each step. */
const props = defineProps<{
  steps: readonly { time: string, text: string, label?: string }[]
}>()

const names = ['Think', 'Pair', 'Share']
const shown = computed(() => props.steps.map((step, i) => ({ ...step, label: step.label ?? names[i] ?? `Step ${i + 1}` })))
</script>

<template>
  <ol class="tp-think-pair-share">
    <li v-for="step in shown" :key="step.label">
      <span class="tp-think-pair-share-time">{{ step.time }}</span>
      <strong>{{ step.label }}</strong>
      <span>{{ step.text }}</span>
    </li>
  </ol>
</template>
