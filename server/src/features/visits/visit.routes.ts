import { Router } from 'express'
import type { DatabaseSync } from 'node:sqlite'
import { isCalendarDate } from '../../dates.ts'
import { clinicianExists, getVisits, insertVisit, patientExists } from './visit.queries.ts'

export function createVisitRouter(db: DatabaseSync) {
  const router = Router()

  // GET /api/visits
  router.get('/', (req, res) => {
    const patientId = parseFilterId(req.query.patientId)
    const clinicianId = parseFilterId(req.query.clinicianId)

    if (patientId === null) {
      return res.status(400).json({ message: 'Patient ID must be a positive integer.' })
    }

    if (clinicianId === null) {
      return res.status(400).json({ message: 'Clinician ID must be a positive integer.' })
    }

    const visits = getVisits(db, { patientId, clinicianId })
    res.json(visits)
  })

  // POST /api/visits
  router.post('/', (req, res) => {
    const { patientId, clinicianId, visitedAt, notes } = req.body ?? {}

    if (!isValidId(patientId)) {
      return res.status(400).json({ message: 'Patient ID must be a positive integer.' })
    }

    if (!isValidId(clinicianId)) {
      return res.status(400).json({ message: 'Clinician ID must be a positive integer.' })
    }

    if (!isValidVisitTime(visitedAt)) {
      return res.status(400).json({ message: 'Visit time must be a valid date and time.' })
    }

    if (notes != null && typeof notes !== 'string') {
      return res.status(400).json({ message: 'Notes must be text.' })
    }

    if (!patientExists(db, patientId)) {
      return res.status(400).json({ message: 'The selected patient does not exist.' })
    }

    if (!clinicianExists(db, clinicianId)) {
      return res.status(400).json({ message: 'The selected clinician does not exist.' })
    }

    const visit = insertVisit(db, {
      patientId,
      clinicianId,
      visitedAt: new Date(visitedAt).toISOString(),
      notes: notes?.trim() || null,
    })
    res.status(201).json(visit)
  })

  return router
}

function isValidId(value: unknown) {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0
}

// An omitted filter is allowed. A supplied but invalid filter returns null.
function parseFilterId(value: unknown) {
  if (value === undefined) return undefined
  if (typeof value !== 'string') return null

  const id = Number(value)
  if (!isValidId(id) || String(id) !== value) return null
  return id
}

function isValidVisitTime(value: unknown) {
  if (typeof value !== 'string') return false
  const [date, time] = value.split('T')
  return Boolean(time) && isCalendarDate(date) && !Number.isNaN(Date.parse(value))
}
