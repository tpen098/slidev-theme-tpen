<script setup lang="ts">
/** A term, what kind of word it is, a plain definition, one example and what not to confuse it with. */
defineProps<{
  term: string
  kind?: string
  example?: string
  contrast?: string
}>()
</script>

<template>
  <dl class="tp-definition">
    <div class="tp-definition-term">
      <dt>{{ term }}</dt>
      <span v-if="kind" class="tp-definition-kind">{{ kind }}</span>
    </div>
    <dd class="tp-definition-text"><slot /></dd>
    <div v-if="example" class="tp-definition-row">
      <dt>Example</dt>
      <dd><code>{{ example }}</code></dd>
    </div>
    <div v-if="contrast" class="tp-definition-row">
      <dt>Not to confuse with</dt>
      <dd>{{ contrast }}</dd>
    </div>
  </dl>
</template>
