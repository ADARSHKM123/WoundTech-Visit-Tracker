import { useState } from 'react'
import { Stethoscope } from 'lucide-react'
import PageHeading from '../components/layout/PageHeading'
import Drawer from '../components/ui/Drawer'
import EmptyResults from '../components/ui/EmptyResults'
import ResultsFooter from '../components/ui/ResultsFooter'
import ResultsPanel from '../components/ui/ResultsPanel'
import SearchInput from '../components/ui/SearchInput'
// import ToolbarButton from '../components/ui/ToolbarButton'
import ClinicianForm from '../features/clinicians/ClinicianForm'
import ClinicianGrid from '../features/clinicians/ClinicianGrid'
import { selectClinicians } from '../features/clinicians/clinicians.selectors'
import type { Clinician, CreateClinician } from '../features/clinicians/clinicians.types'

type CliniciansPageProps = {
  clinicians: readonly Clinician[]
  onSave: (clinician: CreateClinician) => Promise<void>
}

const formId = 'add-clinician'

export default function CliniciansPage({ clinicians, onSave }: CliniciansPageProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [search, setSearch] = useState('')
  const visibleClinicians = selectClinicians(clinicians, search)

  function closeDrawer() {
    setSaveError('')
    setIsDrawerOpen(false)
  }

  async function handleSave(input: CreateClinician) {
    if (isSaving) return

    setIsSaving(true)
    setSaveError('')
    try {
      await onSave(input)
      setSearch('')
      closeDrawer()
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'Could not save the clinician.')
    } finally {
      setIsSaving(false)
    }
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
            {/* <ToolbarButton icon={ArrowUpDown} label="Sort by" /> */}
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
          isSaving={isSaving}
          saveError={saveError}
          onClose={closeDrawer}
        >
          <ClinicianForm formId={formId} onSave={handleSave} isSaving={isSaving} />
        </Drawer>
      )}
    </>
  )
}
