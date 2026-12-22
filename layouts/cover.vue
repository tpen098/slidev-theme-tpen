<script setup lang="ts">
import Title from './title.vue'

/** The first slide of a deck: the title layout's cover variant. */
defineProps<{ cue?: string, tone?: string }>()
</script>

<template>
  <Title variant="cover" :cue="cue" :tone="tone">
    <slot />
  </Title>
</template>
