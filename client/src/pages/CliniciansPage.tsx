import { useState } from 'react'
import { ArrowUpDown, Stethoscope } from 'lucide-react'
import PageHeading from '../components/layout/PageHeading'
import Drawer from '../components/ui/Drawer'
import EmptyResults from '../components/ui/EmptyResults'
import styles from '../components/ui/FormFields.module.css'
import ResultsFooter from '../components/ui/ResultsFooter'
import ResultsPanel from '../components/ui/ResultsPanel'
import SearchInput from '../components/ui/SearchInput'
import ToolbarButton from '../components/ui/ToolbarButton'
import type { Clinician } from '../features/clinicians/clinicians.types'

// The clinician directory will supply the visible cards.
const visibleClinicians: readonly Clinician[] = []

export default function CliniciansPage() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [search, setSearch] = useState('')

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
        {visibleClinicians.length === 0 && (
          <EmptyResults
            icon={Stethoscope}
            message={search.trim() ? 'No matching clinicians.' : 'No clinicians added yet.'}
          />
        )}
      </ResultsPanel>

      {isDrawerOpen && (
        <Drawer
          title="Add a clinician"
          description="Add a clinician to the home visit team."
          saveLabel="Save clinician"
          onClose={() => setIsDrawerOpen(false)}
        >
          <fieldset className={styles.fields} disabled>
            <label>
              Full name
              <input type="text" />
            </label>
            <label>
              Role
              <input type="text" />
            </label>
          </fieldset>
        </Drawer>
      )}
    </>
  )
}
