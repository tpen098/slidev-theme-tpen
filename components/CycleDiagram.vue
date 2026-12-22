<script setup lang="ts">
import { computed } from 'vue'
import Diagram from './Diagram.vue'
import type { DiagramEdge, DiagramNode } from './Diagram.vue'

/**
 * Steps that repeat in a loop, placed round an ellipse and joined by curved
 * arrows: an event loop, a game's states. `center` names what drives the loop.
 * `current` marks the step the slide is talking about.
 */
const props = withDefaults(defineProps<{
  steps: readonly { label: string, sub?: string, tone?: string, link?: string }[]
  center?: string
  current?: number
  height?: number
  label?: string
}>(), { height: 300 })

const graph = computed(() => {
  const count = props.steps.length
  const nodes: DiagramNode[] = props.steps.map((step, i) => {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / count
    return {
      id: `s${i}`,
      label: step.label,
      sub: step.sub,
      tone: step.tone ?? (props.current === i ? 'concept' : undefined),
      active: props.current === i,
      x: 50 + 36 * Math.cos(angle),
      y: 50 + 36 * Math.sin(angle),
    }
  })
  if (props.center)
    nodes.push({ id: 'center', label: props.center, shape: 'plain', code: true, x: 50, y: 50 })
  const edges: DiagramEdge[] = props.steps.map((step, i) => ({
    from: `s${i}`,
    to: `s${(i + 1) % count}`,
    label: step.link,
    curve: 'arc',
    fromSide: sideFor(i, count, 'out'),
    toSide: sideFor((i + 1) % count, count, 'in'),
  }))
  return { nodes, edges }
})

/** Leave each box on the side that faces the next one round the loop. */
function sideFor(i: number, count: number, way: 'in' | 'out') {
  const angle = (-90 + (i * 360) / count + 360) % 360
  const turn = way === 'out' ? 90 : -90
  const heading = (angle + turn + 360) % 360
  if (heading >= 315 || heading < 45)
    return 'right' as const
  if (heading < 135)
    return 'bottom' as const
  if (heading < 225)
    return 'left' as const
  return 'top' as const
}
</script>

<template>
  <Diagram :nodes="graph.nodes" :edges="graph.edges" layout="absolute" :height="height" :label="label" />
</template>
