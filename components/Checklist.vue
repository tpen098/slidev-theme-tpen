<script setup lang="ts">
type Item = string | { text: string, done?: boolean, code?: boolean }

/**
 * Things to have or confirm, ticked off. Strings are ticked; give
 * `{ text, done: false }` for an open item. Use `all` to tick every item,
 * for key takeaways.
 */
const props = withDefaults(defineProps<{
  items: readonly Item[]
  all?: boolean
}>(), { all: false })

const item = (value: Item) => typeof value === 'string' ? { text: value, done: true } : { done: props.all, ...value }
</script>

<template>
  <ul class="tp-checklist">
    <li v-for="(entry, i) in items.map(item)" :key="i" :data-done="all || entry.done">
      <span class="tp-checklist-mark" aria-hidden="true">{{ all || entry.done ? '✓' : '' }}</span>
      <code v-if="entry.code">{{ entry.text }}</code>
      <span v-else>{{ entry.text }}</span>
    </li>
  </ul>
</template>
