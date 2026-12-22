const pageDateFormatter = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

export function formatPageDate(date: Date): string {
  return pageDateFormatter.format(date)
}

// datetime-local expects YYYY-MM-DDTHH:mm in the user's local time.
export function formatLocalDateTime(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')

  return `${date.getFullYear()}-${month}-${day}T${hours}:${minutes}`
}

const visitDateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

// A YYYY-MM-DD birth date should show the same day in every time zone.
const birthDateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatBirthDate(dateOfBirth: string): string {
  return birthDateFormatter.format(new Date(dateOfBirth))
}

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
