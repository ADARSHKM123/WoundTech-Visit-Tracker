import ClinicianCard from './ClinicianCard'
import type { Clinician } from './clinicians.types'
import styles from './ClinicianGrid.module.css'

type ClinicianGridProps = {
  clinicians: readonly Clinician[]
}

export default function ClinicianGrid({ clinicians }: ClinicianGridProps) {
  return (
    <div className={styles.grid}>
      {clinicians.map((clinician) => (
        <ClinicianCard key={clinician.id} clinician={clinician} />
      ))}
    </div>
  )
}
