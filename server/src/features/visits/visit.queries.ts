import type { DatabaseSync } from 'node:sqlite'

type VisitFilters = {
  patientId?: number
  clinicianId?: number
}

type NewVisit = {
  patientId: number
  clinicianId: number
  visitedAt: string
  notes: string | null
}

// Both endpoints return the same fields, including the names for the visit table.
const visitSelect = `
  SELECT
    v.id,
    v.patient_id AS patientId,
    p.full_name AS patientName,
    v.clinician_id AS clinicianId,
    c.full_name AS clinicianName,
    v.visited_at AS visitedAt,
    v.notes
  FROM visits AS v
  INNER JOIN patients AS p ON p.id = v.patient_id
  INNER JOIN clinicians AS c ON c.id = v.clinician_id
`

export function getVisits(db: DatabaseSync, filters: VisitFilters) {
  const conditions: string[] = []
  const values: number[] = []

  if (filters.patientId !== undefined) {
    conditions.push('v.patient_id = ?')
    values.push(filters.patientId)
  }

  if (filters.clinicianId !== undefined) {
    conditions.push('v.clinician_id = ?')
    values.push(filters.clinicianId)
  }

  const where = conditions.length ? 'WHERE ' + conditions.join(' AND ') : ''

  return db.prepare(`
    ${visitSelect}
    ${where}
    ORDER BY v.visited_at DESC, v.id DESC
  `).all(...values)
}

export function patientExists(db: DatabaseSync, patientId: number) {
  return db.prepare('SELECT id FROM patients WHERE id = ?').get(patientId) !== undefined
}

export function clinicianExists(db: DatabaseSync, clinicianId: number) {
  return db.prepare('SELECT id FROM clinicians WHERE id = ?').get(clinicianId) !== undefined
}

export function insertVisit(db: DatabaseSync, visit: NewVisit) {
  const result = db.prepare(`
    INSERT INTO visits (patient_id, clinician_id, visited_at, notes)
    VALUES (?, ?, ?, ?)
  `).run(visit.patientId, visit.clinicianId, visit.visitedAt, visit.notes)

  return db.prepare(`${visitSelect} WHERE v.id = ?`).get(result.lastInsertRowid)
}
