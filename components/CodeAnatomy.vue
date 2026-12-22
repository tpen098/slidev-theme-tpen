<script setup lang="ts">
/** One line of code with its parts labelled underneath. Parts without a label are plain glue. */
defineProps<{
  parts: readonly { code: string, label?: string, tone?: string }[]
  size?: 'regular' | 'large'
}>()
</script>

<template>
  <figure class="tp-anatomy" :data-size="size ?? 'large'">
    <div class="tp-anatomy-line">
      <span v-for="(part, i) in parts" :key="i" class="tp-anatomy-part" :data-labelled="!!part.label" :data-tone="part.tone ?? 'concept'">
        <code>{{ part.code }}</code>
        <span v-if="part.label" class="tp-anatomy-label">{{ part.label }}</span>
      </span>
    </div>
  </figure>
</template>
