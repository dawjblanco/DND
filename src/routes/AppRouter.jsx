import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import CharacterDetailPage from '../pages/Characters/CharacterDetailPage.jsx'
import DashboardPage from '../pages/Dashboard/DashboardPage.jsx'
import HomePage from '../pages/Home/HomePage.jsx'

function AppRouter() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/ficha/demo" element={<CharacterDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  )
}

export default AppRouter
