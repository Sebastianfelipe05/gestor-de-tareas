import { auth } from '@/config/firebase/config'
import {
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  type Unsubscribe,
  type User,
} from 'firebase/auth'
import type { AuthCredentials } from '@/modules/auth/domain/entities/AuthCredentials'

export class FirebaseAuthRepository {
  private static instance: FirebaseAuthRepository

  static getInstance(): FirebaseAuthRepository {
    if (!this.instance) {
      this.instance = new FirebaseAuthRepository()
    }
    return this.instance
  }

  async login(credentials: AuthCredentials): Promise<User> {
    const persistence = credentials.rememberMe ? browserLocalPersistence : browserSessionPersistence
    await setPersistence(auth, persistence)
    const { user } = await signInWithEmailAndPassword(auth, credentials.email, credentials.password)
    return user
  }

  async register(credentials: AuthCredentials): Promise<User> {
    const { user } = await createUserWithEmailAndPassword(auth, credentials.email, credentials.password)
    return user
  }

  async logout(): Promise<void> {
    await signOut(auth)
  }

  async getCurrentUser(): Promise<User | null> {
    return new Promise((resolve, reject) => {
      const unsubscribe = onAuthStateChanged(
        auth,
        (user) => { unsubscribe(); resolve(user) },
        reject,
      )
    })
  }

  onAuthStateChanged(callback: (user: User | null) => void): Unsubscribe {
    return onAuthStateChanged(auth, callback)
  }
}
