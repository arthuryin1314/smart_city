import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/rotate',
      component: () => import('../views/rotate.vue')
    },
    {
      path: '/bridge',
      component: () => import('../views/bridge.vue')
    },
    {
      path: '/console',
      component: () => import('../views/console.vue')
    },
    {
      path: '/fly',
      component: () => import('../views/fly.vue')
    },
    {
      path: '/measure/:type',
      component: () => import('../views/measure.vue')
    },
    {
      path: '/search',
      component: () => import('../views/search.vue')
    },
    {
      path: '/urbanArchitecture',
      component: () => import('../views/urbanArchitecture.vue')
    },
  ],
})

export default router
