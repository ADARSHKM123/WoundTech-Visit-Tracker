import { useState } from 'react'
import { ArrowUpDown, User } from 'lucide-react'
import PageHeading from '../components/layout/PageHeading'
import Drawer from '../components/ui/Drawer'
import EmptyResults from '../components/ui/EmptyResults'
import ResultsFooter from '../components/ui/ResultsFooter'
import ResultsPanel from '../components/ui/ResultsPanel'
import SearchInput from '../components/ui/SearchInput'
import ToolbarButton from '../components/ui/ToolbarButton'
import PatientForm from '../features/patients/PatientForm'
import PatientTable from '../features/patients/PatientTable'
import { selectPatients } from '../features/patients/patients.selectors'
import type { CreatePatient, PatientRecord } from '../features/patients/patients.types'
import type { Visit } from '../features/visits/visits.types'
import { getSamplePatients } from '../mocks/fixtures'

type PatientsPageProps = {
  patients: readonly PatientRecord[]
  visits: readonly Visit[]
  onSave: (patient: CreatePatient) => void
}

const formId = 'add-patient'

export default function PatientsPage({ patients, visits, onSave }: PatientsPageProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [search, setSearch] = useState('')
  const directory = getSamplePatients(patients, visits)
  const visiblePatients = selectPatients(directory, search)

  function handleSave(input: CreatePatient) {
    onSave(input)
    setSearch('')
    setIsDrawerOpen(false)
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
            <ToolbarButton icon={ArrowUpDown} label="Sort by" />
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
          onClose={() => setIsDrawerOpen(false)}
        >
          <PatientForm formId={formId} onSave={handleSave} />
        </Drawer>
      )}
    </>
  )
}
