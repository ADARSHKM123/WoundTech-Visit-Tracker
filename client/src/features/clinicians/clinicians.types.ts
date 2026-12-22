export type CreateClinician = {
  fullName: string
  role: string
}

export type ClinicianRecord = CreateClinician & {
  id: number
}

// The directory adds statistics from the clinician's full visit history.
export type Clinician = ClinicianRecord & {
  visitCount: number
  lastVisitAt: string | null
}
