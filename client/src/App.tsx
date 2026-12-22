import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import type { CreateClinician } from './features/clinicians/clinicians.types'
import type { CreatePatient } from './features/patients/patients.types'
import type { CreateVisit } from './features/visits/visits.types'
import { makeSampleVisit, sampleClinicians, samplePatients, sampleVisits } from './mocks/fixtures'
import VisitsPage from './pages/VisitsPage'
import PatientsPage from './pages/PatientsPage'
import CliniciansPage from './pages/CliniciansPage'

export default function App() {
  // All three pages use the same in-memory visit history until the API owns the data.
  const [patients, setPatients] = useState(samplePatients)
  const [clinicians, setClinicians] = useState(sampleClinicians)
  const [visits, setVisits] = useState(sampleVisits)

  function savePatient(input: CreatePatient) {
    setPatients((current) => {
      const nextId = Math.max(0, ...current.map((patient) => patient.id)) + 1
      return [...current, { ...input, id: nextId }]
    })
  }

  function saveClinician(input: CreateClinician) {
    setClinicians((current) => {
      const nextId = Math.max(0, ...current.map((clinician) => clinician.id)) + 1
      return [...current, { ...input, id: nextId }]
    })
  }

  function saveVisit(input: CreateVisit) {
    setVisits((current) => {
      const nextId = Math.max(0, ...current.map((visit) => visit.id)) + 1
      return [makeSampleVisit(nextId, input, patients, clinicians), ...current]
    })
  }

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/visits" replace />} />
        <Route
          path="visits"
          element={
            <VisitsPage
              visits={visits}
              patients={patients}
              clinicians={clinicians}
              onSave={saveVisit}
            />
          }
        />
        <Route
          path="patients"
          element={<PatientsPage patients={patients} visits={visits} onSave={savePatient} />}
        />
        <Route
          path="clinicians"
          element={<CliniciansPage clinicians={clinicians} visits={visits} onSave={saveClinician} />}
        />
      </Route>
      <Route path="*" element={<Navigate to="/visits" replace />} />
    </Routes>
  )
}
