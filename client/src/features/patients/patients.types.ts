export type CreatePatient = {
  fullName: string
  dateOfBirth?: string // Calendar date (YYYY-MM-DD)
}

export type PatientRecord = CreatePatient & {
  id: number
}

// The directory adds statistics from the patient's full visit history.
export type Patient = PatientRecord & {
  visitCount: number
  lastVisitAt: string | null
}
