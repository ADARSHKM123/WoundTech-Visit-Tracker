import fs from 'node:fs'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'

const databasePath = path.resolve(import.meta.dirname, '../../data/woundtech.db')
const schemaPath = path.join(import.meta.dirname, 'schema.sql')

export function openDatabase(filename = databasePath) {
  const schema = fs.readFileSync(schemaPath, 'utf8')

  fs.mkdirSync(path.dirname(filename), { recursive: true })

  const db = new DatabaseSync(filename, { enableForeignKeyConstraints: true })

  try {
    db.exec(schema)
    return db
  } catch (error) {
    db.close()
    throw error
  }
}
