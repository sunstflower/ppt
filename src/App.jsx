import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home.jsx'
import ProcessModelPage from './pages/process-model/ProcessModelPage.jsx'
import RequirementsPage from './pages/requirements/RequirementsPage.jsx'
import DesignPage from './pages/design/DesignPage.jsx'
import TestingPage from './pages/testing/TestingPage.jsx'
import WaterfallPage from './pages/process-model/WaterfallPage.jsx'
import PrototypePage from './pages/process-model/PrototypePage.jsx'
import IncrementalPage from './pages/process-model/IncrementalPage.jsx'
import SpiralPage from './pages/process-model/SpiralPage.jsx'
import FountainPage from './pages/process-model/FountainPage.jsx'
import AgilePage from './pages/process-model/AgilePage.jsx'
import UnifiedProcessPage from './pages/process-model/UnifiedProcessPage.jsx'
import WaterfallVsAgilePage from './pages/process-model/WaterfallVsAgilePage.jsx'
import UseCaseFlowPage from './pages/requirements/UseCaseFlowPage.jsx'
import DfdFlowPage from './pages/requirements/DfdFlowPage.jsx'
import ClassDiagramPage from './pages/design/ClassDiagramPage.jsx'
import SequenceLoginPage from './pages/design/SequenceLoginPage.jsx'
import WhiteBoxPathPage from './pages/testing/WhiteBoxPathPage.jsx'
import BlackBoxCasesPage from './pages/testing/BlackBoxCasesPage.jsx'
import './index.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/process-model" element={<ProcessModelPage />} />
      <Route path="/process-model/waterfall" element={<WaterfallPage />} />
      <Route path="/process-model/prototype" element={<PrototypePage />} />
      <Route path="/process-model/incremental" element={<IncrementalPage />} />
      <Route path="/process-model/spiral" element={<SpiralPage />} />
      <Route path="/process-model/fountain" element={<FountainPage />} />
      <Route path="/process-model/agile" element={<AgilePage />} />
      <Route path="/process-model/unified-process" element={<UnifiedProcessPage />} />
      <Route path="/process-model/waterfall-vs-agile" element={<WaterfallVsAgilePage />} />
      <Route path="/requirements" element={<RequirementsPage />} />
      <Route path="/requirements/use-case-flow" element={<UseCaseFlowPage />} />
      <Route path="/requirements/dfd-flow" element={<DfdFlowPage />} />
      <Route path="/design" element={<DesignPage />} />
      <Route path="/design/class-diagram" element={<ClassDiagramPage />} />
      <Route path="/design/sequence-login" element={<SequenceLoginPage />} />
      <Route path="/testing" element={<TestingPage />} />
      <Route path="/testing/white-box-path" element={<WhiteBoxPathPage />} />
      <Route path="/testing/black-box-cases" element={<BlackBoxCasesPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
