import { Plus } from 'lucide-react'
import styles from './PageHeading.module.css'

type PageHeadingProps = {
  eyebrow: string
  title: string
  subtitle: string
  actionLabel: string
  onAction?: () => void
}

const iconProps = { size: 16, title: '' }

export default function PageHeading({
  eyebrow,
  title,
  subtitle,
  actionLabel,
  onAction,
}: PageHeadingProps) {
  return (
    <section className={styles.heading}>
      <div className={styles.text}>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <h1>{title}</h1>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>

      <button
        className={styles.action}
        type="button"
        onClick={onAction}
        disabled={!onAction}
      >
        <Plus {...iconProps} />
        {actionLabel}
      </button>
    </section>
  )
}
