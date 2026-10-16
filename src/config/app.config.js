// Siempre string. Si falta el .env, Vite deja la variable en undefined y
// localStorage.setItem convierte eso en el texto "undefined", que nunca
// coincide con undefined y dispara un reload infinito.
const storageVersion = import.meta.env.VITE_STORAGE_VERSION || '2.2'
const appVersion = import.meta.env.VITE_APP_VERSION || '2.2'

export const APP_CONFIG = {
  APP_VERSION: String(appVersion),
  STORAGE_VERSION: String(storageVersion),
  SESSION_TIMEOUT: Number(import.meta.env.VITE_SESSION_TIMEOUT),
  MAX_LOGIN_ATTEMPTS: Number(import.meta.env.VITE_MAX_LOGIN_ATTEMPTS),
  CONTACT_PHONE: import.meta.env.VITE_CONTACT_PHONE,
  CONTACT_EMAIL: import.meta.env.VITE_CONTACT_EMAIL,
}
