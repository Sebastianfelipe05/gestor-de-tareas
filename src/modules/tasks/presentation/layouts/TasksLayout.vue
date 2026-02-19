<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const initials = authStore.user?.email?.slice(0, 2).toUpperCase() ?? 'U'

async function handleLogout() {
  await authStore.logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="min-h-screen bg-base-200">
    <!-- Navbar -->
    <nav class="bg-base-100 border-b border-base-200 px-6 py-3">
      <div class="max-w-5xl mx-auto flex items-center justify-between">
        <!-- Logo -->
        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-content font-bold text-sm">✓</div>
          <span class="font-bold text-base">Gestor de Tareas</span>
        </div>

        <!-- User -->
        <div class="flex items-center gap-3">
          <span class="text-sm text-base-content/50 hidden sm:block">{{ authStore.user?.email }}</span>
          <div class="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
            {{ initials }}
          </div>
          <button class="btn btn-ghost btn-sm text-base-content/60 hover:text-base-content" @click="handleLogout">
            Salir
          </button>
        </div>
      </div>
    </nav>

    <main class="max-w-5xl mx-auto px-6 py-8">
      <RouterView />
    </main>
  </div>
</template>
