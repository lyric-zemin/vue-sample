<script setup lang="ts">
defineOptions({ name: 'DefaultLayout' })
</script>

<template>
  <main flex="~ col" mt-10vh h-screen overflow-hidden text-center>
    <router-view v-slot="{ Component }">
      <transition name="main" mode="out-in" appear>
        <component :is="Component" />
      </transition>
    </router-view>

    <footer text-blue>
      <RouterLink to="/" active-class="text-green">
        Home
      </RouterLink>
      <RouterLink to="/about" active-class="text-green">
        About
      </RouterLink>
    </footer>
  </main>
</template>

<style scoped>
.main-enter-active {
  --at-apply: duration-200 transform-gpu;
}

.main-leave-active {
  --at-apply: duration-150 transform-gpu;
}

.main-enter-from {
  --at-apply: opacity-0 -translate-x-5;
}

.main-leave-to {
  --at-apply: opacity-0 translate-x-5;
}
</style>
