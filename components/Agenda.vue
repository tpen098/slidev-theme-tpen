<script setup lang="ts">
/** The session in blocks with times. Mark breaks with `kind: 'break'` and the current block with `current`. */
defineProps<{
  items: readonly { time: string, label: string, kind?: 'break', current?: boolean }[]
}>()
</script>

<template>
  <ol class="tp-agenda">
    <li v-for="entry in items" :key="`${entry.time}-${entry.label}`" :data-kind="entry.kind" :data-current="entry.current">
      <span class="tp-agenda-time">{{ entry.time }}</span>
      <span class="tp-agenda-label">{{ entry.label }}</span>
    </li>
  </ol>
</template>
