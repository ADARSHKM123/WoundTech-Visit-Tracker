import { apiGet, apiPost } from '../../lib/api'
import type { Clinician, CreateClinician } from './clinicians.types'

export function getClinicians(signal?: AbortSignal) {
  return apiGet<Clinician[]>('/clinicians', signal)
}

export function createClinician(input: CreateClinician) {
  return apiPost<Clinician>('/clinicians', input)
}
