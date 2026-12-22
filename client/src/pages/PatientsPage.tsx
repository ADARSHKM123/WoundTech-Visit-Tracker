import { useState } from 'react'
import { ArrowUpDown, User } from 'lucide-react'
import PageHeading from '../components/layout/PageHeading'
import EmptyResults from '../components/ui/EmptyResults'
import ResultsFooter from '../components/ui/ResultsFooter'
import ResultsPanel from '../components/ui/ResultsPanel'
import SearchInput from '../components/ui/SearchInput'
import ToolbarButton from '../components/ui/ToolbarButton'
import type { Patient } from '../features/patients/patients.types'

// The patient directory will supply the visible rows.
const visiblePatients: readonly Patient[] = []

export default function PatientsPage() {
  const [search, setSearch] = useState('')

  return (
    <>
      <PageHeading
        eyebrow="Hi, Front desk"
        title="Patients"
        subtitle="Everyone under care, with their most recent visit."
        actionLabel="Add Patient"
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
    </>
  )
}
