import { useState } from 'react'
import { CircleAlert, Loader, RotateCw } from 'lucide-react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import EmptyResults from './components/ui/EmptyResults'
import ToolbarButton from './components/ui/ToolbarButton'
import type { CreateClinician } from './features/clinicians/clinicians.types'
import { usePatients } from './features/patients/usePatients'
import type { CreateVisit, Visit } from './features/visits/visits.types'
import { makeSampleVisit, sampleClinicians } from './mocks/fixtures'
import VisitsPage from './pages/VisitsPage'
import PatientsPage from './pages/PatientsPage'
import CliniciansPage from './pages/CliniciansPage'

export default function App() {
  const { patients, status, retry, savePatient } = usePatients()
  const [clinicians, setClinicians] = useState(sampleClinicians)
  // Sample visits use fictional patient IDs that can overlap with SQLite IDs.
  const [visits, setVisits] = useState<Visit[]>([])

  let patientNotice = null
  if (status === 'loading') {
    patientNotice = <EmptyResults icon={Loader} message="Loading patients…" />
  } else if (status === 'error') {
    patientNotice = (
      <EmptyResults icon={CircleAlert} message="Could not load patients. Check the server connection.">
        <ToolbarButton icon={RotateCw} label="Try again" onClick={retry} />
      </EmptyResults>
    )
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
          element={patientNotice ?? (
            <VisitsPage
              visits={visits}
              patients={patients}
              clinicians={clinicians}
              onSave={saveVisit}
            />
          )}
        />
        <Route
          path="patients"
          element={patientNotice ?? <PatientsPage patients={patients} onSave={savePatient} />}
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
