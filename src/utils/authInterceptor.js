/**
 * Interceptor global de autenticación (red de seguridad reactiva).
 *
 * Monkey-patchea window.fetch una sola vez para detectar respuestas del backend
 * que indiquen sesión inválida/expirada y delega la expulsión en la autoridad
 * única `expelToLogin`. La detección se basa en el `code` estable que devuelve
 * authMiddleware (no en el texto del mensaje).
 *
 * La detección proactiva por tiempo (sin necesidad de una petición) la hace
 * useSessionWatcher; este interceptor cubre el caso en que el backend rechaza
 * una petición en vuelo.
 */

import { API_CONFIG } from '@/config/api.config'
import { AUTH_ERROR_CODES, SESSION_INVALIDATION_CODES } from '@/config/authErrorCodes'
import useAuthStore from '@/store/authStore'
import { expelToLogin } from './sessionExpulsion'

const INSTALLED_FLAG = '__pichanguitasAuthInterceptorInstalled__'

const isApiRequest = (input) => {
  try {
    const url = typeof input === 'string' ? input : input?.url
    if (!url) return false
    // Solo nos interesan respuestas del backend de la app
    return url.startsWith(API_CONFIG.BASE_URL)
  } catch {
    return false
  }
}

/**
 * Devuelve el `code` de authMiddleware si la respuesta es un 401/403 con body
 * parseable, o null. Se clona la respuesta para no consumir el body original
 * que leerá el servicio que hizo la petición.
 */
const getAuthErrorCode = async (response) => {
  if (response.status !== 401 && response.status !== 403) return null

  try {
    const clone = response.clone()
    const data = await clone.json()
    return data?.code || null
  } catch {
    // Sin body parseable no podemos afirmar que sea una falla de sesión;
    // evitamos cerrar sesión ante 403 de permisos u otros errores.
    return null
  }
}

export const installAuthInterceptor = () => {
  if (typeof window === 'undefined') return
  if (window[INSTALLED_FLAG]) return

  const originalFetch = window.fetch.bind(window)

  window.fetch = async (input, init = {}) => {
    const apiCall = isApiRequest(input)
    const isUpload = typeof FormData !== 'undefined' && init?.body instanceof FormData
    let timeoutId
    let timedOut = false
    let nextInit = init

    // Si el backend no responde, la petición no puede quedar colgada: los
    // estados "Cargando..." nunca se apagan. Las subidas de archivos conservan
    // su propia duración.
    if (apiCall && !isUpload && !init?.signal) {
      const controller = new AbortController()
      timeoutId = setTimeout(() => {
        timedOut = true
        controller.abort()
      }, API_CONFIG.TIMEOUT)
      nextInit = { ...init, signal: controller.signal }
    }

    try {
      const response = await originalFetch(input, nextInit)

      if (apiCall) {
        const code = await getAuthErrorCode(response)
        if (SESSION_INVALIDATION_CODES.has(code)) {
          expelToLogin()
        } else if (code === AUTH_ERROR_CODES.PASSWORD_CHANGE_REQUIRED) {
          // La sesión sigue siendo válida: App muestra la pantalla de cambio obligatorio
          useAuthStore.getState().requirePasswordChange()
        }
      }

      return response
    } catch (error) {
      // Mensaje legible en vez de "signal is aborted without reason"
      if (timedOut) {
        throw new Error('El servidor tardó demasiado en responder. Intenta nuevamente.')
      }
      throw error
    } finally {
      if (timeoutId) clearTimeout(timeoutId)
    }
  }

  window[INSTALLED_FLAG] = true
}
