<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'
import { activities, isActivity, toneVars } from '../utils/design'

/**
 * The activity label under a headline: the activity type, then optional
 * details such as a time or a mode. Layouts add it from the frontmatter
 * (`activity`, `activityLabel`, `time`, `mode`); props win when given.
 */
const props = defineProps<{
  activity?: string
  label?: string
  time?: string
  mode?: string
}>()

const { $frontmatter } = useSlideContext()

const type = computed(() => props.activity ?? $frontmatter.activity)
const text = computed(() => props.label ?? $frontmatter.activityLabel ?? (isActivity(type.value) ? activities[type.value] : undefined))
const details = computed(() => [props.time ?? $frontmatter.time, props.mode ?? $frontmatter.mode].filter(Boolean))
</script>

<template>
  <div v-if="text" class="tp-activity" :style="props.activity && isActivity(props.activity) ? toneVars(props.activity, 'accent') : undefined">
    <span>{{ text }}</span>
    <span v-for="detail in details" :key="detail">{{ detail }}</span>
  </div>
</template>
