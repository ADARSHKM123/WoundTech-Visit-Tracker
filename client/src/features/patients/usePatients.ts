import { useEffect, useState } from 'react'
import { createPatient, getPatients } from './patients.api'
import type { CreatePatient, Patient } from './patients.types'

export function usePatients() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [refreshCount, setRefreshCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadPatients() {
      try {
        const data = await getPatients(controller.signal)
        if (controller.signal.aborted) return

        setPatients(data)
        setStatus('ready')
      } catch {
        if (!controller.signal.aborted) setStatus('error')
      }
    }

    loadPatients()
    return () => controller.abort()
  }, [refreshCount])

  async function savePatient(input: CreatePatient) {
    const patient = await createPatient(input)
    setPatients((current) => [...current, patient])
  }

  function refresh() {
    setStatus('loading')
    // A second save can arrive while the previous request is still loading.
    setRefreshCount((count) => count + 1)
  }

  return { patients, status, refresh, savePatient }
}
