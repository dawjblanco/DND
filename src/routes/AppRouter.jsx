import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { DemoCharacterProvider } from '../context/DemoCharacterContext.jsx'
import CharacterCreatePage from '../pages/Characters/CharacterCreatePage.jsx'
import CharacterDetailPage from '../pages/Characters/CharacterDetailPage.jsx'
import CharacterRecordPage from '../pages/Characters/CharacterRecordPage.jsx'
import DashboardPage from '../pages/Dashboard/DashboardPage.jsx'
import HomePage from '../pages/Home/HomePage.jsx'

function AppRouter() {
  return (
    <HashRouter>
      <DemoCharacterProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/personajes/crear" element={<CharacterCreatePage key="create" />} />
          <Route path="/personajes/:characterId/editar" element={<CharacterCreatePage key="edit" />} />
          <Route path="/personajes/:characterId" element={<CharacterRecordPage />} />
          <Route path="/ficha/demo" element={<CharacterDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </DemoCharacterProvider>
    </HashRouter>
  )
}

export default AppRouter
