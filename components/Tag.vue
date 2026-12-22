<script setup lang="ts">
/** A small label on a card or member: new, override, optional, today. */
defineProps<{ tone?: string }>()
</script>

<template>
  <span class="tp-tag" :data-tone="tone"><slot /></span>
</template>
