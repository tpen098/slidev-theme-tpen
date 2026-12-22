<script setup lang="ts">
/**
 * One table style for every table. Wrap a markdown table; `tight` packs
 * more rows. `code` sets the first column in the code font.
 */
withDefaults(defineProps<{
  tight?: boolean
  code?: boolean
}>(), { tight: false, code: false })
</script>

<template>
  <div class="tp-table" :data-tight="tight" :data-code="code">
    <slot />
  </div>
</template>
