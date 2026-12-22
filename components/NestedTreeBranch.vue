<script setup lang="ts">
import { computed } from 'vue'

/** One level of a NestedTree. Internal: use NestedTree. */
const props = defineProps<{
  value: unknown
  path: readonly (string | number)[]
}>()

const entries = computed(() => {
  const value = props.value as Record<string, unknown> | unknown[]
  return Array.isArray(value)
    ? value.map((item, i) => ({ key: i, item, index: true }))
    : Object.entries(value ?? {}).map(([key, item]) => ({ key, item, index: false }))
})

const leaf = (item: unknown) => item === null || typeof item !== 'object'
const show = (item: unknown) => typeof item === 'string' ? `"${item}"` : item === null ? 'None' : item === true ? 'True' : item === false ? 'False' : String(item)
const onPath = (key: string | number) => props.path.length > 0 && String(props.path[0]) === String(key)
</script>

<template>
  <template v-for="entry in entries" :key="entry.key">
    <div class="tp-nested-row" role="treeitem" :data-active="onPath(entry.key)">
      <span class="tp-nested-key" :data-index="entry.index">{{ entry.index ? `[${entry.key}]` : `"${entry.key}"` }}</span>
      <span v-if="leaf(entry.item)" class="tp-nested-value">{{ show(entry.item) }}</span>
    </div>
    <div v-if="!leaf(entry.item)" class="tp-nested-branch">
      <NestedTreeBranch :value="entry.item" :path="onPath(entry.key) ? path.slice(1) : []" />
    </div>
  </template>
</template>
