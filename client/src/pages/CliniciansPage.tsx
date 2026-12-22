import { useState } from 'react'
import { ArrowUpDown, Stethoscope } from 'lucide-react'
import PageHeading from '../components/layout/PageHeading'
import Drawer from '../components/ui/Drawer'
import EmptyResults from '../components/ui/EmptyResults'
import ResultsFooter from '../components/ui/ResultsFooter'
import ResultsPanel from '../components/ui/ResultsPanel'
import SearchInput from '../components/ui/SearchInput'
import ToolbarButton from '../components/ui/ToolbarButton'
import ClinicianForm from '../features/clinicians/ClinicianForm'
import ClinicianGrid from '../features/clinicians/ClinicianGrid'
import { selectClinicians } from '../features/clinicians/clinicians.selectors'
import type { ClinicianRecord, CreateClinician } from '../features/clinicians/clinicians.types'
import type { Visit } from '../features/visits/visits.types'
import { getSampleClinicians } from '../mocks/fixtures'

type CliniciansPageProps = {
  clinicians: readonly ClinicianRecord[]
  visits: readonly Visit[]
  onSave: (clinician: CreateClinician) => void
}

const formId = 'add-clinician'

export default function CliniciansPage({ clinicians, visits, onSave }: CliniciansPageProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [search, setSearch] = useState('')
  const directory = getSampleClinicians(clinicians, visits)
  const visibleClinicians = selectClinicians(directory, search)

  function handleSave(input: CreateClinician) {
    onSave(input)
    setSearch('')
    setIsDrawerOpen(false)
  }

  return (
    <>
      <PageHeading
        eyebrow="Hi, Front desk"
        title="Clinicians"
        subtitle="The care team who visit patients at home."
        actionLabel="Add Clinician"
        onAction={() => setIsDrawerOpen(true)}
      />

      <ResultsPanel
        toolbar={
          <>
            <SearchInput
              label="Search clinicians"
              placeholder="Search clinicians by name or role…"
              value={search}
              onChange={setSearch}
            />
            <ToolbarButton icon={ArrowUpDown} label="Sort by" />
          </>
        }
        footer={<ResultsFooter count={visibleClinicians.length} item="clinician" />}
      >
        {visibleClinicians.length > 0 ? (
          <ClinicianGrid clinicians={visibleClinicians} />
        ) : (
          <EmptyResults
            icon={Stethoscope}
            message={clinicians.length === 0 ? 'No clinicians added yet.' : 'No matching clinicians.'}
          />
        )}
      </ResultsPanel>

      {isDrawerOpen && (
        <Drawer
          title="Add a clinician"
          description="Add a clinician to the home visit team."
          saveLabel="Save clinician"
          formId={formId}
          onClose={() => setIsDrawerOpen(false)}
        >
          <ClinicianForm formId={formId} onSave={handleSave} />
        </Drawer>
      )}
    </>
  )
}
