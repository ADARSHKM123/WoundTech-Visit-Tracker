import type { Visit } from './visits.types'

export function searchVisits(visits: readonly Visit[], search: string) {
  const query = search.trim().toLowerCase()
  if (!query) return visits

  return visits.filter((visit) => {
    const fields = [visit.patientName, visit.clinicianName, visit.notes ?? '']
    return fields.some((field) => field.toLowerCase().includes(query))
  })
}
