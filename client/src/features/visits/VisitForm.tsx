import { useState, type SubmitEvent } from 'react'
import styles from '../../components/ui/FormFields.module.css'
import { formatLocalDateTime } from '../../utils/dates'
import type { ClinicianRecord } from '../clinicians/clinicians.types'
import { formatPatientId } from '../patients/patients.selectors'
import type { Patient } from '../patients/patients.types'
import type { CreateVisit } from './visits.types'

type VisitFormProps = {
  formId: string
  clinicians: readonly ClinicianRecord[]
  patients: readonly Pick<Patient, 'id' | 'fullName'>[]
  onSave: (visit: CreateVisit) => void
}

export default function VisitForm({ formId, clinicians, patients, onSave }: VisitFormProps) {
  const [clinicianId, setClinicianId] = useState('')
  const [patientId, setPatientId] = useState('')
  const [visitedAt, setVisitedAt] = useState(() => formatLocalDateTime(new Date()))
  const [notes, setNotes] = useState('')

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    // The browser gives us strings and a local time. Convert to the visit contract.
    onSave({
      clinicianId: Number(clinicianId),
      patientId: Number(patientId),
      visitedAt: new Date(visitedAt).toISOString(),
      notes: notes.trim() || undefined,
    })
  }

  return (
    <form id={formId} className={styles.fields} onSubmit={handleSubmit}>
      <label>
        Clinician
        <select
          required={true}
          value={clinicianId}
          onChange={(event) => setClinicianId(event.target.value)}
        >
          <option value="">Select a clinician</option>
          {clinicians.map((clinician) => {
            const hasSameName = clinicians.some((other) =>
              other.id !== clinician.id && other.fullName === clinician.fullName
            )
            return (
              <option key={clinician.id} value={clinician.id}>
                {clinician.fullName} ({clinician.role}){hasSameName && ` #${clinician.id}`}
              </option>
            )
          })}
        </select>
      </label>
      <label>
        Patient
        <select
          required={true}
          value={patientId}
          onChange={(event) => setPatientId(event.target.value)}
        >
          <option value="">Select a patient</option>
          {patients.map((patient) => (
            <option key={patient.id} value={patient.id}>
              {patient.fullName} ({formatPatientId(patient.id)})
            </option>
          ))}
        </select>
      </label>
      <label>
        Date &amp; time
        <input
          type="datetime-local"
          required={true}
          max="9999-12-31T23:59"
          value={visitedAt}
          onChange={(event) => setVisitedAt(event.target.value)}
        />
      </label>
      <label>
        <span>Notes <span className={styles.optional}>(optional)</span></span>
        <textarea
          rows={5}
          placeholder="Add any notes about this visit…"
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
        />
      </label>
    </form>
  )
}
