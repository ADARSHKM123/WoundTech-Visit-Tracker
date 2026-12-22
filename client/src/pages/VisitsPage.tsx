import { useEffect, useState } from 'react'
import { ArrowUpDown, Calendar, SlidersHorizontal } from 'lucide-react'
import PageHeading from '../components/layout/PageHeading'
import EmptyResults from '../components/ui/EmptyResults'
import ResultsPanel from '../components/ui/ResultsPanel'
import SearchInput from '../components/ui/SearchInput'
import ToolbarButton from '../components/ui/ToolbarButton'
import VisitTable from '../features/visits/VisitTable'
import type { Visit } from '../features/visits/visits.types'
import { formatPageDate } from '../utils/dates'

// The visit history will come from the API.
const visits: readonly Visit[] = []

export default function VisitsPage() {
  const [search, setSearch] = useState('')
  const [today, setToday] = useState(() => new Date())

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
      />

      <ResultsPanel
        toolbar={
          <>
            <SearchInput
              label="Search visits"
              placeholder="Search visits, patients, notes…"
              value={search}
              onChange={setSearch}
            />
            <ToolbarButton icon={Calendar} label="All dates" showChevron />
            <ToolbarButton icon={SlidersHorizontal} label="Filter" />
            <ToolbarButton icon={ArrowUpDown} label="Sort by" />
          </>
        }
      >
        <VisitTable visits={visits} />
        {visits.length === 0 && (
          <EmptyResults
            icon={Calendar}
            message={search.trim() ? 'No matching visits.' : 'No visits recorded yet.'}
          />
        )}
      </ResultsPanel>
    </>
  )
}
