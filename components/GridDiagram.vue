<script setup lang="ts">
import Diagram from './Diagram.vue'
import type { DiagramEdge, DiagramNode } from './Diagram.vue'

/**
 * The fallback diagram: place boxes on a grid with `row` and `col`, then
 * list the edges. Fill a box with anything through a `node-<id>` slot.
 */
withDefaults(defineProps<{
  nodes: readonly DiagramNode[]
  edges?: readonly DiagramEdge[]
  columns?: number
  gapX?: number
  gapY?: number
  label?: string
}>(), { edges: () => [], gapX: 72, gapY: 40 })
</script>

<template>
  <Diagram :nodes="nodes" :edges="edges" :columns="columns" :gap-x="gapX" :gap-y="gapY" :label="label">
    <template v-for="(_, name) in $slots" #[name]="scope">
      <slot :name="name" v-bind="scope ?? {}" />
    </template>
  </Diagram>
</template>
