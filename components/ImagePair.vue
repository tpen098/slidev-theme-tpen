<script setup lang="ts">
/** Two pictures side by side with captions: before and after, or two options. */
defineProps<{
  images: readonly [{ src: string, caption?: string, alt?: string }, { src: string, caption?: string, alt?: string }]
}>()
</script>

<template>
  <div class="tp-image-pair">
    <figure v-for="image in images" :key="image.src">
      <img :src="image.src" :alt="image.alt ?? image.caption ?? ''">
      <figcaption v-if="image.caption">{{ image.caption }}</figcaption>
    </figure>
  </div>
</template>
