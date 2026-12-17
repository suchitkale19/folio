import { Route, Routes } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import AuthLayout from './layouts/AuthLayout'
import LandingPage from './pages/LandingPage'
import { LoginPage, RegisterPage } from './pages/AuthPages'
import DashboardPage from './pages/DashboardPage'
import DocumentsPage from './pages/DocumentsPage'
import UploadPage from './pages/UploadPage'
import DocumentWorkspacePage from './pages/DocumentWorkspacePage'
import AskPage from './pages/AskPage'
import ActivityPage from './pages/ActivityPage'
import SettingsPage from './pages/SettingsPage'
import NotFoundPage from './pages/NotFoundPage'
export default function App() {
  return <Routes>
    <Route path="/" element={<LandingPage />} />
    <Route element={<AuthLayout />}><Route path="/login" element={<LoginPage />} /><Route path="/register" element={<RegisterPage />} /></Route>
    <Route element={<AppLayout />}>
      <Route path="/dashboard" element={<DashboardPage />} /><Route path="/documents" element={<DocumentsPage />} /><Route path="/upload" element={<UploadPage />} />
      <Route path="/documents/:id" element={<DocumentWorkspacePage />} /><Route path="/ask" element={<AskPage />} /><Route path="/activity" element={<ActivityPage />} /><Route path="/settings" element={<SettingsPage />} /></Route>
    <Route path="*" element={<NotFoundPage />} /></Routes>
}
