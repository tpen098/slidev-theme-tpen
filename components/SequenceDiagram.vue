<script setup lang="ts">
import { computed } from 'vue'
import { h } from 'vue'
import type { FunctionalComponent } from 'vue'
import VClick from '@slidev/client/builtin/VClick.ts'

/**
 * Messages between two or three sides over time, top to bottom: a browser
 * and a server, a caller and a function. Responses are dashed.
 */
const props = defineProps<{
  actors: readonly string[]
  messages: readonly { from: number, to: number, label: string, kind?: 'request' | 'response', at?: number }[]
  label?: string
}>()

const Reveal: FunctionalComponent<{ at?: number }> = (p, { slots }) => p.at ? h(VClick, { at: p.at }, slots) : slots.default?.()
Reveal.props = ['at']

const lane = (i: number) => ((i + 0.5) / props.actors.length) * 100
const rows = computed(() => props.messages.map((message) => {
  const left = Math.min(lane(message.from), lane(message.to))
  const right = Math.max(lane(message.from), lane(message.to))
  return {
    ...message,
    dir: message.to > message.from ? 'right' : 'left',
    kind: message.kind ?? (message.to > message.from ? 'request' : 'response'),
    style: { left: `${left}%`, width: `${right - left}%` },
    center: `${(left + right) / 2}%`,
  }
}))
</script>

<template>
  <figure class="tp-sequence-diagram" :aria-label="label" :style="{ '--actors': actors.length }">
    <div class="tp-sequence-actors">
      <div v-for="actor in actors" :key="actor" class="tp-sequence-actor">{{ actor }}</div>
    </div>
    <div class="tp-sequence-body">
      <span v-for="(_, i) in actors" :key="i" class="tp-sequence-lifeline" :style="{ left: `${lane(i)}%` }" />
      <Reveal v-for="(message, i) in rows" :key="i" :at="message.at">
        <div class="tp-sequence-message" :data-dir="message.dir" :data-kind="message.kind">
          <span class="tp-sequence-message-line" :style="message.style" />
          <span class="tp-sequence-message-label" :style="{ position: 'absolute', left: message.center, transform: 'translateX(-50%)', bottom: '12px' }">{{ message.label }}</span>
        </div>
      </Reveal>
    </div>
  </figure>
</template>
