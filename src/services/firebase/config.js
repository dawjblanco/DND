const env = import.meta.env ?? {}

const requiredFirebaseEnv = [
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_AUTH_DOMAIN',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_FIREBASE_STORAGE_BUCKET',
  'VITE_FIREBASE_MESSAGING_SENDER_ID',
  'VITE_FIREBASE_APP_ID',
]

export const firebaseConfig = Object.freeze({
  apiKey: env.VITE_FIREBASE_API_KEY ?? '',
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN ?? '',
  projectId: env.VITE_FIREBASE_PROJECT_ID ?? '',
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET ?? '',
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? '',
  appId: env.VITE_FIREBASE_APP_ID ?? '',
})

export const hasFirebaseEnvironmentConfig = requiredFirebaseEnv.every(
  (key) => typeof env[key] === 'string' && env[key].trim().length > 0,
)

export class FirebaseConfigurationError extends Error {
  constructor(message = 'Firebase todavía no está configurado para esta aplicación.') {
    super(message)
    this.name = 'FirebaseConfigurationError'
    this.code = 'configuration_error'
  }
}

/**
 * Deliberately remains inactive until Firebase is approved and its SDK is added.
 * This module must not import Firebase packages while they are not dependencies.
 */
export function getFirebaseApp() {
  throw new FirebaseConfigurationError(
    hasFirebaseEnvironmentConfig
      ? 'La configuración existe, pero Firebase todavía no está habilitado en esta aplicación.'
      : 'Falta configurar las variables VITE_FIREBASE_* para habilitar Firebase.',
  )
}
