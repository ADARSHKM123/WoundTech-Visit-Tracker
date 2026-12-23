import { useState } from 'react'
import { User } from 'lucide-react'
import PageHeading from '../components/layout/PageHeading'
import Drawer from '../components/ui/Drawer'
import EmptyResults from '../components/ui/EmptyResults'
import ResultsFooter from '../components/ui/ResultsFooter'
import ResultsPanel from '../components/ui/ResultsPanel'
import SearchInput from '../components/ui/SearchInput'
// import ToolbarButton from '../components/ui/ToolbarButton'
import PatientForm from '../features/patients/PatientForm'
import PatientTable from '../features/patients/PatientTable'
import { selectPatients } from '../features/patients/patients.selectors'
import type { CreatePatient, Patient } from '../features/patients/patients.types'

type PatientsPageProps = {
  patients: readonly Patient[]
  onSave: (patient: CreatePatient) => Promise<void>
}

const formId = 'add-patient'

export default function PatientsPage({ patients, onSave }: PatientsPageProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [search, setSearch] = useState('')
  const visiblePatients = selectPatients(patients, search)

  function closeDrawer() {
    setSaveError('')
    setIsDrawerOpen(false)
  }

  async function handleSave(input: CreatePatient) {
    if (isSaving) return

    setIsSaving(true)
    setSaveError('')
    try {
      await onSave(input)
      setSearch('')
      closeDrawer()
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'Could not save the patient.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <>
      <PageHeading
        eyebrow="Hi, Front desk"
        title="Patients"
        subtitle="Everyone under care, with their most recent visit."
        actionLabel="Add Patient"
        onAction={() => setIsDrawerOpen(true)}
      />

      <ResultsPanel
        toolbar={
          <>
            <SearchInput
              label="Search patients"
              placeholder="Search patients by name or ID…"
              value={search}
              onChange={setSearch}
            />
            {/* <ToolbarButton icon={ArrowUpDown} label="Sort by" /> */}
          </>
        }
        footer={
          <ResultsFooter
            count={visiblePatients.length}
            item="patient"
            sortLabel="most recent visit"
          />
        }
      >
        <PatientTable patients={visiblePatients} />
        {visiblePatients.length === 0 && (
          <EmptyResults
            icon={User}
            message={patients.length === 0 ? 'No patients added yet.' : 'No matching patients.'}
          />
        )}
      </ResultsPanel>

      {isDrawerOpen && (
        <Drawer
          title="Add a patient"
          description="Add someone to the patient directory."
          saveLabel="Save patient"
          formId={formId}
          isSaving={isSaving}
          saveError={saveError}
          onClose={closeDrawer}
        >
          <PatientForm formId={formId} onSave={handleSave} isSaving={isSaving} />
        </Drawer>
      )}
    </>
  )
}
