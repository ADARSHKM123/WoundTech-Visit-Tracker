import { useState } from 'react'
import { CircleAlert, Loader, RotateCw } from 'lucide-react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import EmptyResults from './components/ui/EmptyResults'
import ToolbarButton from './components/ui/ToolbarButton'
import { useClinicians } from './features/clinicians/useClinicians'
import { usePatients } from './features/patients/usePatients'
import type { CreateVisit, Visit } from './features/visits/visits.types'
import { makeSampleVisit } from './mocks/fixtures'
import VisitsPage from './pages/VisitsPage'
import PatientsPage from './pages/PatientsPage'
import CliniciansPage from './pages/CliniciansPage'

function getDirectoryNotice(
  name: string,
  status: 'loading' | 'ready' | 'error',
  retry: () => void,
) {
  if (status === 'loading') {
    return <EmptyResults icon={Loader} message={`Loading ${name}…`} />
  }

  if (status === 'error') {
    return (
      <EmptyResults icon={CircleAlert} message={`Could not load ${name}. Check the server connection.`}>
        <ToolbarButton icon={RotateCw} label="Try again" onClick={retry} />
      </EmptyResults>
    )
  }

  return null
}

export default function App() {
  const { patients, status: patientStatus, retry: retryPatients, savePatient } = usePatients()
  const { clinicians, status: clinicianStatus, retry: retryClinicians, saveClinician } = useClinicians()
  // Visit creation stays local until the visit API is connected.
  const [visits, setVisits] = useState<Visit[]>([])

  const patientNotice = getDirectoryNotice('patients', patientStatus, retryPatients)
  const clinicianNotice = getDirectoryNotice('clinicians', clinicianStatus, retryClinicians)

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
          element={patientNotice ?? clinicianNotice ?? (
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
          element={clinicianNotice ?? <CliniciansPage clinicians={clinicians} onSave={saveClinician} />}
        />
      </Route>
      <Route path="*" element={<Navigate to="/visits" replace />} />
    </Routes>
  )
}
