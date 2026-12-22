<script setup lang="ts">
import { computed, useSlots } from 'vue'
import type { VNode } from 'vue'
import { Comment, Fragment, Text } from 'vue'
import Diagram from './Diagram.vue'
import type { DiagramEdge, DiagramNode } from './Diagram.vue'

/**
 * Class cards joined by one kind of relation. Put the parent, owner or class
 * in the `from` slot and the cards it relates to in the default slot.
 *
 * is-a: subclasses point to their parent with a hollow head.
 * has-one, has-many: the owner holds the others; a diamond sits at the owner.
 * built-by: objects point back to the class that built them, dashed.
 */
const props = withDefaults(defineProps<{
  kind?: 'is-a' | 'has-one' | 'has-many' | 'built-by'
  direction?: 'down' | 'right'
  label?: string
}>(), { kind: 'is-a', direction: 'down' })

const slots = useSlots()

/** Flatten the default slot into one vnode per card, skipping blank text and comments. */
function cards(nodes: VNode[] = []): VNode[] {
  return nodes.flatMap((node) => {
    if (node.type === Fragment)
      return cards(node.children as VNode[])
    if (node.type === Comment || (node.type === Text && !String(node.children).trim()))
      return []
    return [node]
  })
}

const children = computed(() => cards(slots.default?.()))

const texts = { 'is-a': 'is a', 'has-one': 'has a', 'has-many': 'has many', 'built-by': 'built by' }

const graph = computed(() => {
  const down = props.direction === 'down'
  const count = Math.max(1, children.value.length)
  const nodes: DiagramNode[] = [{ id: 'from', ...(down ? { row: 1, col: 1, colSpan: count } : { col: 1, row: 1, rowSpan: count }) }]
  const edges: DiagramEdge[] = []
  const text = props.label ?? texts[props.kind]
  children.value.forEach((_, i) => {
    nodes.push({ id: `c${i}`, ...(down ? { row: 2, col: i + 1 } : { col: 2, row: i + 1 }) })
    const sides = down ? { fromSide: 'top', toSide: 'bottom' } as const : { fromSide: 'left', toSide: 'right' } as const
    const flipped = down ? { fromSide: 'bottom', toSide: 'top' } as const : { fromSide: 'right', toSide: 'left' } as const
    const first = i === 0
    if (props.kind === 'is-a')
      edges.push({ from: `c${i}`, to: 'from', kind: 'is-a', label: first ? text : undefined, ...sides })
    else if (props.kind === 'built-by')
      edges.push({ from: `c${i}`, to: 'from', kind: 'built-by', label: first ? text : undefined, ...sides })
    else
      edges.push({ from: 'from', to: `c${i}`, kind: 'has', label: first ? (props.kind === 'has-many' ? `${text} *` : text) : undefined, ...flipped })
  })
  return { nodes, edges, columns: down ? count : 2 }
})
</script>

<template>
  <Diagram :nodes="graph.nodes" :edges="graph.edges" :columns="graph.columns" :gap-x="direction === 'down' ? 28 : 96" :gap-y="direction === 'down' ? 56 : 20">
    <template #node-from><slot name="from" /></template>
    <template v-for="(child, i) in children" :key="i" #[`node-c${i}`]>
      <component :is="child" />
    </template>
  </Diagram>
</template>
