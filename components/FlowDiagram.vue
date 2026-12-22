<script setup lang="ts">
import { computed } from 'vue'
import Diagram from './Diagram.vue'
import type { DiagramEdge, DiagramNode } from './Diagram.vue'

/**
 * Steps in a row or a column. `link` labels the arrow that leaves a step.
 * `inputs` feed the step at index `into` (the first by default), for
 * several values that come together in one step.
 */
type Step = { label: string, sub?: string, tone?: string, shape?: DiagramNode['shape'], link?: string, code?: boolean, at?: number }

const props = withDefaults(defineProps<{
  steps: readonly Step[]
  inputs?: readonly Step[]
  into?: number
  direction?: 'row' | 'column'
  label?: string
}>(), { inputs: () => [], into: 0, direction: 'row' })

const graph = computed(() => {
  const row = props.direction === 'row'
  const lanes = Math.max(1, props.inputs.length)
  const offset = props.inputs.length ? 1 : 0
  const nodes: DiagramNode[] = []
  const edges: DiagramEdge[] = []
  props.inputs.forEach((input, i) => {
    nodes.push({ id: `in${i}`, ...input, ...(row ? { col: 1, row: i + 1 } : { row: 1, col: i + 1 }) })
    edges.push({ from: `in${i}`, to: `s${props.into}`, label: input.link, at: input.at })
  })
  props.steps.forEach((step, i) => {
    const place = row
      ? { col: i + 1 + offset, row: 1, rowSpan: lanes }
      : { row: i + 1 + offset, col: 1, colSpan: lanes }
    nodes.push({ id: `s${i}`, ...step, ...place })
    if (i > 0)
      edges.push({ from: `s${i - 1}`, to: `s${i}`, label: props.steps[i - 1].link, at: step.at })
  })
  return { nodes, edges, columns: row ? props.steps.length + offset : lanes }
})
</script>

<template>
  <Diagram :nodes="graph.nodes" :edges="graph.edges" :columns="graph.columns" :gap-x="direction === 'row' ? 80 : 32" :gap-y="direction === 'row' ? 20 : 44" :label="label" />
</template>
