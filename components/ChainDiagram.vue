<script setup lang="ts">
import { computed } from 'vue'
import Diagram from './Diagram.vue'
import type { DiagramEdge, DiagramNode } from './Diagram.vue'

/**
 * An if, elif, else ladder. Each test that holds leads right to its result;
 * each that fails leads down to the next test, and the last one to the fallback.
 */
const props = withDefaults(defineProps<{
  tests: readonly { test: string, label: string, tone?: string }[]
  fallback?: { label: string, tone?: string }
  yes?: string
  no?: string
  label?: string
}>(), { yes: 'True', no: 'False' })

const graph = computed(() => {
  const nodes: DiagramNode[] = []
  const edges: DiagramEdge[] = []
  props.tests.forEach((entry, i) => {
    nodes.push({ id: `t${i}`, label: entry.test, shape: 'decision', col: 1, row: i + 1, code: true })
    nodes.push({ id: `r${i}`, label: entry.label, tone: entry.tone ?? 'good', col: 2, row: i + 1 })
    edges.push({ from: `t${i}`, to: `r${i}`, label: props.yes, tone: entry.tone ?? 'good' })
    if (i > 0)
      edges.push({ from: `t${i - 1}`, to: `t${i}`, label: props.no, tone: 'line', fromSide: 'bottom', toSide: 'top' })
  })
  if (props.fallback) {
    const last = props.tests.length - 1
    nodes.push({ id: 'else', label: props.fallback.label, tone: props.fallback.tone ?? 'neutral', col: 2, row: props.tests.length + 1 })
    edges.push({ from: `t${last}`, to: 'else', label: 'else', fromSide: 'bottom', toSide: 'left' })
  }
  return { nodes, edges }
})
</script>

<template>
  <Diagram :nodes="graph.nodes" :edges="graph.edges" :columns="2" :gap-x="110" :gap-y="30" :label="label" />
</template>
