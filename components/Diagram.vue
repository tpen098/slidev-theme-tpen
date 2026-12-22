<script setup lang="ts">
import { computed, h, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import type { FunctionalComponent } from 'vue'
import VClick from '@slidev/client/builtin/VClick.ts'

/**
 * The diagram engine. Boxes sit on a grid (or at x/y positions), and edges
 * are drawn between them from their measured edges, so a diagram never needs
 * hand-placed arrows. Every diagram template is built on it, and a deck can
 * use it directly as the grid diagram for anything the others can't draw.
 *
 * Node content: `label`, `sub`, `items`, or a `node-<id>` slot for anything
 * richer, such as a ClassCard.
 * Edge kinds: flow (filled head), is-a (hollow head at the parent),
 * has (filled diamond at the owner), built-by (dashed, open head), link (no head).
 */
export type Side = 'top' | 'right' | 'bottom' | 'left'

export interface DiagramNode {
  id: string
  label?: string
  sub?: string
  items?: readonly (string | number)[]
  tone?: string
  shape?: 'box' | 'pill' | 'decision' | 'io' | 'plain' | 'frame'
  code?: boolean
  row?: number
  col?: number
  rowSpan?: number
  colSpan?: number
  x?: number
  y?: number
  at?: number
  active?: boolean
}

export interface DiagramEdge {
  from: string
  to: string
  label?: string
  kind?: 'flow' | 'is-a' | 'has' | 'built-by' | 'link'
  tone?: string
  dashed?: boolean
  curve?: boolean | 'arc'
  fromSide?: Side
  toSide?: Side
  at?: number
}

const props = withDefaults(defineProps<{
  nodes: readonly DiagramNode[]
  edges?: readonly DiagramEdge[]
  columns?: number
  gapX?: number
  gapY?: number
  layout?: 'grid' | 'absolute'
  height?: number
  label?: string
}>(), {
  edges: () => [],
  gapX: 72,
  gapY: 40,
  layout: 'grid',
  height: 360,
})

/** Wraps its content in a click step when `at` is set, and adds no element otherwise. */
const Reveal: FunctionalComponent<{ at?: number }> = (p, { slots }) => p.at ? h(VClick, { at: p.at }, slots) : slots.default?.()
Reveal.props = ['at']

const uid = useId()
const root = ref<HTMLElement>()
const size = ref({ w: 0, h: 0 })
const boxes = ref<Record<string, { x: number, y: number, w: number, h: number }>>({})

const columnCount = computed(() => props.columns ?? Math.max(1, ...props.nodes.map(n => (n.col ?? 1) + (n.colSpan ?? 1) - 1)))

const tones = ['line', 'concept', 'good', 'bad', 'wait', 'neutral', 'quiz', 'refactor']
const strokeOf = (tone?: string) => tone && tone !== 'line' ? `var(--tp-${tone}-ink)` : 'var(--tp-line)'
const markerTone = (tone?: string) => (tone && tones.includes(tone) ? tone : 'line')

function nodeStyle(node: DiagramNode) {
  if (props.layout === 'absolute')
    return { left: `${node.x ?? 50}%`, top: `${node.y ?? 50}%` }
  return {
    gridColumn: `${node.col ?? 'auto'} / span ${node.colSpan ?? 1}`,
    gridRow: node.row ? `${node.row} / span ${node.rowSpan ?? 1}` : undefined,
  }
}

function measure() {
  const el = root.value
  if (!el)
    return
  size.value = { w: el.offsetWidth, h: el.offsetHeight }
  const frame = el.getBoundingClientRect()
  // The slide is scaled with a transform; measure on screen, then undo the scale.
  const scale = el.offsetWidth ? frame.width / el.offsetWidth : 1
  if (!scale)
    return
  const next: typeof boxes.value = {}
  el.querySelectorAll<HTMLElement>('[data-node-id]').forEach((node) => {
    const r = node.getBoundingClientRect()
    next[node.dataset.nodeId!] = { x: (r.left - frame.left) / scale, y: (r.top - frame.top) / scale, w: r.width / scale, h: r.height / scale }
  })
  boxes.value = next
}

let observer: ResizeObserver | undefined
onMounted(async () => {
  await nextTick()
  measure()
  observer = new ResizeObserver(() => measure())
  if (root.value) {
    observer.observe(root.value)
    root.value.querySelectorAll('[data-node-id]').forEach(node => observer!.observe(node))
  }
  document.fonts?.ready.then(() => measure())
})
onBeforeUnmount(() => observer?.disconnect())
watch(() => [props.nodes, props.edges], () => nextTick(measure), { deep: true })

const point = (b: { x: number, y: number, w: number, h: number }, side: Side) => ({
  top: { x: b.x + b.w / 2, y: b.y },
  bottom: { x: b.x + b.w / 2, y: b.y + b.h },
  left: { x: b.x, y: b.y + b.h / 2 },
  right: { x: b.x + b.w, y: b.y + b.h / 2 },
})[side]

const horizontal = (side: Side) => side === 'left' || side === 'right'

function sides(a: typeof boxes.value[string], b: typeof boxes.value[string]): [Side, Side] {
  if (b.x >= a.x + a.w - 2)
    return ['right', 'left']
  if (b.x + b.w <= a.x + 2)
    return ['left', 'right']
  return b.y > a.y ? ['bottom', 'top'] : ['top', 'bottom']
}

const paths = computed(() => props.edges.flatMap((edge, i) => {
  const a = boxes.value[edge.from]
  const b = boxes.value[edge.to]
  if (!a || !b)
    return []
  const [autoFrom, autoTo] = sides(a, b)
  const fromSide = edge.fromSide ?? autoFrom
  const toSide = edge.toSide ?? autoTo
  const p1 = point(a, fromSide)
  const p2 = point(b, toSide)
  let d: string
  let label: { x: number, y: number, align: 'center' | 'start' }
  const mx = (p1.x + p2.x) / 2
  const my = (p1.y + p2.y) / 2
  if (edge.curve === 'arc') {
    const cx = size.value.w / 2
    const cy = size.value.h / 2
    const nx = mx - cx
    const ny = my - cy
    const len = Math.hypot(nx, ny) || 1
    const bend = Math.hypot(p2.x - p1.x, p2.y - p1.y) * 0.28
    const qx = mx + (nx / len) * bend
    const qy = my + (ny / len) * bend
    d = `M ${p1.x} ${p1.y} Q ${qx} ${qy} ${p2.x} ${p2.y}`
    label = { x: (p1.x + 2 * qx + p2.x) / 4 + (nx / len) * 14, y: (p1.y + 2 * qy + p2.y) / 4 + (ny / len) * 14, align: 'center' }
  }
  else if (horizontal(fromSide) && horizontal(toSide)) {
    if (Math.abs(p1.y - p2.y) < 2) {
      d = `M ${p1.x} ${p1.y} H ${p2.x}`
      label = { x: mx, y: p1.y - 13, align: 'center' }
    }
    else if (edge.curve) {
      d = `M ${p1.x} ${p1.y} C ${mx} ${p1.y} ${mx} ${p2.y} ${p2.x} ${p2.y}`
      label = { x: mx, y: my - 13, align: 'center' }
    }
    else {
      d = `M ${p1.x} ${p1.y} H ${mx} V ${p2.y} H ${p2.x}`
      label = { x: (mx + p2.x) / 2, y: p2.y - 13, align: 'center' }
    }
  }
  else if (!horizontal(fromSide) && !horizontal(toSide)) {
    if (Math.abs(p1.x - p2.x) < 2) {
      d = `M ${p1.x} ${p1.y} V ${p2.y}`
      label = { x: p1.x + 10, y: my, align: 'start' }
    }
    else if (edge.curve) {
      d = `M ${p1.x} ${p1.y} C ${p1.x} ${my} ${p2.x} ${my} ${p2.x} ${p2.y}`
      label = { x: mx, y: my, align: 'center' }
    }
    else {
      d = `M ${p1.x} ${p1.y} V ${my} H ${p2.x} V ${p2.y}`
      label = { x: p2.x + 10, y: (my + p2.y) / 2, align: 'start' }
    }
  }
  else if (!horizontal(fromSide)) {
    d = `M ${p1.x} ${p1.y} V ${p2.y} H ${p2.x}`
    label = { x: p1.x + 10, y: (p1.y + p2.y) / 2, align: 'start' }
  }
  else {
    d = `M ${p1.x} ${p1.y} H ${p2.x} V ${p2.y}`
    label = { x: (p1.x + p2.x) / 2, y: p1.y - 13, align: 'center' }
  }
  const kind = edge.kind ?? 'flow'
  const tone = markerTone(edge.tone)
  return [{
    key: `${edge.from}-${edge.to}-${i}`,
    d,
    label,
    text: edge.label,
    at: edge.at,
    kind,
    stroke: strokeOf(edge.tone),
    dashed: edge.dashed || kind === 'built-by',
    start: kind === 'has' ? `url(#${uid}-has-${tone})` : undefined,
    end: kind === 'flow' ? `url(#${uid}-flow-${tone})` : kind === 'is-a' ? `url(#${uid}-is-a-${tone})` : kind === 'built-by' ? `url(#${uid}-open-${tone})` : undefined,
  }]
}))
</script>

<template>
  <figure
    ref="root"
    class="tp-diagram-canvas"
    :data-layout="layout"
    :aria-label="label"
    :style="layout === 'absolute'
      ? { height: `${height}px` }
      : { gridTemplateColumns: `repeat(${columnCount}, auto)`, columnGap: `${gapX}px`, rowGap: `${gapY}px` }"
  >
    <svg class="tp-diagram-edges" :width="size.w" :height="size.h" :viewBox="`0 0 ${size.w || 1} ${size.h || 1}`" aria-hidden="true">
      <defs>
        <template v-for="tone in tones" :key="tone">
          <marker :id="`${uid}-flow-${tone}`" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" :fill="strokeOf(tone)" />
          </marker>
          <marker :id="`${uid}-open-${tone}`" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9" fill="none" :stroke="strokeOf(tone)" stroke-width="1.4" />
          </marker>
          <marker :id="`${uid}-is-a-${tone}`" viewBox="0 0 14 14" refX="13" refY="7" markerWidth="14" markerHeight="14" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
            <path d="M 1 1 L 13 7 L 1 13 z" fill="var(--tp-canvas)" :stroke="strokeOf(tone)" stroke-width="1.4" />
          </marker>
          <marker :id="`${uid}-has-${tone}`" viewBox="0 0 16 10" refX="1" refY="5" markerWidth="16" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
            <path d="M 1 5 L 8 1 L 15 5 L 8 9 z" :fill="strokeOf(tone)" />
          </marker>
        </template>
      </defs>
      <Reveal v-for="path in paths" :key="path.key" :at="path.at">
        <path class="tp-diagram-edge" :d="path.d" :stroke="path.stroke" :stroke-dasharray="path.dashed ? '6 5' : undefined" :marker-start="path.start" :marker-end="path.end" />
      </Reveal>
    </svg>
    <Reveal v-for="node in nodes" :key="node.id" :at="node.at">
        <div
          class="tp-diagram-node"
          :data-node-id="node.id"
          :data-shape="node.shape ?? 'box'"
          :data-tone="node.tone"
          :data-active="node.active"
          :data-rich="!!$slots[`node-${node.id}`]"
          :style="nodeStyle(node)"
        >
          <slot :name="`node-${node.id}`">
            <span v-if="node.label" class="tp-diagram-label" :data-code="node.code">{{ node.label }}</span>
            <span v-if="node.sub" class="tp-diagram-sub">{{ node.sub }}</span>
            <span v-if="node.items" class="tp-diagram-items">
              <span v-for="(item, i) in node.items" :key="i">{{ item }}</span>
            </span>
          </slot>
        </div>
    </Reveal>
    <template v-for="path in paths" :key="`label-${path.key}`">
      <Reveal v-if="path.text" :at="path.at">
        <span class="tp-diagram-edge-label" :data-align="path.label.align" :style="{ left: `${path.label.x}px`, top: `${path.label.y}px` }">{{ path.text }}</span>
      </Reveal>
    </template>
  </figure>
</template>
