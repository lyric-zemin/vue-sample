import { createApp } from 'vue'

import router from './router'
import App from './App.vue'

// import 'virtual:uno.css'
// import './styles/main.scss'

const app = createApp(App)
app.use(router)
app.mount('#app')
