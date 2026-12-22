import type { ReactNode } from 'react'
import styles from './ResultsPanel.module.css'

type ResultsPanelProps = {
  toolbar?: ReactNode
  children: ReactNode
  footer?: ReactNode
}

export default function ResultsPanel({
  toolbar,
  children,
  footer,
}: ResultsPanelProps) {
  return (
    <section className={styles.panel}>
      {toolbar != null && <div className={styles.toolbar}>{toolbar}</div>}
      {children}
      {footer != null && <footer className={styles.footer}>{footer}</footer>}
    </section>
  )
}
