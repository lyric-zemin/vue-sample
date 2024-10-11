<script setup lang="ts">
defineOptions({ name: 'DefaultLayout' })
</script>

<template>
  <main flex="~ col" h-screen overflow-hidden>
    <router-view v-slot="{ Component }">
      <keep-alive>
        <component :is="Component" />
      </keep-alive>
    </router-view>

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
