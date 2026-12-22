<script setup lang="ts">
import { computed } from 'vue'

/** A clear True or False, or a correct or wrong mark on a quiz option. */
const props = defineProps<{
  value?: boolean | 'true' | 'false'
  correct?: boolean
  wrong?: boolean
}>()

const kind = computed(() => {
  if (props.correct)
    return 'correct'
  if (props.wrong)
    return 'wrong'
  return String(props.value) === 'true' ? 'true' : 'false'
})
const text = { true: 'True', false: 'False', correct: '✓ Correct', wrong: '✗ Try again' }
</script>

<template>
  <span class="tp-answer" :data-kind="kind"><slot>{{ text[kind] }}</slot></span>
</template>
