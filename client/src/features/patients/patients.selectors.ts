import type { Patient } from './patients.types'

export function formatPatientId(id: number): string {
  return `PT-${String(id).padStart(4, '0')}`
}

export function selectPatients(patients: readonly Patient[], search: string): Patient[] {
  const query = search.trim().toLowerCase()
  const matches = patients.filter((patient) =>
    patient.fullName.toLowerCase().includes(query) ||
    formatPatientId(patient.id).toLowerCase().includes(query)
  )

  // Keep patients without a visit at the end of the directory.
  return matches.sort((a, b) => {
    if (!a.lastVisitAt) return b.lastVisitAt ? 1 : 0
    if (!b.lastVisitAt) return -1
    return Date.parse(b.lastVisitAt) - Date.parse(a.lastVisitAt)
  })
}
