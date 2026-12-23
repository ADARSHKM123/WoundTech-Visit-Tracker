import type { Clinician } from './clinicians.types'

export function searchClinicians(clinicians: readonly Clinician[], search: string) {
  const query = search.trim().toLowerCase()
  if (!query) return clinicians

  return clinicians.filter((clinician) =>
    clinician.fullName.toLowerCase().includes(query) ||
    clinician.role.toLowerCase().includes(query)
  )
}
