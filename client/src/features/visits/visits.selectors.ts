import type { Visit, VisitFilterValues } from './visits.types'

export function selectVisits(
  visits: readonly Visit[],
  search: string,
  filters: VisitFilterValues = {},
): Visit[] {
  const query = search.trim().toLowerCase()

  const matches = visits.filter((visit) => {
    if (filters.clinicianId !== undefined && visit.clinicianId !== filters.clinicianId) return false
    if (filters.patientId !== undefined && visit.patientId !== filters.patientId) return false
    if (!query) return true

    const fields = [visit.patientName, visit.clinicianName, visit.notes ?? '']
    return fields.some((field) => field.toLowerCase().includes(query))
  })

  // filter() created a new array, so sorting it leaves the original history intact.
  return matches.sort((a, b) => {
    const timeDifference = Date.parse(b.visitedAt) - Date.parse(a.visitedAt)
    return timeDifference || b.id - a.id
  })
}
