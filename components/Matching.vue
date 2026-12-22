<script setup lang="ts">
import { computed } from 'vue'
import VClick from '@slidev/client/builtin/VClick.ts'

/**
 * Pair each term with its meaning, or code with its output. Give the pairs
 * matched, and `order`, how to scramble the right column. The matching
 * letters appear on click `at`.
 */
const props = withDefaults(defineProps<{
  pairs: readonly { left: string, right: string }[]
  order: readonly number[]
  code?: boolean
  at?: number
}>(), { code: false, at: 1 })

const letter = (i: number) => String.fromCharCode(65 + i)
const right = computed(() => props.order.map(i => props.pairs[i].right))
const answer = (i: number) => letter(props.order.indexOf(i))
</script>

<template>
  <div class="tp-matching">
    <ol class="tp-matching-left">
      <li v-for="(pair, i) in pairs" :key="i">
        <code v-if="code">{{ pair.left }}</code>
        <span v-else>{{ pair.left }}</span>
        <span class="tp-matching-slot"><VClick :at="at"><span class="tp-matching-answer">{{ answer(i) }}</span></VClick></span>
      </li>
    </ol>
    <ol class="tp-matching-right">
      <li v-for="(text, i) in right" :key="i">
        <span class="tp-matching-letter">{{ letter(i) }}</span>
        <span>{{ text }}</span>
      </li>
    </ol>
  </div>
</template>
