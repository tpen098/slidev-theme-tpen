<script setup lang="ts">
import { computed } from 'vue'
import VClick from '@slidev/client/builtin/VClick.ts'

/**
 * Scrambled lines to put in order (a Parsons problem). Give the lines in
 * their correct order and `shuffle`, the order to show them in.
 * The working program appears on click `at`.
 */
const props = withDefaults(defineProps<{
  lines: readonly string[]
  shuffle: readonly number[]
  label?: string
  at?: number
}>(), { label: 'Your program', at: 1 })

const indent = (line: string) => line.match(/^\s*/)?.[0].length ?? 0
const shown = computed(() => props.shuffle.map(i => ({ text: props.lines[i].trim(), index: i })))
</script>

<template>
  <div class="tp-order-lines">
    <ol class="tp-order-lines-pool" aria-label="Lines to order">
      <li v-for="line in shown" :key="line.index"><code>{{ line.text }}</code></li>
    </ol>
    <section class="tp-order-lines-target" :aria-label="label">
      <div class="tp-order-lines-label">{{ label }}</div>
      <VClick :at="at">
        <ol class="tp-order-lines-answer">
          <li v-for="(line, i) in lines" :key="i" :style="{ paddingLeft: `${indent(line)}ch` }"><code>{{ line.trim() }}</code></li>
        </ol>
      </VClick>
    </section>
  </div>
</template>
