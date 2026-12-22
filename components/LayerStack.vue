<script setup lang="ts">
import Connector from './Connector.vue'

/** Parts of a program stacked by who depends on whom: the top layer uses the one below it. */
withDefaults(defineProps<{
  layers: readonly { label: string, sub?: string, tone?: string }[]
  link?: string
}>(), { link: 'uses' })
</script>

<template>
  <div class="tp-layers">
    <template v-for="(layer, i) in layers" :key="layer.label">
      <div class="tp-layer" :data-tone="layer.tone">
        <strong>{{ layer.label }}</strong>
        <code v-if="layer.sub">{{ layer.sub }}</code>
      </div>
      <div v-if="i < layers.length - 1" class="tp-layer-link">
        <Connector direction="down" :length="28" /><span>{{ link }}</span>
      </div>
    </template>
  </div>
</template>
