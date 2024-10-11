<script setup lang="ts">
import gsap from 'gsap'

onMounted(() => {
  const timeline = gsap.timeline({ repeat: -1, yoyo: true })

  timeline.fromTo('.p', { strokeDasharray: 365, strokeDashoffset: 365 }, { strokeDashoffset: 0, duration: 4 })

  timeline.to('.p', { fill: '#000', duration: 2 })
})
</script>

<template>
  <vue-particles
    id="particles"
    class="z--1"
    :options="{ preset: 'bubbles' }"
  />

  <div p-10>
    <Lyric />
  </div>
</template>
