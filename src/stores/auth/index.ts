import { defineStore } from 'pinia'
import { ref } from 'vue'
import { FirebaseAuthRepository } from '@/modules/auth/infrastructure/firebase/FirebaseAuthRepository'
import type { AppUser } from '@/modules/auth/domain/entities/User.interface'
import type { AuthCredentials } from '@/modules/auth/domain/entities/AuthCredentials'

export const useAuthStore = defineStore(
  'auth',
  () => {
    const user = ref<AppUser | null>(null)
    const authRepository = FirebaseAuthRepository.getInstance()

    async function loginUser(credentials: AuthCredentials) {
      const firebaseUser = await authRepository.login(credentials)
      user.value = {
        uid: firebaseUser.uid,
        email: firebaseUser.email!,
        displayName: firebaseUser.displayName ?? undefined,
      }
    }

    async function registerUser(credentials: AuthCredentials) {
      const firebaseUser = await authRepository.register(credentials)
      user.value = {
        uid: firebaseUser.uid,
        email: firebaseUser.email!,
      }
    }

    async function logout() {
      await authRepository.logout()
      user.value = null
    }

    function listenForChanges() {
      return authRepository.onAuthStateChanged((firebaseUser) => {
        if (firebaseUser && !user.value) {
          user.value = {
            uid: firebaseUser.uid,
            email: firebaseUser.email!,
            displayName: firebaseUser.displayName ?? undefined,
          }
        } else if (!firebaseUser) {
          user.value = null
        }
      })
    }

    return { user, loginUser, registerUser, logout, listenForChanges }
  },
  {
    persist: {
      key: 'auth',
      storage: localStorage,
    },
  },
)
