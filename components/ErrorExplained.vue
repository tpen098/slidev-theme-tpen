<script setup lang="ts">
/**
 * A traceback with its parts read out: where it happened, what kind of
 * error, and why. Put the traceback in the default slot as a code block.
 */
defineProps<{
  parts: readonly { label: string, value: string }[]
}>()
</script>

<template>
  <div class="tp-error">
    <div class="tp-error-trace"><slot /></div>
    <dl class="tp-error-parts">
      <div v-for="part in parts" :key="part.label">
        <dt>{{ part.label }}</dt>
        <dd>{{ part.value }}</dd>
      </div>
    </dl>
  </div>
</template>
