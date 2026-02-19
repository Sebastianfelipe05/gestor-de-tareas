import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/auth',
      component: () => import('@/modules/auth/presentation/layouts/AuthLayout.vue'),
      children: [
        { path: 'login', name: 'login', component: () => import('@/modules/auth/presentation/pages/LoginView.vue') },
        { path: 'register', name: 'register', component: () => import('@/modules/auth/presentation/pages/RegisterView.vue') },
      ],
    },
    {
      path: '/',
      meta: { requiresAuth: true },
      component: () => import('@/modules/tasks/presentation/layouts/TasksLayout.vue'),
      children: [
        { path: '', name: 'tasks', component: () => import('@/modules/tasks/presentation/pages/TasksView.vue') },
      ],
    },
  ],
})

router.beforeEach((to) => {
  const authData = localStorage.getItem('auth')
  const user = authData ? (JSON.parse(authData) as { user: unknown })?.user : null
  if (to.meta.requiresAuth && !user) return { name: 'login' }
  if (!to.meta.requiresAuth && user && to.path.startsWith('/auth')) return { name: 'tasks' }
})

export default router
