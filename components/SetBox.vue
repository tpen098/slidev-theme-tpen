<script setup lang="ts">
// A set drawn as a box of items. Order inside the box means nothing.
withDefaults(defineProps<{
  name: string
  items: readonly (string | number)[]
  active?: string | number
  removed?: string | number
  hidden?: boolean
}>(), { hidden: false })
</script>

<template>
  <div class="set-box" :style="{ visibility: hidden ? 'hidden' : undefined }">
    <div class="set-box-name">{{ name }}</div>
    <div class="set-box-items" :aria-label="`${name} holds ${items.length} items`">
      <span v-if="!items.length && removed === undefined" class="set-box-empty">empty set()</span>
      <span v-for="item in items" :key="item" class="set-box-item" :data-active="active === item">'{{ item }}'</span>
      <span v-if="removed !== undefined" class="set-box-item" data-removed="true">'{{ removed }}'</span>
    </div>
  </div>
</template>
