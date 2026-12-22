<script setup lang="ts">
import ResourceLink from './ResourceLink.vue'

/** Contact links with QR codes in one row, for the closing slide. */
defineProps<{
  links: readonly { label: string, href: string, address?: string }[]
}>()
</script>

<template>
  <div class="tp-contact-links">
    <ResourceLink v-for="link in links" :key="link.href" :href="link.href" :label="link.label" :address="link.address" size="small" />
  </div>
</template>
