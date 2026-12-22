import { useState } from 'react'
import { ArrowUpDown, Stethoscope } from 'lucide-react'
import PageHeading from '../components/layout/PageHeading'
import EmptyResults from '../components/ui/EmptyResults'
import ResultsPanel from '../components/ui/ResultsPanel'
import SearchInput from '../components/ui/SearchInput'
import ToolbarButton from '../components/ui/ToolbarButton'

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
      >
        <EmptyResults
          icon={Stethoscope}
          message={search.trim() ? 'No matching clinicians.' : 'No clinicians added yet.'}
        />
      </ResultsPanel>
    </>
  )
}
