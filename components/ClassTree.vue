<script setup lang="ts">
// A parent class above its subclasses, joined by "is a" lines with a hollow arrow at the parent.
// direction="right" puts the parent on the left and stacks the subclasses on the right.
// Subclass cards list only what they add or override; the parent's members are inherited.
defineProps<{
  label?: string
  relation?: string
  direction?: 'down' | 'right'
}>()
</script>

<template>
  <figure class="class-tree" :data-direction="direction ?? 'down'" :aria-label="label">
    <div class="class-tree-parent"><slot name="parent" /></div>
    <div class="class-tree-link" aria-hidden="true">
      <svg viewBox="0 0 20 14" class="class-tree-arrow"><path d="M10 1 L19 13 L1 13 Z" /></svg>
      <span v-if="relation" class="class-tree-relation">{{ relation }}</span>
    </div>
    <div class="class-tree-children"><slot /></div>
  </figure>
</template>
