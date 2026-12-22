<script setup lang="ts">
import SlideFrame from '../components/SlideFrame.vue'
import ActivityLabel from '../components/ActivityLabel.vue'

/**
 * An activity: the task, optional starter material and output, and a
 * "Check your work" box. `activity` sets both the label and the colour:
 * exercise, challenge, hands-on, quiz or refactor.
 */
withDefaults(defineProps<{
  activity?: string
  file?: string
  outputPosition?: 'below' | 'aside'
}>(), {
  activity: 'exercise',
  outputPosition: 'below',
})
</script>

<template>
  <SlideFrame :activity="activity">
    <div class="tp-heading">
      <slot name="heading" />
      <ActivityLabel :activity="activity" />
    </div>
    <div class="tp-exercise-body" :data-output-position="outputPosition">
      <section v-if="$slots.default"><slot /></section>
      <section v-if="file || $slots.starter || $slots.output" aria-label="Starter material">
        <div v-if="file" class="tp-file">{{ file.split('/').pop() }}</div>
        <slot name="starter" />
        <slot name="output" />
      </section>
    </div>
    <aside v-if="$slots.check" class="tp-check" aria-label="Check your work">
      <div class="tp-check-title"><span aria-hidden="true">✓</span> Check your work</div>
      <slot name="check" />
    </aside>
  </SlideFrame>
</template>
