import { Router } from 'express'
import type { DatabaseSync } from 'node:sqlite'
import { isCalendarDate } from '../../dates.ts'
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
    const { fullName, dateOfBirth = null } = req.body ?? {}

    if (typeof fullName !== 'string' || !fullName.trim()) {
      return res.status(400).json({ message: 'Full name is required.' })
    }

    if (dateOfBirth !== null && !isValidBirthDate(dateOfBirth)) {
      return res.status(400).json({
        message: 'Date of birth must be a valid date in YYYY-MM-DD format and cannot be in the future.',
      })
    }

    const patient = insertPatient(db, fullName.trim(), dateOfBirth)
    res.status(201).json(patient)
  })

  return router
}

function isValidBirthDate(value: unknown) {
  const today = new Date().toLocaleDateString('en-CA') // Local YYYY-MM-DD
  return typeof value === 'string' && isCalendarDate(value) && value <= today
}
