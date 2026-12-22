import { useState } from 'react'
import { ArrowUpDown, User } from 'lucide-react'
import PageHeading from '../components/layout/PageHeading'
import Drawer from '../components/ui/Drawer'
import EmptyResults from '../components/ui/EmptyResults'
import styles from '../components/ui/FormFields.module.css'
import ResultsFooter from '../components/ui/ResultsFooter'
import ResultsPanel from '../components/ui/ResultsPanel'
import SearchInput from '../components/ui/SearchInput'
import ToolbarButton from '../components/ui/ToolbarButton'
import type { Patient } from '../features/patients/patients.types'

// The patient directory will supply the visible rows.
const visiblePatients: readonly Patient[] = []

export default function PatientsPage() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [search, setSearch] = useState('')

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
        {visiblePatients.length === 0 && (
          <EmptyResults
            icon={User}
            message={search.trim() ? 'No matching patients.' : 'No patients added yet.'}
          />
        )}
      </ResultsPanel>

      {isDrawerOpen && (
        <Drawer
          title="Add a patient"
          description="Add someone to the patient directory."
          saveLabel="Save patient"
          onClose={() => setIsDrawerOpen(false)}
        >
          <fieldset className={styles.fields} disabled>
            <label>
              Full name
              <input type="text" />
            </label>
            <label>
              <span>Date of birth <span className={styles.optional}>(optional)</span></span>
              <input type="date" />
            </label>
          </fieldset>
        </Drawer>
      )}
    </>
  )
}
