<script setup lang="ts">
import VClick from '@slidev/client/builtin/VClick.ts'

/**
 * A question's lettered answers. The correct ones are marked on click `at`
 * (the first click by default). Set `code` for answers that are code.
 */
withDefaults(defineProps<{
  options: readonly { text: string, correct?: boolean }[]
  code?: boolean
  at?: number
  columns?: 1 | 2
}>(), { code: false, at: 1, columns: 2 })

const letter = (i: number) => String.fromCharCode(65 + i)
</script>

<template>
  <ol class="tp-choices" :data-columns="columns">
    <li v-for="(option, i) in options" :key="i" :data-correct="!!option.correct">
      <span class="tp-choices-letter">{{ letter(i) }}</span>
      <code v-if="code">{{ option.text }}</code>
      <span v-else>{{ option.text }}</span>
      <VClick v-if="option.correct" :at="at"><span class="tp-choices-reveal tp-answer" data-kind="correct">✓ Correct</span></VClick>
    </li>
  </ol>
</template>
