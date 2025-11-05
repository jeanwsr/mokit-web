import { createApp } from 'vue'
import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router'
import App from './App.vue'
import Home from './pages/Home.vue'
import Advisor from './pages/Advisor.vue'
import naive from 'naive-ui'

const routes = [
  { path: '/', component: Home },
  { path: '/advisor', component: Advisor }
]

const router = createRouter({
  history: createWebHistory('/'),
  routes
})

const app = createApp(App)
app.use(naive)
app.use(router)
app.mount('#app')