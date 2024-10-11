<script setup lang="ts">
onMounted(() => {
  console.log('mount index')
})

onActivated(() => {
  console.log('activated index')
})

onUnmounted(() => {
  console.log('unmount index')
})

onDeactivated(() => {
  console.log('deactivated index')
})
</script>

<template>
  <div>
    init
  </div>
</template>
