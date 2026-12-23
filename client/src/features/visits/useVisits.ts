import { useEffect, useState } from 'react'
import { createVisit, getVisits } from './visits.api'
import type { CreateVisit, Visit, VisitFilterValues } from './visits.types'

type VisitStatus = 'loading' | 'ready' | 'error' | 'refreshing' | 'refreshError'

export function useVisits() {
  const [visits, setVisits] = useState<Visit[]>([])
  const [filters, setFilters] = useState<VisitFilterValues>({})
  const [status, setStatus] = useState<VisitStatus>('loading')
  const { patientId, clinicianId } = filters

  useEffect(() => {
    if (status !== 'loading' && status !== 'refreshing') return

    const controller = new AbortController()

    async function loadVisits() {
      try {
        const data = await getVisits({ patientId, clinicianId }, controller.signal)
        if (controller.signal.aborted) return

        setVisits(data)
        setStatus('ready')
      } catch {
        if (controller.signal.aborted) return
        setStatus(status === 'refreshing' ? 'refreshError' : 'error')
      }
    }

    loadVisits()
    return () => controller.abort()
  }, [patientId, clinicianId, status])

  function applyFilters(next: VisitFilterValues) {
    if (next.patientId === patientId && next.clinicianId === clinicianId) return

    setFilters(next)
    setStatus('loading')
  }

  async function saveVisit(input: CreateVisit) {
    await createVisit(input)
    // Reload the visit list with the current filters.
    setStatus('refreshing')
  }

  function retry() {
    setStatus(status === 'refreshError' ? 'refreshing' : 'loading')
  }

  return { visits, filters, applyFilters, status, retry, saveVisit }
}
