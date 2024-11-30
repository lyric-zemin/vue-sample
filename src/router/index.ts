import { createRouter, createWebHashHistory } from 'vue-router/auto'

// https://router.vuejs.org/zh/guide/
const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
})

export default router
