<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { toast } from 'vue3-toastify'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const loading = ref(false)

async function handleRegister() {
  loading.value = true
  try {
    await authStore.registerUser({ email: email.value, password: password.value })
    router.push({ name: 'tasks' })
  } catch {
    toast.error('Error al crear la cuenta')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div>
    <div class="mb-8">
      <h1 class="text-3xl font-bold tracking-tight">Crear cuenta</h1>
      <p class="text-base-content/50 mt-2 text-sm">Empieza a organizar tus tareas hoy</p>
    </div>

    <form class="flex flex-col gap-5" @submit.prevent="handleRegister">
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
          placeholder="Mínimo 6 caracteres"
          class="input input-bordered w-full"
          minlength="6"
          required
        />
      </div>

      <button type="submit" class="btn btn-primary w-full mt-1" :disabled="loading">
        <span v-if="loading" class="loading loading-spinner loading-sm"></span>
        <span v-else>Crear cuenta</span>
      </button>
    </form>

    <p class="text-center mt-6 text-sm text-base-content/50">
      ¿Ya tienes cuenta?
      <RouterLink :to="{ name: 'login' }" class="link link-primary font-medium">
        Iniciar sesión
      </RouterLink>
    </p>
  </div>
</template>
