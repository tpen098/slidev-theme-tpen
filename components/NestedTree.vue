<script setup lang="ts">
import NestedTreeBranch from './NestedTreeBranch.vue'

/**
 * A dictionary or JSON value drawn as a tree of keys. `path` marks the keys
 * a lookup walks through, such as `['leave', 'left']`.
 */
defineProps<{
  value: Record<string, unknown> | unknown[]
  path?: readonly (string | number)[]
}>()
</script>

<template>
  <div class="tp-nested-tree" role="tree">
    <NestedTreeBranch :value="value" :path="path ?? []" />
  </div>
</template>
