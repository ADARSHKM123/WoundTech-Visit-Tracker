import Avatar from '../../components/ui/Avatar'
import table from '../../components/ui/table.module.css'
import { formatBirthDate, formatVisitDateTime } from '../../utils/dates'
import { formatPatientId } from './patients.selectors'
import type { Patient } from './patients.types'
import styles from './PatientTable.module.css'

type PatientTableProps = {
  patients: readonly Patient[]
}

export default function PatientTable({ patients }: PatientTableProps) {
  return (
    <div className={table.scroll} tabIndex={0}>
      <table className={`${table.table} ${styles.patients}`}>
        <thead>
          <tr>
            <th scope="col">Patient</th>
            <th scope="col">Date of birth</th>
            <th scope="col">Last visit</th>
            <th scope="col">Visits</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((patient) => (
            <tr key={patient.id}>
              <th scope="row">
                <div className={styles.patient}>
                  <Avatar id={patient.id} name={patient.fullName} />
                  <div>
                    {patient.fullName}
                    <span className={styles.id}>{formatPatientId(patient.id)}</span>
                  </div>
                </div>
              </th>
              <td>
                {patient.dateOfBirth ? (
                  <time dateTime={patient.dateOfBirth}>{formatBirthDate(patient.dateOfBirth)}</time>
                ) : '—'}
              </td>
              <td>
                {patient.lastVisitAt ? (
                  <time dateTime={patient.lastVisitAt}>
                    {formatVisitDateTime(patient.lastVisitAt)?.date ?? 'Date unavailable'}
                  </time>
                ) : 'No visits'}
              </td>
              <td>{patient.visitCount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
