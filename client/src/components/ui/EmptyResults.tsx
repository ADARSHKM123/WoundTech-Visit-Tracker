import type { LucideIcon } from 'lucide-react'
import styles from './EmptyResults.module.css'

type EmptyResultsProps = {
  icon: LucideIcon
  message: string
}

const iconProps = { size: 24, title: '' }

export default function EmptyResults({ icon: Icon, message }: EmptyResultsProps) {
  return (
    <div className={styles.empty}>
      <span className={styles.icon}>
        <Icon {...iconProps} />
      </span>
      <p>{message}</p>
    </div>
  )
}
