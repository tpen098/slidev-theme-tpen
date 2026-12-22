<script setup lang="ts">
import { computed } from 'vue'
import Diagram from './Diagram.vue'
import type { DiagramEdge, DiagramNode } from './Diagram.vue'

/**
 * An input, a question and its labelled outcomes: the shape of an if
 * statement. `when` labels the arrow into each outcome.
 */
const props = defineProps<{
  input?: string
  inputSub?: string
  question: string
  outcomes: readonly { when: string, label: string, sub?: string, tone?: string, at?: number }[]
  label?: string
}>()

const graph = computed(() => {
  const rows = props.outcomes.length
  const offset = props.input ? 1 : 0
  const nodes: DiagramNode[] = []
  const edges: DiagramEdge[] = []
  if (props.input) {
    nodes.push({ id: 'input', label: props.input, sub: props.inputSub, shape: 'io', col: 1, row: 1, rowSpan: rows })
    edges.push({ from: 'input', to: 'question' })
  }
  nodes.push({ id: 'question', label: props.question, shape: 'decision', col: 1 + offset, row: 1, rowSpan: rows })
  props.outcomes.forEach((outcome, i) => {
    nodes.push({ id: `o${i}`, label: outcome.label, sub: outcome.sub, tone: outcome.tone, col: 2 + offset, row: i + 1, at: outcome.at })
    edges.push({ from: 'question', to: `o${i}`, label: outcome.when, tone: outcome.tone, at: outcome.at })
  })
  return { nodes, edges, columns: 2 + offset }
})
</script>

<template>
  <Diagram :nodes="graph.nodes" :edges="graph.edges" :columns="graph.columns" :gap-x="96" :gap-y="28" :label="label" />
</template>
