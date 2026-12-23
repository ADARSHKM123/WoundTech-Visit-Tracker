import { useState, type SubmitEvent } from 'react'
import styles from '../../components/ui/FormFields.module.css'
import type { CreateClinician } from './clinicians.types'

type ClinicianFormProps = {
  formId: string
  onSave: (clinician: CreateClinician) => Promise<void>
  isSaving: boolean
}

export default function ClinicianForm({ formId, onSave, isSaving }: ClinicianFormProps) {
  const [fullName, setFullName] = useState('')
  const [role, setRole] = useState('')

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    void onSave({
      fullName: fullName.trim(),
      role: role.trim(),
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
        Role
        <input
          type="text"
          disabled={isSaving}
          placeholder="e.g. Registered Nurse"
          required={true}
          value={role}
          onChange={(event) => setRole(event.target.value.trimStart())}
        />
      </label>
    </form>
  )
}
