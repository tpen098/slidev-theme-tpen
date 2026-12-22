<script setup lang="ts">
import { computed } from 'vue'

/**
 * A full-width note box, like an Obsidian callout: note, tip, warning or fact.
 * The type sets the colour, the mark and the default title.
 */
const props = withDefaults(defineProps<{
  type?: 'note' | 'tip' | 'warning' | 'fact'
  title?: string
}>(), { type: 'note' })

const kinds = {
  note: { mark: 'i', title: 'Note', tone: 'concept' },
  tip: { mark: '✓', title: 'Tip', tone: 'good' },
  warning: { mark: '!', title: 'Warning', tone: 'bad' },
  fact: { mark: '★', title: 'Fact', tone: 'wait' },
} as const

const kind = computed(() => kinds[props.type] ?? kinds.note)
</script>

<template>
  <aside class="tp-callout" :data-type="type" :style="{ '--callout-ink': `var(--tp-${kind.tone}-ink)`, '--callout-wash': `var(--tp-${kind.tone}-wash)` }">
    <div class="tp-callout-title">
      <span class="tp-callout-mark" aria-hidden="true">{{ kind.mark }}</span>
      <span>{{ title ?? kind.title }}</span>
    </div>
    <div class="tp-callout-body"><slot /></div>
  </aside>
</template>
