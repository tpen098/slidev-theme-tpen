<script setup lang="ts">
import { computed } from 'vue'
import { renderSVG } from 'uqr'

/** A link with its readable address and a QR code, for repositories, forms and readings. */
const props = withDefaults(defineProps<{
  href: string
  label: string
  address?: string
  size?: 'regular' | 'small'
}>(), { size: 'regular' })

const qr = computed(() => renderSVG(props.href, { border: 2, blackColor: 'currentColor', whiteColor: 'transparent' }))
</script>

<template>
  <a class="resource-link" :data-size="size" :href="href" target="_blank" rel="noopener noreferrer">
    <span class="resource-link-text">
      <strong>{{ label }} ↗</strong>
      <small v-if="address">{{ address }}</small>
    </span>
    <span class="resource-link-qr" aria-hidden="true" v-html="qr" />
  </a>
</template>
