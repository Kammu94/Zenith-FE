import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import PrivacyPage from './pages/PrivacyPage'
import SuccessPage from './pages/SuccessPage'
import TermsPage from './pages/TermsPage'

function App() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) return

    window.requestAnimationFrame(() => {
      const el = document.querySelector(location.hash)
      if (!el) return
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }, [location.hash, location.pathname])

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
      </Route>
    </Routes>
  )
}

export default App
