<script setup lang="ts">
/**
 * Shell commands such as pip and git, styled apart from the Python console.
 * Lines with `cmd` get the prompt; lines with `out` are what the shell printed.
 * `at` shows a line from that click on.
 */
withDefaults(defineProps<{
  lines: readonly { cmd?: string, out?: string, at?: number }[]
  title?: string
  prompt?: string
  step?: number
}>(), { prompt: '$', step: Infinity })
</script>

<template>
  <figure class="tp-terminal">
    <header v-if="title" class="tp-terminal-title">{{ title }}</header>
    <pre class="tp-terminal-body"><template v-for="(line, i) in lines" :key="i"><span class="tp-terminal-line" :data-kind="line.cmd !== undefined ? 'cmd' : 'out'" :style="{ visibility: step < (line.at ?? 0) ? 'hidden' : undefined }"><template v-if="line.cmd !== undefined"><span class="tp-terminal-prompt" aria-hidden="true">{{ prompt }} </span><span class="sr-only">Command: </span>{{ line.cmd }}</template><template v-else>{{ line.out }}</template></span></template></pre>
  </figure>
</template>
