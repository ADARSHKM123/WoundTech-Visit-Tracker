import { apiGet, apiPost } from '../../lib/api'
import type { CreatePatient, Patient } from './patients.types'

export function getPatients(signal?: AbortSignal) {
  return apiGet<Patient[]>('/patients', signal)
}

export function createPatient(input: CreatePatient) {
  return apiPost<Patient>('/patients', input)
}
