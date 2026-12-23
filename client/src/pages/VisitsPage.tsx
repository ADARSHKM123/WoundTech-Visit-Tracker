import { useEffect, useState } from 'react'
import { Calendar, CircleAlert, Loader, RotateCw } from 'lucide-react'
import { Link } from 'react-router-dom'
// import { ArrowUpDown } from 'lucide-react'
import PageHeading from '../components/layout/PageHeading'
import Drawer from '../components/ui/Drawer'
import EmptyResults from '../components/ui/EmptyResults'
import ResultsFooter from '../components/ui/ResultsFooter'
import ResultsPanel from '../components/ui/ResultsPanel'
import SearchInput from '../components/ui/SearchInput'
import ToolbarButton from '../components/ui/ToolbarButton'
import type { ClinicianRecord } from '../features/clinicians/clinicians.types'
import type { PatientRecord } from '../features/patients/patients.types'
import VisitFilters from '../features/visits/VisitFilters'
import VisitForm from '../features/visits/VisitForm'
import VisitTable from '../features/visits/VisitTable'
import { useVisits } from '../features/visits/useVisits'
import { searchVisits } from '../features/visits/visits.selectors'
import type { CreateVisit } from '../features/visits/visits.types'
import { formatPageDate } from '../utils/dates'

type VisitsPageProps = {
  patients: readonly PatientRecord[]
  clinicians: readonly ClinicianRecord[]
  onVisitSaved: () => void
}

const formId = 'record-visit'

export default function VisitsPage({ patients, clinicians, onVisitSaved }: VisitsPageProps) {
  const { visits, filters, applyFilters, status, retry, saveVisit } = useVisits()
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [search, setSearch] = useState('')
  const [today, setToday] = useState(() => new Date())
  const canRecordVisit = patients.length > 0 && clinicians.length > 0
  const visibleVisits = searchVisits(visits, search)
  const hasFilters = filters.patientId !== undefined || filters.clinicianId !== undefined
  const hasSearch = search.trim() !== ''

  function closeDrawer() {
    setSaveError('')
    setIsDrawerOpen(false)
  }

  async function handleSave(input: CreateVisit) {
    if (isSaving) return

    setIsSaving(true)
    setSaveError('')
    try {
      await saveVisit(input)
      closeDrawer()
      onVisitSaved()
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'Could not save the visit.')
    } finally {
      setIsSaving(false)
    }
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
        onAction={canRecordVisit && status !== 'refreshing' ? () => setIsDrawerOpen(true) : undefined}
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
              onApply={applyFilters}
            />
            {/* <ToolbarButton icon={ArrowUpDown} label="Sort by" /> */}
          </>
        }
        footer={status === 'ready' ? (
          <ResultsFooter
            count={visibleVisits.length}
            item="visit"
            // sortLabel="date · newest first"
          />
        ) : null}
      >
        {status === 'loading' && <EmptyResults icon={Loader} message="Loading visits…" />}
        {status === 'refreshing' && <EmptyResults icon={Loader} message="Visit saved. Refreshing visits…" />}
        {(status === 'error' || status === 'refreshError') && (
          <EmptyResults
            icon={CircleAlert}
            message={status === 'refreshError'
              ? 'Visit saved. Could not refresh the list.'
              : 'Could not load visits. Check the server connection.'}
          >
            <ToolbarButton icon={RotateCw} label="Try again" onClick={retry} />
          </EmptyResults>
        )}
        {status === 'ready' && (
          <>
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
                message={hasFilters || hasSearch ? 'No matching visits.' : 'No visits recorded yet.'}
              />
            )}
          </>
        )}
      </ResultsPanel>

      {isDrawerOpen && (
        <Drawer
          title="Record a visit"
          description="Log who visited whom, and when."
          saveLabel="Save visit"
          formId={formId}
          isSaving={isSaving}
          saveError={saveError}
          onClose={closeDrawer}
        >
          <VisitForm
            formId={formId}
            clinicians={clinicians}
            patients={patients}
            onSave={handleSave}
            isSaving={isSaving}
          />
        </Drawer>
      )}
    </>
  )
}
