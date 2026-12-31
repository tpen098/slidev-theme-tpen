<script setup lang="ts">
import { useNav, useSlideContext } from '@slidev/client'
import { computed } from 'vue'

const { $clicks, $clicksContext, $nav } = useSlideContext()
// Slidev exports PDFs with screen styles, so the print rule in frame.css never
// applies there. Print mode covers the export and the print page.
const { isPrintMode } = useNav()

const total = computed(() => $clicksContext.total)
const step = computed(() => Math.min($clicks.value, total.value))

function run(event: MouseEvent, action: 'next' | 'prev') {
  // A focused button switches Slidev's keyboard shortcuts off, so hand focus back.
  ;(event.currentTarget as HTMLElement).blur()
  if (action === 'next')
    $nav.value.next()
  else
    $nav.value.prev()
}
</script>

<template>
  <span v-if="total > 0 && !isPrintMode" class="tp-step-control">
    <button type="button" aria-label="Previous step" :disabled="step === 0" @click="run($event, 'prev')">
      <span aria-hidden="true">◀</span>
    </button>
    <span class="tp-step-control-count">Step {{ step }} of {{ total }}</span>
    <button type="button" aria-label="Play next step" :disabled="step >= total" @click="run($event, 'next')">
      <span aria-hidden="true">▶</span>
    </button>
  </span>
</template>
