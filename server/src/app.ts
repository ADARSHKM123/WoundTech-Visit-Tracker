import express, { type ErrorRequestHandler } from 'express'
import type { DatabaseSync } from 'node:sqlite'
import { createPatientRouter } from './features/patients/patient.routes.ts'
import { createClinicianRouter } from './features/clinicians/clinician.routes.ts'
import { createVisitRouter } from './features/visits/visit.routes.ts'

export default function createApp(db: DatabaseSync) {
  const app = express()

  app.use(express.json())

  app.use('/api/patients', createPatientRouter(db))
  app.use('/api/clinicians', createClinicianRouter(db))
  app.use('/api/visits', createVisitRouter(db))

  app.use(handleError)

  return app
}

const handleError: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error.status >= 400 && error.status < 500) {
    const message = error.type === 'entity.parse.failed' ? 'Invalid JSON.' : 'Invalid request.'
    return res.status(error.status).json({ message })
  }

  res.status(500).json({ message: 'Internal server error.' })
}
