<script setup lang="ts">
/**
 * The lab in one slide: what to build, the requirements and the
 * checkpoints. The time goes in the slide's activity label.
 */
defineProps<{
  requirements: readonly string[]
  checkpoints: readonly string[]
}>()
</script>

<template>
  <div class="tp-lab-brief">
    <section>
      <div class="tp-lab-brief-label">Requirements</div>
      <ul>
        <li v-for="item in requirements" :key="item">{{ item }}</li>
      </ul>
      <div v-if="$slots.default" class="tp-lab-brief-note"><slot /></div>
    </section>
    <section>
      <div class="tp-lab-brief-label">Checkpoints</div>
      <ol class="tp-lab-brief-checkpoints">
        <li v-for="(item, i) in checkpoints" :key="item"><span>{{ i + 1 }}</span>{{ item }}</li>
      </ol>
    </section>
  </div>
</template>
