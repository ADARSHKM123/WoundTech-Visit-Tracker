import { useEffect, useRef, useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import ToolbarButton from '../../components/ui/ToolbarButton'
import type { ClinicianRecord } from '../clinicians/clinicians.types'
import type { PatientRecord } from '../patients/patients.types'
import { ClinicianOptions, PatientOptions } from './VisitOptions'
import type { VisitFilterValues } from './visits.types'
import styles from './VisitFilters.module.css'

type VisitFiltersProps = {
  clinicians: readonly ClinicianRecord[]
  patients: readonly PatientRecord[]
  filters: VisitFilterValues
  onApply: (filters: VisitFilterValues) => void
}

export default function VisitFilters({ clinicians, patients, filters, onApply }: VisitFiltersProps) {
  const container = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  // A closed panel has no draft. Only Apply and Clear change the table.
  const [draft, setDraft] = useState<VisitFilterValues | null>(null)
  const isOpen = draft !== null
  const count = [filters.clinicianId, filters.patientId].filter((id) => id !== undefined).length

  useEffect(() => {
    if (!isOpen) return

    function closeIfOutside(event: Event) {
      if (event.target instanceof Node && !container.current?.contains(event.target)) {
        setDraft(null)
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') closePanel()
    }

    document.addEventListener('keydown', handleEscape)
    document.addEventListener('pointerdown', closeIfOutside)
    document.addEventListener('focusin', closeIfOutside)
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.removeEventListener('pointerdown', closeIfOutside)
      document.removeEventListener('focusin', closeIfOutside)
    }
  }, [isOpen])

  function closePanel() {
    setDraft(null)
    trigger.current?.focus()
  }

  function apply(next: VisitFilterValues) {
    onApply(next)
    closePanel()
  }

  return (
    <div className={styles.container} ref={container}>
      <ToolbarButton
        ref={trigger}
        icon={SlidersHorizontal}
        label={count ? `Filter (${count})` : 'Filter'}
        active={count > 0 || isOpen}
        onClick={() => setDraft(isOpen ? null : filters)}
      />
      {draft && (
        <form
          className={styles.panel}
          onSubmit={(event) => {
            event.preventDefault()
            apply(draft)
          }}
        >
          <div className={styles.fields}>
            <label>
              Clinician
              <select
                autoFocus
                value={draft.clinicianId ?? ''}
                onChange={(event) => {
                  const value = event.target.value
                  setDraft({ ...draft, clinicianId: value ? Number(value) : undefined })
                }}
              >
                <option value="">All clinicians</option>
                <ClinicianOptions clinicians={clinicians} showRole={false} />
              </select>
            </label>
            <label>
              Patient
              <select
                value={draft.patientId ?? ''}
                onChange={(event) => {
                  const value = event.target.value
                  setDraft({ ...draft, patientId: value ? Number(value) : undefined })
                }}
              >
                <option value="">All patients</option>
                <PatientOptions patients={patients} />
              </select>
            </label>
          </div>
          <div className={styles.actions}>
            <button type="button" onClick={() => apply({})}>Clear</button>
            <button type="submit" className={styles.apply}>Apply</button>
          </div>
        </form>
      )}
    </div>
  )
}
