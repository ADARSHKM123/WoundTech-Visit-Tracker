type ResultsFooterProps = {
  count: number
  item: 'visit' | 'patient' | 'clinician'
  sortLabel?: string
}

export default function ResultsFooter({ count, item, sortLabel }: ResultsFooterProps) {
  const label = count === 1 ? item : `${item}s`

  return (
    <>
      <span>Showing {count} {label}</span>
      {sortLabel && <span>Sorted by {sortLabel}</span>}
    </>
  )
}
