import { Router } from 'express'
import type { DatabaseSync } from 'node:sqlite'
import { getClinicians, insertClinician } from './clinician.queries.ts'

export function createClinicianRouter(db: DatabaseSync) {
  const router = Router()

  // GET /api/clinicians
  router.get('/', (_req, res) => {
    const clinicians = getClinicians(db)
    res.json(clinicians)
  })

  // POST /api/clinicians
  router.post('/', (req, res) => {
    const { fullName, role } = req.body ?? {}

    if (typeof fullName !== 'string' || !fullName.trim()) {
      return res.status(400).json({ message: 'Full name is required.' })
    }

    if (typeof role !== 'string' || !role.trim()) {
      return res.status(400).json({ message: 'Role is required.' })
    }

    // SQLite would return truncated text if either field contained a null character.
    if (fullName.includes('\0') || role.includes('\0')) {
      return res.status(400).json({ message: 'Full name and role cannot contain a null character.' })
    }

    const clinician = insertClinician(db, fullName.trim(), role.trim())
    res.status(201).json(clinician)
  })

  return router
}
