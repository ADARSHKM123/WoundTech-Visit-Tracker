import type { DatabaseSync } from 'node:sqlite'

export function getPatients(db: DatabaseSync) {
  const rows = db.prepare(`
    SELECT
      p.id,
      p.full_name AS fullName,
      p.date_of_birth AS dateOfBirth,
      COUNT(v.id) AS visitCount,
      MAX(v.visited_at) AS lastVisitAt
    FROM patients AS p
    LEFT JOIN visits AS v ON v.patient_id = p.id
    GROUP BY p.id
    ORDER BY lastVisitAt DESC, p.id ASC
  `).all()

  // The React patient type uses an optional DOB, so omit missing dates from JSON.
  return rows.map((row) => ({
    ...row,
    dateOfBirth: row.dateOfBirth ?? undefined,
  }))
}

export function insertPatient(db: DatabaseSync, fullName: string, dateOfBirth?: string) {
  const result = db.prepare(`
    INSERT INTO patients (full_name, date_of_birth)
    VALUES (?, ?)
  `).run(fullName, dateOfBirth ?? null)

  return {
    id: result.lastInsertRowid,
    fullName,
    dateOfBirth,
    visitCount: 0,
    lastVisitAt: null,
  }
}
