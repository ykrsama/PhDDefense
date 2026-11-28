<script setup>
defineProps({
  src: { type: String, required: true },
  alt: { type: String, default: '' },
  caption: { type: String, default: '' },
  fit: { type: String, default: 'contain' },
  position: { type: String, default: 'center' },
})
const base = import.meta.env.BASE_URL
const resolve = path => base + path.replace(/^\//, '')
</script>

<template>
  <figure class="photo-tile">
    <img :src="resolve(src)" :alt="alt" :style="{ objectFit: fit, objectPosition: position }" />
    <figcaption v-if="caption">{{ caption }}</figcaption>
  </figure>
</template>
