<script setup lang="ts">
import { useId } from 'vue'

type Region = 'left' | 'both' | 'right'

// Two overlapping sets. Shaded regions show which items an operation keeps.
withDefaults(defineProps<{
  label: string
  leftLabel?: string
  rightLabel?: string
  leftOnly?: readonly string[]
  both?: readonly string[]
  rightOnly?: readonly string[]
  shade?: readonly Region[]
  icon?: boolean
}>(), {
  leftLabel: 'set1',
  rightLabel: 'set2',
  leftOnly: () => [],
  both: () => [],
  rightOnly: () => [],
  shade: () => [],
  icon: false,
})

const id = useId()
const left = { cx: 190, cy: 140, r: 112 }
const right = { cx: 330, cy: 140, r: 112 }
const lines = (items: readonly string[]) => items.map((item, i) => ({ item, y: 140 + (i - (items.length - 1) / 2) * 30 }))
</script>

<template>
  <svg class="set-venn" :data-icon="icon" :viewBox="icon ? '70 20 380 240' : '0 0 520 280'" role="img" :aria-label="label">
    <defs>
      <mask :id="`${id}-not-right`"><rect width="520" height="280" fill="white" /><circle v-bind="right" fill="black" /></mask>
      <mask :id="`${id}-not-left`"><rect width="520" height="280" fill="white" /><circle v-bind="left" fill="black" /></mask>
      <clipPath :id="`${id}-in-left`"><circle v-bind="left" /></clipPath>
    </defs>
    <circle v-bind="left" class="set-venn-region" :data-shaded="shade.includes('left')" :mask="`url(#${id}-not-right)`" />
    <circle v-bind="right" class="set-venn-region" :data-shaded="shade.includes('right')" :mask="`url(#${id}-not-left)`" />
    <circle v-bind="right" class="set-venn-region" :data-shaded="shade.includes('both')" :clip-path="`url(#${id}-in-left)`" />
    <circle v-bind="left" class="set-venn-outline" />
    <circle v-bind="right" class="set-venn-outline" />
    <template v-if="!icon">
      <text class="set-venn-label" x="118" y="22">{{ leftLabel }}</text>
      <text class="set-venn-label" x="402" y="22">{{ rightLabel }}</text>
      <text v-for="line in lines(leftOnly)" :key="`l${line.item}`" class="set-venn-item" x="135" :y="line.y">{{ line.item }}</text>
      <text v-for="line in lines(both)" :key="`b${line.item}`" class="set-venn-item" x="260" :y="line.y">{{ line.item }}</text>
      <text v-for="line in lines(rightOnly)" :key="`r${line.item}`" class="set-venn-item" x="385" :y="line.y">{{ line.item }}</text>
    </template>
  </svg>
</template>
