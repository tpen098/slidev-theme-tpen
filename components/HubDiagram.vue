<script setup lang="ts">
/** One shared core and the interfaces that reuse it. `highlight` marks the spokes of today's topic. */
defineProps<{
  core: { label: string, sub?: string }
  spokes: readonly { label: string, sub?: string, tag?: string, highlight?: boolean }[]
}>()
</script>

<template>
  <figure class="tp-hub" :style="{ '--spokes': spokes.length }">
    <div class="tp-hub-core">
      <strong>{{ core.label }}</strong>
      <span v-if="core.sub">{{ core.sub }}</span>
    </div>
    <div v-for="spoke in spokes" :key="spoke.label" class="tp-hub-spoke" :data-highlight="spoke.highlight">
      <span v-if="spoke.tag" class="tp-tag" :data-tone="spoke.highlight ? 'good' : undefined">{{ spoke.tag }}</span>
      <strong>{{ spoke.label }}</strong>
      <span v-if="spoke.sub">{{ spoke.sub }}</span>
    </div>
  </figure>
</template>
