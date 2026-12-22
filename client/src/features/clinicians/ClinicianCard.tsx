import Avatar from '../../components/ui/Avatar'
import { formatVisitDateTime } from '../../utils/dates'
import type { Clinician } from './clinicians.types'
import styles from './ClinicianCard.module.css'

type ClinicianCardProps = {
  clinician: Clinician
}

export default function ClinicianCard({ clinician }: ClinicianCardProps) {
  const { id, fullName, role, visitCount, lastVisitAt } = clinician

  return (
    <article className={styles.card}>
      <Avatar id={id} name={fullName} variant="clinician" />
      <div className={styles.details}>
        <h2>{fullName}</h2>
        <p>{role}</p>
      </div>
      <div className={styles.stats}>
        <div>
          <span className={styles.label}>Visits</span>
          <span className={styles.count}>{visitCount}</span>
        </div>
        <div>
          <span className={styles.label}>Last visit</span>
          <span className={styles.lastVisit}>
            {lastVisitAt ? (
              <time dateTime={lastVisitAt}>
                {formatVisitDateTime(lastVisitAt)?.date ?? 'Date unavailable'}
              </time>
            ) : 'No visits'}
          </span>
        </div>
      </div>
    </article>
  )
}
