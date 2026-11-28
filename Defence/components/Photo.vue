<script setup>
defineProps({ src: { type: String, required: true }, alt: { type: String, default: '' }, caption: { type: String, default: '' } })
const base = import.meta.env.BASE_URL
const resolve = path => base + path.replace(/^\//, '')
</script>

<template>
  <figure class="probe-photo">
    <img :src="resolve(src)" :alt="alt" />
    <figcaption v-if="caption">{{ caption }}</figcaption>
  </figure>
</template>
