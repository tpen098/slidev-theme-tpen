<script setup lang="ts">
/**
 * A peer box with an icon, a title and one line. Put two to four in the
 * default layout's `items` slot. `icon` is an `i-carbon-*` class or a short glyph.
 */
defineProps<{
  icon?: string
  title: string
  tag?: string
}>()
</script>

<template>
  <article class="tp-icon-card">
    <header>
      <span v-if="icon?.startsWith('i-')" class="tp-icon-card-icon" :class="icon" aria-hidden="true" />
      <span v-else-if="icon" class="tp-icon-card-icon tp-icon-card-glyph" aria-hidden="true">{{ icon }}</span>
      <h2>{{ title }}</h2>
      <span v-if="tag" class="tp-tag">{{ tag }}</span>
    </header>
    <div class="tp-icon-card-body"><slot /></div>
  </article>
</template>
