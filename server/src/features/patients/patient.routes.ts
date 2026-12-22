import { Router } from 'express'
import type { DatabaseSync } from 'node:sqlite'
import { getPatients, insertPatient } from './patient.queries.ts'

export function createPatientRouter(db: DatabaseSync) {
  const router = Router()

  // GET /api/patients
  router.get('/', (_req, res) => {
    const patients = getPatients(db)
    res.json(patients)
  })

  // POST /api/patients
  router.post('/', (req, res) => {
    const { fullName, dateOfBirth } = req.body ?? {}

    if (typeof fullName !== 'string' || !fullName.trim()) {
      return res.status(400).json({ message: 'Full name is required.' })
    }

    // An embedded null character would truncate the name when read from SQLite.
    if (fullName.includes('\0')) {
      return res.status(400).json({ message: 'Full name cannot contain a null character.' })
    }

    if (dateOfBirth != null && !isValidBirthDate(dateOfBirth)) {
      return res.status(400).json({
        message: 'Date of birth must be a valid date in YYYY-MM-DD format and cannot be in the future.',
      })
    }

    const patient = insertPatient(db, fullName.trim(), dateOfBirth ?? undefined)
    res.status(201).json(patient)
  })

  return router
}

function isValidBirthDate(value: unknown) {
  if (typeof value !== 'string' || value.length !== 10 || value.startsWith('0000')) return false

  // A date like February 30 rolls into March. Check that the day stayed the same.
  const date = new Date(value)
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    return false
  }

  // Compare local calendar days, just like the date input in the patient form.
  return new Date(`${value}T00:00:00`) <= new Date()
}
