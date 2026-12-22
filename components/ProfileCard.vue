<script setup lang="ts">
/** Who is teaching: a photo, name, roles and a few lines. Without `photo` a labelled slot shows. */
defineProps<{
  name: string
  role?: string
  photo?: string
}>()
</script>

<template>
  <figure class="tp-profile">
    <img v-if="photo" class="tp-profile-photo" :src="photo" :alt="name">
    <div v-else class="tp-profile-photo tp-profile-empty" aria-hidden="true">Photo</div>
    <figcaption>
      <strong>{{ name }}</strong>
      <span v-if="role" class="tp-profile-role">{{ role }}</span>
      <div class="tp-profile-text"><slot /></div>
    </figcaption>
  </figure>
</template>
