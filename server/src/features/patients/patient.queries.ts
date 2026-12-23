import type { DatabaseSync } from 'node:sqlite'

const patientSelect = `
  SELECT
    p.id,
    p.full_name AS fullName,
    p.date_of_birth AS dateOfBirth,
    COUNT(v.id) AS visitCount,
    MAX(v.visited_at) AS lastVisitAt
  FROM patients AS p
  LEFT JOIN visits AS v ON v.patient_id = p.id
`

export function getPatients(db: DatabaseSync) {
  return db.prepare(`
    ${patientSelect}
    GROUP BY p.id
    ORDER BY lastVisitAt DESC, p.id ASC
  `).all()
}

export function insertPatient(db: DatabaseSync, fullName: string, dateOfBirth: string | null) {
  const result = db.prepare(`
    INSERT INTO patients (full_name, date_of_birth)
    VALUES (?, ?)
  `).run(fullName, dateOfBirth)

  return db.prepare(`
    ${patientSelect}
    WHERE p.id = ?
    GROUP BY p.id
  `).get(result.lastInsertRowid)
}
