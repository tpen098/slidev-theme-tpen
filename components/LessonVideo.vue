<script setup lang="ts">
import { ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ video: string, title: string, start?: number }>(), { start: 0 })
const playing = ref(false)
const { $renderContext } = useSlideContext()
const watch = `https://www.youtube.com/watch?v=${props.video}&t=${props.start}s`
</script>

<template>
  <div class="lesson-video">
    <iframe v-if="playing && ['slide', 'presenter'].includes($renderContext)"
      :src="`https://www.youtube-nocookie.com/embed/${video}?autoplay=1&start=${start}`"
      :title="title" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen />
    <a v-else :href="watch" target="_blank" rel="noopener" :aria-label="`Play ${title}`"
      @click="event => { if (['slide', 'presenter'].includes($renderContext)) { event.preventDefault(); playing = true } }">
      <slot /><span class="play-symbol" aria-hidden="true">▶</span>
    </a>
    <a v-if="playing" class="video-external" :href="watch" target="_blank" rel="noopener" aria-label="Open video on YouTube" title="Open on YouTube">↗</a>
  </div>
</template>
