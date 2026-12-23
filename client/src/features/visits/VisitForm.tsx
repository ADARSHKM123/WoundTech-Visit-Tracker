import { useState, type SubmitEvent } from 'react'
import styles from '../../components/ui/FormFields.module.css'
import { formatLocalDateTime } from '../../utils/dates'
import type { ClinicianRecord } from '../clinicians/clinicians.types'
import type { PatientRecord } from '../patients/patients.types'
import { ClinicianOptions, PatientOptions } from './VisitOptions'
import type { CreateVisit } from './visits.types'

type VisitFormProps = {
  formId: string
  clinicians: readonly ClinicianRecord[]
  patients: readonly PatientRecord[]
  onSave: (visit: CreateVisit) => Promise<void>
  isSaving: boolean
}

export default function VisitForm({ formId, clinicians, patients, onSave, isSaving }: VisitFormProps) {
  const [clinicianId, setClinicianId] = useState('')
  const [patientId, setPatientId] = useState('')
  const [visitedAt, setVisitedAt] = useState(() => formatLocalDateTime(new Date()))
  const [notes, setNotes] = useState('')

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    // The browser gives us strings and a local time. Convert to the visit contract.
    void onSave({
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
          disabled={isSaving}
          required={true}
          value={clinicianId}
          onChange={(event) => setClinicianId(event.target.value)}
        >
          <option value="">Select a clinician</option>
          <ClinicianOptions clinicians={clinicians} />
        </select>
      </label>
      <label>
        Patient
        <select
          disabled={isSaving}
          required={true}
          value={patientId}
          onChange={(event) => setPatientId(event.target.value)}
        >
          <option value="">Select a patient</option>
          <PatientOptions patients={patients} />
        </select>
      </label>
      <label>
        Date &amp; time
        <input
          type="datetime-local"
          disabled={isSaving}
          required={true}
          max="9999-12-31T23:59"
          value={visitedAt}
          onChange={(event) => setVisitedAt(event.target.value)}
        />
      </label>
      <label>
        <span>Notes <span className={styles.optional}>(optional)</span></span>
        <textarea
          disabled={isSaving}
          rows={5}
          placeholder="Add any notes about this visit…"
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
        />
      </label>
    </form>
  )
}
