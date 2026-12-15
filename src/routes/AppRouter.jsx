import { HashRouter, Route, Routes } from 'react-router-dom'

function AppRouter() {
  return (
    <HashRouter>
      <Routes>
        <Route path="*" element={<main aria-label="DND" />} />
      </Routes>
    </HashRouter>
  )
}

export default AppRouter
