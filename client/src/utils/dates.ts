const pageDateFormatter = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

export function formatPageDate(date: Date): string {
  return pageDateFormatter.format(date)
}

const visitDateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

const visitTimeFormatter = new Intl.DateTimeFormat('en-US', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
})

export function formatVisitDateTime(visitedAt: string) {
  const date = new Date(visitedAt)
  if (Number.isNaN(date.getTime())) return null

  // Display the UTC instant in the viewer's local time zone.
  return {
    date: visitDateFormatter.format(date),
    time: visitTimeFormatter.format(date),
  }
}
