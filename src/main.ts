import { createApp } from 'vue'
import Particles from '@tsparticles/vue3'
import { loadBigCirclesPreset } from '@tsparticles/preset-big-circles'
import { loadBubblesPreset } from '@tsparticles/preset-bubbles'
import store from './stores'

import '@unocss/reset/tailwind-compat.css'

import router from './router'
import App from './App.vue'

import 'virtual:uno.css'
import './styles/main.scss'

const app = createApp(App)
app.use(store)
app.use(router)
app.use(Particles, {
  init: async (engine) => {
    await loadBigCirclesPreset(engine)
    await loadBubblesPreset(engine)
  },
})
app.mount('#app')
