import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import VisitsPage from './pages/VisitsPage'
import PatientsPage from './pages/PatientsPage'
import CliniciansPage from './pages/CliniciansPage'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/visits" replace />} />
        <Route path="visits" element={<VisitsPage />} />
        <Route path="patients" element={<PatientsPage />} />
        <Route path="clinicians" element={<CliniciansPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/visits" replace />} />
    </Routes>
  )
}
