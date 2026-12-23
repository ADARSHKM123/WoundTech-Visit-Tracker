import { apiGet, apiPost } from '../../lib/api'
import type { CreateVisit, Visit, VisitFilterValues } from './visits.types'

export function getVisits(filters: VisitFilterValues, signal?: AbortSignal) {
  const params = new URLSearchParams()

  if (filters.patientId !== undefined) {
    params.set('patientId', String(filters.patientId))
  }
  if (filters.clinicianId !== undefined) {
    params.set('clinicianId', String(filters.clinicianId))
  }

  const path = params.size ? `/visits?${params.toString()}` : '/visits'
  return apiGet<Visit[]>(path, signal)
}

export function createVisit(input: CreateVisit) {
  return apiPost<Visit>('/visits', input)
}
