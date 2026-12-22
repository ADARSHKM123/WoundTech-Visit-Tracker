import Avatar from '../../components/ui/Avatar'
import table from '../../components/ui/table.module.css'
import { formatVisitDateTime } from '../../utils/dates'
import type { Visit } from './visits.types'
import styles from './VisitTable.module.css'

type VisitTableProps = {
  visits: readonly Visit[]
}

export default function VisitTable({ visits }: VisitTableProps) {
  return (
    <div className={table.scroll} tabIndex={0}>
      <table className={`${table.table} ${styles.visits}`}>
        <thead>
          <tr>
            <th scope="col">Date &amp; time</th>
            <th scope="col">Patient</th>
            <th scope="col">Clinician</th>
            <th scope="col">Notes</th>
          </tr>
        </thead>
        <tbody>
          {visits.map((visit) => {
            const when = formatVisitDateTime(visit.visitedAt)

            return (
              <tr key={visit.id}>
                <td>
                  {when ? (
                    <time dateTime={visit.visitedAt}>
                      {when.date}
                      <span className={styles.time}>{when.time}</span>
                    </time>
                  ) : (
                    'Date unavailable'
                  )}
                </td>
                <th scope="row">
                  <div className={styles.patient}>
                    <Avatar id={visit.patientId} name={visit.patientName} />
                    {visit.patientName}
                  </div>
                </th>
                <td>{visit.clinicianName}</td>
                <td className={styles.notes}>
                  {visit.notes?.trim() || <em>No notes</em>}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
