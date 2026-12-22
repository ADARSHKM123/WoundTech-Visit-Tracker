export type CreatePatient = {
  fullName: string
  dateOfBirth?: string // Calendar date (YYYY-MM-DD)
}

// The API calculates these visit statistics from the patient's full history.
export type Patient = CreatePatient & {
  id: number
  visitCount: number
  lastVisitAt: string | null
}
