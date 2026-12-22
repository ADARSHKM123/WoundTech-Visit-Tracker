import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import type { CreateVisit } from './features/visits/visits.types'
import { makeSampleVisit, sampleVisits } from './mocks/fixtures'
import VisitsPage from './pages/VisitsPage'
import PatientsPage from './pages/PatientsPage'
import CliniciansPage from './pages/CliniciansPage'

export default function App() {
  // Keep temporary history when switching pages until the API owns the data.
  const [visits, setVisits] = useState(sampleVisits)

  function saveVisit(input: CreateVisit) {
    setVisits((current) => {
      const nextId = Math.max(0, ...current.map((visit) => visit.id)) + 1
      return [makeSampleVisit(nextId, input), ...current]
    })
  }

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/visits" replace />} />
        <Route path="visits" element={<VisitsPage visits={visits} onSave={saveVisit} />} />
        <Route path="patients" element={<PatientsPage />} />
        <Route path="clinicians" element={<CliniciansPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/visits" replace />} />
    </Routes>
  )
}
