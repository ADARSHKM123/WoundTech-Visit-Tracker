import { useState, type SubmitEvent } from 'react'
import styles from '../../components/ui/FormFields.module.css'
import { formatLocalDateTime } from '../../utils/dates'
import type { CreatePatient } from './patients.types'

type PatientFormProps = {
  formId: string
  onSave: (patient: CreatePatient) => Promise<void>
  isSaving: boolean
}

export default function PatientForm({ formId, onSave, isSaving }: PatientFormProps) {
  const [fullName, setFullName] = useState('')
  const [dateOfBirth, setDateOfBirth] = useState('')
  const today = formatLocalDateTime(new Date()).slice(0, 10)

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    void onSave({
      fullName: fullName.trim(),
      dateOfBirth: dateOfBirth || null,
    })
  }

  return (
    <form id={formId} className={styles.fields} onSubmit={handleSubmit}>
      <label>
        Full name
        <input
          type="text"
          disabled={isSaving}
          placeholder="Enter full name"
          required={true}
          value={fullName}
          onChange={(event) => setFullName(event.target.value.trimStart())}
        />
      </label>
      <label>
        <span>Date of birth <span className={styles.optional}>(optional)</span></span>
        <input
          type="date"
          disabled={isSaving}
          max={today}
          value={dateOfBirth}
          onChange={(event) => setDateOfBirth(event.target.value)}
        />
      </label>
    </form>
  )
}
