import type { DatabaseSync } from 'node:sqlite'

const clinicianSelect = `
  SELECT
    c.id,
    c.full_name AS fullName,
    c.role,
    COUNT(v.id) AS visitCount,
    MAX(v.visited_at) AS lastVisitAt
  FROM clinicians AS c
  LEFT JOIN visits AS v ON v.clinician_id = c.id
`

export function getClinicians(db: DatabaseSync) {
  return db.prepare(`
    ${clinicianSelect}
    GROUP BY c.id
    ORDER BY lastVisitAt DESC, c.id ASC
  `).all()
}

export function insertClinician(db: DatabaseSync, fullName: string, role: string) {
  const result = db.prepare(`
    INSERT INTO clinicians (full_name, role)
    VALUES (?, ?)
  `).run(fullName, role)

  return db.prepare(`
    ${clinicianSelect}
    WHERE c.id = ?
    GROUP BY c.id
  `).get(result.lastInsertRowid)
}
