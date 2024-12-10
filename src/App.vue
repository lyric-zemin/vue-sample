<script lang="ts" setup>
const a = ref(1)
const b = computed(() => a.value + 1)

watchEffect(() => {
  // eslint-disable-next-line no-console
  console.log(a.value)
})
</script>

<template>
  <div>{{ b }}</div>
</template>
