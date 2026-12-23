import { CircleAlert, Loader, RotateCw } from 'lucide-react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import EmptyResults from './components/ui/EmptyResults'
import ToolbarButton from './components/ui/ToolbarButton'
import { useClinicians } from './features/clinicians/useClinicians'
import { usePatients } from './features/patients/usePatients'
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
  const { patients, status: patientStatus, refresh: refreshPatients, savePatient } = usePatients()
  const { clinicians, status: clinicianStatus, refresh: refreshClinicians, saveClinician } = useClinicians()

  const patientNotice = getDirectoryNotice('patients', patientStatus, refreshPatients)
  const clinicianNotice = getDirectoryNotice('clinicians', clinicianStatus, refreshClinicians)
  // Keep the Visits page and its filters mounted while existing directories refresh.
  const hasVisitOptions = patients.length > 0 && clinicians.length > 0
  const visitNotice = hasVisitOptions ? null : patientNotice ?? clinicianNotice

  function handleVisitSaved() {
    refreshPatients()
    refreshClinicians()
  }

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/visits" replace />} />
        <Route
          path="visits"
          element={visitNotice ?? (
            <VisitsPage
              patients={patients}
              clinicians={clinicians}
              onVisitSaved={handleVisitSaved}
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
