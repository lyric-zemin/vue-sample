<script setup lang="ts">
defineOptions({ name: 'DefaultLayout' })
</script>

<template>
  <main flex="~ col" h-screen overflow-hidden>
    <Suspense>
      <router-view />

      <template #fallback>
        Loading...
      </template>
    </Suspense>

    <div text-center>
      <router-link to="/">
        index
      </router-link>
      <router-link to="/about">
        about
      </router-link>
    </div>
  </main>
</template>
