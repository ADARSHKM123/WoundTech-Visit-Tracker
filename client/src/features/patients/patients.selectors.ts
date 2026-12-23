import type { Patient } from './patients.types'

export function formatPatientId(id: number): string {
  return `PT-${String(id).padStart(4, '0')}`
}

export function searchPatients(patients: readonly Patient[], search: string) {
  const query = search.trim().toLowerCase()
  if (!query) return patients

  return patients.filter((patient) =>
    patient.fullName.toLowerCase().includes(query) ||
    formatPatientId(patient.id).toLowerCase().includes(query)
  )
}
