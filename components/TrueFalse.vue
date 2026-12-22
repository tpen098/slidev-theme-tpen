<script setup lang="ts">
import VClick from '@slidev/client/builtin/VClick.ts'
import Answer from './Answer.vue'

/** Statements answered True or False. Every answer shows on click `at`, or one per click with `oneByOne`. */
withDefaults(defineProps<{
  statements: readonly { text: string, answer: boolean, why?: string }[]
  at?: number
  oneByOne?: boolean
}>(), { at: 1, oneByOne: false })
</script>

<template>
  <ul class="tp-true-false">
    <li v-for="(statement, i) in statements" :key="i">
      <span class="tp-true-false-text">{{ statement.text }}</span>
      <VClick :at="oneByOne ? at + i : at">
        <span class="tp-true-false-answer">
          <Answer :value="statement.answer" />
          <span v-if="statement.why" class="tp-true-false-why">{{ statement.why }}</span>
        </span>
      </VClick>
    </li>
  </ul>
</template>
