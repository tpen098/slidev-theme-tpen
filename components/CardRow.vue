<script setup lang="ts">
/** Cards side by side, centred, with the standard gap. Use it instead of a styled div. */
withDefaults(defineProps<{ align?: 'start' | 'center' | 'end', wrap?: boolean }>(), { align: 'start', wrap: false })
</script>

<template>
  <div class="tp-card-row" :data-align="align" :data-wrap="wrap"><slot /></div>
</template>
