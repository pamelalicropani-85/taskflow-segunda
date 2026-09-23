import {getApps, initializeApp} from 'firebase/app'
import {
  getAuth,
  initializeAuth,
  getReactNativePersistence,
  type Auth,
} from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { Platform } from 'react-native'

const firebaseConfig = {
  apiKey: "AIzaSyAoYmEsWIqpTef7sayGKpbHAFLdSzO-Ghw",
  authDomain: "taskflow-1e8e8.firebaseapp.com",
  projectId: "taskflow-1e8e8",
  storageBucket: "taskflow-1e8e8.firebasestorage.app",
  messagingSenderId: "300527787238",
  appId: "1:300527787238:web:114bb8a532eff8fea66f27"
};

const app =
 getApps().length ===0
 ? initializeApp(firebaseConfig)
 : getApps()[0]

// En mobile guardamos la sesión en AsyncStorage para que persista al cerrar la app.
// initializeAuth solo puede llamarse una vez (falla en Fast Refresh), por eso el fallback a getAuth.
const createAuth = (): Auth => {
  if (Platform.OS === 'web') return getAuth(app)

  try {
    return initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    })
  } catch {
    return getAuth(app)
  }
}

export const auth = createAuth()
export const db = getFirestore(app)

export default app
