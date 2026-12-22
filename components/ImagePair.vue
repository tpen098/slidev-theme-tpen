<script setup lang="ts">
/**
 * Two pictures side by side with captions: before and after, or two
 * options. Put the pictures in the `left` and `right` slots.
 */
defineProps<{
  captions?: readonly [string, string]
}>()
</script>

<template>
  <div class="tp-image-pair">
    <figure>
      <slot name="left" />
      <figcaption v-if="captions?.[0]">{{ captions[0] }}</figcaption>
    </figure>
    <figure>
      <slot name="right" />
      <figcaption v-if="captions?.[1]">{{ captions[1] }}</figcaption>
    </figure>
  </div>
</template>
