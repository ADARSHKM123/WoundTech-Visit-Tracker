import { useEffect, useState } from 'react'
import { ArrowUpDown, Calendar, SlidersHorizontal } from 'lucide-react'
import PageHeading from '../components/layout/PageHeading'
import EmptyResults from '../components/ui/EmptyResults'
import ResultsFooter from '../components/ui/ResultsFooter'
import ResultsPanel from '../components/ui/ResultsPanel'
import SearchInput from '../components/ui/SearchInput'
import ToolbarButton from '../components/ui/ToolbarButton'
import VisitTable from '../features/visits/VisitTable'
import { selectVisits } from '../features/visits/visits.selectors'
import { sampleVisits } from '../mocks/fixtures'
import { formatPageDate } from '../utils/dates'

export default function VisitsPage() {
  const [search, setSearch] = useState('')
  const [today, setToday] = useState(() => new Date())
  const visibleVisits = selectVisits(sampleVisits, search)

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
              placeholder="Search names or notes…"
              value={search}
              onChange={setSearch}
            />
            <ToolbarButton icon={Calendar} label="All dates" showChevron />
            <ToolbarButton icon={SlidersHorizontal} label="Filter" />
            <ToolbarButton icon={ArrowUpDown} label="Sort by" />
          </>
        }
        footer={
          <ResultsFooter
            count={visibleVisits.length}
            item="visit"
            sortLabel="date · newest first"
          />
        }
      >
        <VisitTable visits={visibleVisits} />
        {visibleVisits.length === 0 && (
          <EmptyResults
            icon={Calendar}
            message={
              sampleVisits.length === 0 ? 'No visits recorded yet.' : 'No matching visits.'
            }
          />
        )}
      </ResultsPanel>
    </>
  )
}
