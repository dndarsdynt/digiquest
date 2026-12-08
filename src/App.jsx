import { Routes, Route } from 'react-router-dom'
import PageShell from './components/layout/PageShell'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import WorldSelect from './pages/WorldSelect'
import MissionList from './pages/MissionList'
import CaseSimulation from './pages/CaseSimulation'
import MissionResult from './pages/MissionResult'
import Progress from './pages/Progress'
import Help from './pages/Help'
import Glossary from './pages/Glossary'
import Evaluation from './pages/Evaluation'
import TeacherGuide from './pages/TeacherGuide'
import DesignSystem from './pages/DesignSystem'

export default function App() {
  return (
    <Routes>
      <Route element={<PageShell />}>
        <Route index element={<Home />} />
        <Route path="dunia" element={<WorldSelect />} />
        <Route path="dunia/:worldId" element={<MissionList />} />
        <Route path="misi/:caseId" element={<CaseSimulation />} />
        <Route path="misi/:caseId/hasil" element={<MissionResult />} />
        <Route path="progres" element={<Progress />} />
        <Route path="bantuan" element={<Help />} />
        <Route path="kamus" element={<Glossary />} />
        <Route path="evaluasi" element={<Evaluation />} />
        <Route path="panduan-guru" element={<TeacherGuide />} />
        {import.meta.env.DEV && <Route path="desain" element={<DesignSystem />} />}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
