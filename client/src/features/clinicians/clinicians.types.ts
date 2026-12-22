export type CreateClinician = {
  fullName: string
  role: string
}

// A clinician can be listed before their first visit.
export type Clinician = CreateClinician & {
  id: number
  visitCount: number
  lastVisitAt: string | null
}
