<script setup lang="ts">

</script>

<template>
  <button
    relative of-hidden rounded
    p="x-4 y-1.5"
    text="#333"
    ring="1 blue"
    transition="color"
    bg="transparent"
    class="before:(absolute inset--2 z--1 rounded-full bg-blue transition-transform content-[''] -translate-x-full)"
    hover="text-white before:(translate-x-0)"
    active="bg-blue-5"
  >
    <slot />
  </button>
</template>
