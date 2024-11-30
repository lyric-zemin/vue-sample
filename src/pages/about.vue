<script setup lang="ts">
await new Promise((resolve) => {
  setTimeout(() => resolve(1), 3000)
})
</script>

<template>
  <div flex-center gap-2 text-center>
    <span i-carbon-sun cursor-pointer class="hover:i-carbon-cloud" />
    <span i-carbon-3d-cursor />
    <span i-custom-c />
    about
  </div>
</template>
