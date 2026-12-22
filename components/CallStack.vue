<script setup lang="ts">
import { computed } from 'vue'

/**
 * One frame per call, newest on top, for functions and recursion.
 * Give frames oldest first; the stack draws them newest first.
 */
const props = defineProps<{
  frames: readonly { name: string, vars?: string, note?: string, state?: 'active' | 'waiting' | 'done' }[]
}>()

const shown = computed(() => [...props.frames].reverse())
</script>

<template>
  <ol class="tp-call-stack" aria-label="Call stack, newest call first">
    <li v-for="(frame, i) in shown" :key="`${frame.name}-${i}`" :data-state="frame.state ?? (i === 0 ? 'active' : 'waiting')">
      <span><span class="tp-call-stack-name">{{ frame.name }}</span> <span v-if="frame.vars" class="tp-call-stack-vars">{{ frame.vars }}</span></span>
      <span v-if="frame.note" class="tp-call-stack-note">{{ frame.note }}</span>
    </li>
  </ol>
</template>
