import type { Clinician } from './clinicians.types'

export function selectClinicians(clinicians: readonly Clinician[], search: string): Clinician[] {
  const query = search.trim().toLowerCase()
  const matches = clinicians.filter((clinician) =>
    clinician.fullName.toLowerCase().includes(query) ||
    clinician.role.toLowerCase().includes(query)
  )

  // Newest visit first, followed by clinicians who have no visits yet.
  return matches.sort((a, b) => {
    if (!a.lastVisitAt) return b.lastVisitAt ? 1 : 0
    if (!b.lastVisitAt) return -1
    return Date.parse(b.lastVisitAt) - Date.parse(a.lastVisitAt)
  })
}
