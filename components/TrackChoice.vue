<script setup lang="ts">
/** Several projects that practise the same skills. Students pick one. */
defineProps<{
  tracks: readonly { name: string, file?: string, text?: string, icon?: string }[]
}>()
</script>

<template>
  <ul class="tp-tracks" :data-count="tracks.length">
    <li v-for="track in tracks" :key="track.name">
      <span v-if="track.icon?.startsWith('i-')" class="tp-tracks-icon" :class="track.icon" aria-hidden="true" />
      <span v-else-if="track.icon" class="tp-tracks-icon tp-icon-card-glyph" aria-hidden="true">{{ track.icon }}</span>
      <strong>{{ track.name }}</strong>
      <code v-if="track.file">{{ track.file }}</code>
      <span v-if="track.text" class="tp-tracks-text">{{ track.text }}</span>
    </li>
  </ul>
</template>
