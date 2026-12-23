import { useEffect, useState } from 'react'
import { createClinician, getClinicians } from './clinicians.api'
import type { Clinician, CreateClinician } from './clinicians.types'

export function useClinicians() {
  const [clinicians, setClinicians] = useState<Clinician[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    if (status !== 'loading') return

    const controller = new AbortController()

    async function loadClinicians() {
      try {
        const data = await getClinicians(controller.signal)
        if (controller.signal.aborted) return

        setClinicians(data)
        setStatus('ready')
      } catch {
        if (!controller.signal.aborted) setStatus('error')
      }
    }

    loadClinicians()
    return () => controller.abort()
  }, [status])

  async function saveClinician(input: CreateClinician) {
    const clinician = await createClinician(input)
    setClinicians((current) => [...current, clinician])
  }

  function retry() {
    setStatus('loading')
  }

  return { clinicians, status, retry, saveClinician }
}
