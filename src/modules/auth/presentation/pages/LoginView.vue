<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { toast } from 'vue3-toastify'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const rememberMe = ref(false)
const loading = ref(false)

async function handleLogin() {
  loading.value = true
  try {
    await authStore.loginUser({ email: email.value, password: password.value, rememberMe: rememberMe.value })
    router.push({ name: 'tasks' })
  } catch {
    toast.error('Credenciales incorrectas')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div>
    <div class="mb-8">
      <h1 class="text-3xl font-bold tracking-tight">Bienvenido de nuevo</h1>
      <p class="text-base-content/50 mt-2 text-sm">Ingresa tus datos para continuar</p>
    </div>

    <form class="flex flex-col gap-5" @submit.prevent="handleLogin">
      <div class="flex flex-col gap-1.5">
        <label class="text-sm font-medium">Email</label>
        <input
          v-model="email"
          type="email"
          placeholder="tu@email.com"
          class="input input-bordered w-full"
          required
        />
      </div>

      <div class="flex flex-col gap-1.5">
        <label class="text-sm font-medium">Contraseña</label>
        <input
          v-model="password"
          type="password"
          placeholder="••••••••"
          class="input input-bordered w-full"
          required
        />
      </div>

      <div class="flex items-center justify-between">
        <label class="flex items-center gap-2 cursor-pointer">
          <input v-model="rememberMe" type="checkbox" class="checkbox checkbox-sm checkbox-primary" />
          <span class="text-sm">Recordarme</span>
        </label>
      </div>

      <button type="submit" class="btn btn-primary w-full mt-1" :disabled="loading">
        <span v-if="loading" class="loading loading-spinner loading-sm"></span>
        <span v-else>Iniciar sesión</span>
      </button>
    </form>

    <p class="text-center mt-6 text-sm text-base-content/50">
      ¿No tienes cuenta?
      <RouterLink :to="{ name: 'register' }" class="link link-primary font-medium">
        Crear cuenta
      </RouterLink>
    </p>
  </div>
</template>
