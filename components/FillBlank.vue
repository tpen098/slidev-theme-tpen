<script setup lang="ts">
import { computed } from 'vue'
import VClick from '@slidev/client/builtin/VClick.ts'

/**
 * Code with gaps to complete. Write each gap as [[answer]] in `code`.
 * Gaps show empty, and the answers appear on click `at`.
 */
const props = withDefaults(defineProps<{
  code: string
  at?: number
  file?: string
}>(), { at: 1 })

const lines = computed(() => props.code.replace(/\n$/, '').split('\n').map(line =>
  line.split(/(\[\[.*?\]\])/).filter(Boolean).map(part => {
    const gap = part.match(/^\[\[(.*)\]\]$/)
    return gap ? { gap: true, text: gap[1] } : { gap: false, text: part }
  }),
))
</script>

<template>
  <figure class="tp-fill-blank">
    <div v-if="file" class="tp-file">{{ file }}</div>
    <pre class="tp-fill-blank-code"><code><span v-for="(line, i) in lines" :key="i" class="line"><template v-for="(part, j) in line" :key="j"><span v-if="part.gap" class="tp-gap" :style="{ minWidth: `${Math.max(part.text.length, 3) + 1}ch` }"><VClick :at="at"><span class="tp-gap-answer">{{ part.text }}</span></VClick></span><template v-else>{{ part.text }}</template></template></span></code></pre>
  </figure>
</template>
