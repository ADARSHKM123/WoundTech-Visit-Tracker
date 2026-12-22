import type { Patient } from '../patients/patients.types'
import type { Clinician } from '../clinicians/clinicians.types'

type VisitFields = {
  patientId: Patient['id']
  clinicianId: Clinician['id']
  visitedAt: string // ISO 8601 timestamp in UTC
}

export type VisitFilterValues = {
  clinicianId?: Clinician['id']
  patientId?: Patient['id']
}

export type CreateVisit = VisitFields & {
  notes?: string
}

// The history response includes names for display and null for missing notes.
export type Visit = VisitFields & {
  id: number
  patientName: string
  clinicianName: string
  notes: string | null
}
