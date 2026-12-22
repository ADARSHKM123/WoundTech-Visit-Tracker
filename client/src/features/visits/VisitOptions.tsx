import type { ClinicianRecord } from '../clinicians/clinicians.types'
import { formatPatientId } from '../patients/patients.selectors'
import type { PatientRecord } from '../patients/patients.types'

type ClinicianOptionsProps = {
  clinicians: readonly ClinicianRecord[]
  showRole?: boolean
}

type PatientOptionsProps = {
  patients: readonly PatientRecord[]
}

export function ClinicianOptions({ clinicians, showRole = true }: ClinicianOptionsProps) {
  return clinicians.map((clinician) => {
    const hasSameName = clinicians.some((other) =>
      other.id !== clinician.id && other.fullName === clinician.fullName
    )
    return (
      <option key={clinician.id} value={clinician.id}>
        {clinician.fullName}{showRole && ` (${clinician.role})`}{hasSameName && ` #${clinician.id}`}
      </option>
    )
  })
}

export function PatientOptions({ patients }: PatientOptionsProps) {
  return patients.map((patient) => (
    <option key={patient.id} value={patient.id}>
      {patient.fullName} ({formatPatientId(patient.id)})
    </option>
  ))
}
