<script setup lang="ts">
import Title from './title.vue'

/** The last slide of a deck: the title layout's close variant. */
defineProps<{ cue?: string, tone?: string }>()
</script>

<template>
  <Title variant="close" :cue="cue" :tone="tone">
    <slot />
  </Title>
</template>
