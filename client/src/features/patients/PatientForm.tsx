import { useState, type SubmitEvent } from 'react'
import styles from '../../components/ui/FormFields.module.css'
import { formatLocalDateTime } from '../../utils/dates'
import type { CreatePatient } from './patients.types'

type PatientFormProps = {
  formId: string
  onSave: (patient: CreatePatient) => void
}

export default function PatientForm({ formId, onSave }: PatientFormProps) {
  const [fullName, setFullName] = useState('')
  const [dateOfBirth, setDateOfBirth] = useState('')
  const today = formatLocalDateTime(new Date()).slice(0, 10)

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    onSave({
      fullName: fullName.trim(),
      dateOfBirth: dateOfBirth || undefined,
    })
  }

  return (
    <form id={formId} className={styles.fields} onSubmit={handleSubmit}>
      <label>
        Full name
        <input
          type="text"
          placeholder="Enter full name"
          required
          pattern=".*\S.*"
          title="Enter a name with at least one non-space character."
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
        />
      </label>
      <label>
        <span>Date of birth <span className={styles.optional}>(optional)</span></span>
        <input
          type="date"
          max={today}
          value={dateOfBirth}
          onChange={(event) => setDateOfBirth(event.target.value)}
        />
      </label>
    </form>
  )
}
