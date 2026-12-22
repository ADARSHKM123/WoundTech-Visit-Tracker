import { useEffect, useState } from 'react'
import PageHeading from '../components/layout/PageHeading'
import { formatPageDate } from '../utils/dates'

export default function VisitsPage() {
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
    <PageHeading
      eyebrow={formatPageDate(today)}
      title="Visits"
      subtitle="Every recorded visit."
      actionLabel="Record Visit"
    />
  )
}
