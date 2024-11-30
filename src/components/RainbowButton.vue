<script setup lang="ts">

</script>

<template>
  <button
    relative of-hidden rounded
    bg="transparent"
    p="x-4 y-1.5"
    text="#333"
    ring="1 blue"
    transition-all
    hover="bg-gradient-to-tl from-green-500 to-blue-500 text-white ring-0"
    active="from-green-600 to-blue-600"
  >
    <slot />
  </button>
</template>
