import { useEffect, useState } from 'react'
import { Calendar } from 'lucide-react'
import { Link } from 'react-router-dom'
// import { ArrowUpDown } from 'lucide-react'
import PageHeading from '../components/layout/PageHeading'
import Drawer from '../components/ui/Drawer'
import EmptyResults from '../components/ui/EmptyResults'
import ResultsFooter from '../components/ui/ResultsFooter'
import ResultsPanel from '../components/ui/ResultsPanel'
import SearchInput from '../components/ui/SearchInput'
// import ToolbarButton from '../components/ui/ToolbarButton'
import type { ClinicianRecord } from '../features/clinicians/clinicians.types'
import type { PatientRecord } from '../features/patients/patients.types'
import VisitFilters from '../features/visits/VisitFilters'
import VisitForm from '../features/visits/VisitForm'
import VisitTable from '../features/visits/VisitTable'
import { selectVisits } from '../features/visits/visits.selectors'
import type { CreateVisit, Visit, VisitFilterValues } from '../features/visits/visits.types'
import { formatPageDate } from '../utils/dates'

type VisitsPageProps = {
  visits: readonly Visit[]
  patients: readonly PatientRecord[]
  clinicians: readonly ClinicianRecord[]
  onSave: (visit: CreateVisit) => void
}

const formId = 'record-visit'

export default function VisitsPage({ visits, patients, clinicians, onSave }: VisitsPageProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState<VisitFilterValues>({})
  const [today, setToday] = useState(() => new Date())
  const canRecordVisit = patients.length > 0 && clinicians.length > 0
  const visibleVisits = selectVisits(visits, search, filters)

  function handleSave(input: CreateVisit) {
    onSave(input)
    setIsDrawerOpen(false)
  }

  // Refresh at local midnight if the front desk leaves this page open overnight.
  useEffect(() => {
    const midnight = new Date(today)
    midnight.setHours(24, 0, 0, 0)

    const timer = window.setTimeout(() => {
      setToday(new Date())
    }, midnight.getTime() - Date.now())

    return () => window.clearTimeout(timer)
  }, [today])

  return (
    <>
      <PageHeading
        eyebrow={formatPageDate(today)}
        title="Visits"
        subtitle="Every recorded visit."
        actionLabel="Record Visit"
        onAction={canRecordVisit ? () => setIsDrawerOpen(true) : undefined}
      />

      <ResultsPanel
        toolbar={
          <>
            <SearchInput
              label="Search visits"
              placeholder="Search names or notes…"
              value={search}
              onChange={setSearch}
            />
            {/* <ToolbarButton icon={Calendar} label="All dates" showChevron /> */}
            <VisitFilters
              clinicians={clinicians}
              patients={patients}
              filters={filters}
              onApply={setFilters}
            />
            {/* <ToolbarButton icon={ArrowUpDown} label="Sort by" /> */}
          </>
        }
        footer={
          <ResultsFooter
            count={visibleVisits.length}
            item="visit"
            // sortLabel="date · newest first"
          />
        }
      >
        <VisitTable visits={visibleVisits} />
        {patients.length === 0 && (
          <EmptyResults icon={Calendar} message="Add a patient before recording a visit.">
            <Link to="/patients">Go to Patients</Link>
          </EmptyResults>
        )}
        {patients.length > 0 && clinicians.length === 0 && (
          <EmptyResults icon={Calendar} message="Add a clinician before recording a visit.">
            <Link to="/clinicians">Go to Clinicians</Link>
          </EmptyResults>
        )}
        {canRecordVisit && visibleVisits.length === 0 && (
          <EmptyResults
            icon={Calendar}
            message={
              visits.length === 0 ? 'No visits recorded yet.' : 'No matching visits.'
            }
          />
        )}
      </ResultsPanel>

      {isDrawerOpen && (
        <Drawer
          title="Record a visit"
          description="Log who visited whom, and when."
          saveLabel="Save visit"
          formId={formId}
          onClose={() => setIsDrawerOpen(false)}
        >
          <VisitForm
            formId={formId}
            clinicians={clinicians}
            patients={patients}
            onSave={handleSave}
          />
        </Drawer>
      )}
    </>
  )
}
