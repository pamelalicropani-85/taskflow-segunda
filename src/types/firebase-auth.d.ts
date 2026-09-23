// Los tipos por defecto de firebase/auth no incluyen la API de React Native,
// aunque Metro sí resuelve el build de React Native en tiempo de ejecución.
import type { Persistence } from 'firebase/auth'

declare module 'firebase/auth' {
  export function getReactNativePersistence(storage: {
    setItem(key: string, value: string): Promise<void>
    getItem(key: string): Promise<string | null>
    removeItem(key: string): Promise<void>
  }): Persistence
}
