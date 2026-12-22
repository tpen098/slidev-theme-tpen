<script setup lang="ts">
import { computed } from 'vue'

/**
 * Folders and files from an indented outline, two spaces per level:
 *
 *   06_web/
 *     templates/
 *       + list.html  # new
 *     ~ app.py  # routes live here
 *
 * A trailing `/` marks a folder, `+ ` a new file, `~ ` a dimmed one, and `# ` a note.
 */
const props = defineProps<{ tree: string }>()

const rows = computed(() => props.tree.replace(/^\n+|\s+$/g, '').split('\n').filter(line => line.trim()).map((line) => {
  const depth = Math.floor((line.match(/^ */)?.[0].length ?? 0) / 2)
  let text = line.trim()
  let note: string | undefined
  const hash = text.indexOf('  # ')
  if (hash >= 0) {
    note = text.slice(hash + 4).trim()
    text = text.slice(0, hash).trim()
  }
  const isNew = text.startsWith('+ ')
  const dim = text.startsWith('~ ')
  if (isNew || dim)
    text = text.slice(2)
  return { depth, name: text.replace(/\/$/, ''), folder: text.endsWith('/'), isNew, dim, note }
}))
</script>

<template>
  <ul class="tp-file-tree">
    <li v-for="(row, i) in rows" :key="i" :data-folder="row.folder" :data-new="row.isNew" :data-dim="row.dim" :style="{ paddingLeft: `${row.depth * 24}px` }">
      <span class="tp-file-tree-icon" aria-hidden="true" />
      <span>{{ row.name }}</span>
      <span v-if="row.note" class="tp-file-tree-note">{{ row.note }}</span>
    </li>
  </ul>
</template>
