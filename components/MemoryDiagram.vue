<script setup lang="ts">
import { computed } from 'vue'
import Diagram from './Diagram.vue'
import type { DiagramEdge, DiagramNode } from './Diagram.vue'

/**
 * Names pointing at objects, for aliasing, mutability and nested data.
 * Each name gives the `id` of the object it refers to.
 */
const props = defineProps<{
  names: readonly { name: string, to: string, at?: number }[]
  objects: readonly { id: string, type: string, value?: string, items?: readonly (string | number)[], tone?: string }[]
  label?: string
}>()

const graph = computed(() => {
  const nodes: DiagramNode[] = []
  const edges: DiagramEdge[] = []
  props.names.forEach((entry, i) => {
    nodes.push({ id: `n${i}`, label: entry.name, shape: 'plain', code: true, col: 1, row: i + 1, at: entry.at })
    edges.push({ from: `n${i}`, to: `o-${entry.to}`, at: entry.at })
  })
  const rows = Math.max(1, props.names.length)
  props.objects.forEach((object, i) => {
    nodes.push({
      id: `o-${object.id}`,
      label: object.value,
      sub: object.type,
      items: object.items,
      code: true,
      tone: object.tone,
      col: 2,
      row: props.objects.length === 1 ? 1 : i + 1,
      rowSpan: props.objects.length === 1 ? rows : 1,
    })
  })
  return { nodes, edges }
})
</script>

<template>
  <Diagram :nodes="graph.nodes" :edges="graph.edges" :columns="2" :gap-x="120" :gap-y="24" :label="label" />
</template>
