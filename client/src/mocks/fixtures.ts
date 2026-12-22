import type { Clinician, ClinicianRecord } from '../features/clinicians/clinicians.types'
import type { Patient, PatientRecord } from '../features/patients/patients.types'
import type { CreateVisit, Visit } from '../features/visits/visits.types'

export const sampleClinicians: readonly ClinicianRecord[] = [
  { id: 1, fullName: 'Dr. Sarah Chen', role: 'Wound Care Physician' },
  { id: 2, fullName: 'James Okafor', role: 'Registered Nurse' },
  { id: 3, fullName: 'Maria Santos', role: 'Nurse Practitioner' },
  { id: 4, fullName: 'Emily Patel', role: 'Registered Nurse' },
]

export const samplePatients: readonly PatientRecord[] = [
  { id: 1, fullName: 'Margaret Ellis', dateOfBirth: '1952-04-08' },
  { id: 2, fullName: 'Robert Alvarez', dateOfBirth: '1948-09-17' },
  { id: 3, fullName: 'Linda Park', dateOfBirth: '1961-02-23' },
  { id: 4, fullName: 'Walter Brooks', dateOfBirth: '1945-07-12' },
  { id: 5, fullName: 'Dorothy Nguyen', dateOfBirth: '1955-11-03' },
]

// Both directories use the visit time, even when a visit was entered later.
function getVisitSummary(history: readonly Visit[]) {
  let lastVisitAt: string | null = null

  for (const visit of history) {
    if (!lastVisitAt || Date.parse(visit.visitedAt) > Date.parse(lastVisitAt)) {
      lastVisitAt = visit.visitedAt
    }
  }

  return { visitCount: history.length, lastVisitAt }
}

export function getSampleClinicians(
  clinicians: readonly ClinicianRecord[],
  visits: readonly Visit[],
): Clinician[] {
  return clinicians.map((clinician) => {
    const history = visits.filter((visit) => visit.clinicianId === clinician.id)
    return { ...clinician, ...getVisitSummary(history) }
  })
}

export function getSamplePatients(
  patients: readonly PatientRecord[],
  visits: readonly Visit[],
): Patient[] {
  return patients.map((patient) => {
    const history = visits.filter((visit) => visit.patientId === patient.id)
    return { ...patient, ...getVisitSummary(history) }
  })
}

// Simulate the names and ID that the API will include in the visit history.
export function makeSampleVisit(
  id: number,
  input: CreateVisit,
  patients: readonly PatientRecord[] = samplePatients,
  clinicians: readonly ClinicianRecord[] = sampleClinicians,
): Visit {
  const patient = patients.find((person) => person.id === input.patientId)
  const clinician = clinicians.find((person) => person.id === input.clinicianId)
  if (!patient || !clinician) throw new Error('Unknown sample patient or clinician.')

  return {
    ...input,
    id,
    patientName: patient.fullName,
    clinicianName: clinician.fullName,
    notes: input.notes ?? null,
  }
}

// These UTC timestamps reproduce the design's times in India (UTC+05:30).
export const sampleVisits: readonly Visit[] = [
  makeSampleVisit(8, {
    patientId: 1,
    clinicianId: 1,
    visitedAt: '2026-12-21T05:12:00.000Z',
    notes: 'Pressure injury, sacrum. Granulation improving; dressing changed.',
  }),
  makeSampleVisit(7, {
    patientId: 2,
    clinicianId: 2,
    visitedAt: '2026-12-21T03:45:00.000Z',
    notes: 'Diabetic foot ulcer, left heel. Offloading reviewed with caregiver.',
  }),
  makeSampleVisit(6, {
    patientId: 3,
    clinicianId: 1,
    visitedAt: '2026-12-20T10:00:00.000Z',
    notes: 'Venous leg ulcer, right calf. Compression wrap applied.',
  }),
  makeSampleVisit(5, {
    patientId: 4,
    clinicianId: 3,
    visitedAt: '2026-12-20T05:35:00.000Z',
  }),
  makeSampleVisit(4, {
    patientId: 1,
    clinicianId: 2,
    visitedAt: '2026-12-19T10:50:00.000Z',
    notes: 'Wound measured 3.1 × 2.4 cm.',
  }),
  makeSampleVisit(3, {
    patientId: 5,
    clinicianId: 3,
    visitedAt: '2026-12-19T04:30:00.000Z',
    notes: 'Initial assessment. Surgical wound, abdomen.',
  }),
  makeSampleVisit(2, {
    patientId: 2,
    clinicianId: 1,
    visitedAt: '2026-12-18T09:15:00.000Z',
    notes: 'Debridement performed. Follow-up in 3 days.',
  }),
  makeSampleVisit(1, {
    patientId: 3,
    clinicianId: 4,
    visitedAt: '2026-12-17T04:00:00.000Z',
    notes: 'Dressing changed. Reviewed home care instructions.',
  }),
]
