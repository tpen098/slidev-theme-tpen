<script setup lang="ts">
/**
 * Logos at one height in one row. Use horizontal logos where a project
 * has one; each keeps its shape. Logos with `href` link out.
 */
withDefaults(defineProps<{
  logos: readonly { src: string, name: string, href?: string }[]
  height?: number
}>(), { height: 48 })
</script>

<template>
  <ul class="tp-logo-row" :style="{ '--logo-height': `${height}px` }">
    <li v-for="logo in logos" :key="logo.name">
      <a v-if="logo.href" :href="logo.href" target="_blank" rel="noopener noreferrer"><img :src="logo.src" :alt="logo.name"></a>
      <img v-else :src="logo.src" :alt="logo.name">
    </li>
  </ul>
</template>
