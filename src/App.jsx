import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home.jsx'
import ProcessModelPage from './pages/process-model/ProcessModelPage.jsx'
import RequirementsPage from './pages/requirements/RequirementsPage.jsx'
import DesignPage from './pages/design/DesignPage.jsx'
import TestingPage from './pages/testing/TestingPage.jsx'
import './index.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/process-model" element={<ProcessModelPage />} />
      <Route path="/requirements" element={<RequirementsPage />} />
      <Route path="/design" element={<DesignPage />} />
      <Route path="/testing" element={<TestingPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
