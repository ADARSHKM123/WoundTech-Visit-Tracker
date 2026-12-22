import { useState } from 'react'
import { ArrowUpDown, Stethoscope } from 'lucide-react'
import PageHeading from '../components/layout/PageHeading'
import EmptyResults from '../components/ui/EmptyResults'
import ResultsFooter from '../components/ui/ResultsFooter'
import ResultsPanel from '../components/ui/ResultsPanel'
import SearchInput from '../components/ui/SearchInput'
import ToolbarButton from '../components/ui/ToolbarButton'
import type { Clinician } from '../features/clinicians/clinicians.types'

// The clinician directory will supply the visible cards.
const visibleClinicians: readonly Clinician[] = []

export default function CliniciansPage() {
  const [search, setSearch] = useState('')

  return (
    <>
      <PageHeading
        eyebrow="Hi, Front desk"
        title="Clinicians"
        subtitle="The care team who visit patients at home."
        actionLabel="Add Clinician"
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
        {visibleClinicians.length === 0 && (
          <EmptyResults
            icon={Stethoscope}
            message={search.trim() ? 'No matching clinicians.' : 'No clinicians added yet.'}
          />
        )}
      </ResultsPanel>
    </>
  )
}
