import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import AdminPage from './pages/AdminPage'
import LoginPage from './pages/LoginPage'
import AdminRegistration from './components/AdminRegistration'
import ClientPanel from './components/ClientPanel'
import MyReservations from './components/MyReservations'
import ResetPasswordPage from './pages/ResetPasswordPage'
import ReserveByQrPage from './pages/ReserveByQrPage'
import ToastNotification from './components/ToastNotification'
import BadgeUnlockedNotification from './components/BadgeUnlockedNotification'
import { APP_CONFIG } from '@/config/app.config'
import { installAuthInterceptor } from '@/utils/authInterceptor'
import { useSessionWatcher } from '@/hooks'
// import './utils/testNotifications' // Desactivado - solo activar para pruebas

// Instalar interceptor global que detecta tokens expirados (401/403) y
// fuerza logout + redirect al login en cualquier petición autenticada.
installAuthInterceptor()

function App() {
  // Vigilancia proactiva de expiración de sesión (sin depender de peticiones):
  // expulsa al login en el instante exacto en que vence el JWT.
  useSessionWatcher()

  // Migrar localStorage solo cuando la versión guardada es distinta y válida.
  // No recargar en la primera visita: no hay nada que migrar y un reload
  // con versión undefined entra en bucle (la página nunca se queda quieta).
  useEffect(() => {
    const storageVersion = APP_CONFIG.STORAGE_VERSION
    if (!storageVersion) return

    const currentVersion = localStorage.getItem('app-version')
    if (currentVersion === storageVersion) return

    const hadStoredVersion =
      currentVersion != null && currentVersion !== 'undefined' && currentVersion !== 'null'

    localStorage.clear()
    localStorage.setItem('app-version', storageVersion)

    if (hadStoredVersion) {
      window.location.reload()
    }
  }, [])

  return (
    <Router>
      <ToastNotification />
      <BadgeUnlockedNotification />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin/register" element={<AdminRegistration />} />
        <Route path="/cliente" element={<ClientPanel />} />
        <Route path="/mis-reservas" element={<MyReservations />} />
        <Route path="/reservar/:ownerSlug/:fieldSlug" element={<ReserveByQrPage />} />
        <Route path="/reservar/:fieldId" element={<ReserveByQrPage />} />
        <Route path="/forgot-password" element={<ResetPasswordPage />} />
        <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App
