import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import DetalheStatus from '../views/DetalheStatus.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/status/:codigo',
      name: 'detalhe',
      component: DetalheStatus
    }
  ]
})

export default router