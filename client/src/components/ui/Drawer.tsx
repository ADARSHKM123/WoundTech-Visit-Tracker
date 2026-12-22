import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import styles from './Drawer.module.css'

type DrawerProps = {
  title: string
  description: string
  children: ReactNode
  saveLabel: string
  formId?: string
  onClose: () => void
}

const iconProps = { size: 18, title: '' }

export default function Drawer({
  title,
  description,
  children,
  saveLabel,
  formId,
  onClose,
}: DrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    dialog.showModal()

    // Close before React removes the dialog so the browser can restore focus.
    return () => dialog.close()
  }, [])

  return createPortal(
    <dialog
      ref={dialogRef}
      className={styles.drawer}
      title={title}
      onCancel={onClose}
      onClick={(event) => {
        // The panel fills the dialog. Only backdrop clicks target the dialog itself.
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className={styles.panel}>
        <header className={styles.header}>
          <div>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
          <button type="button" className={styles.close} title="Close" onClick={onClose}>
            <X {...iconProps} />
          </button>
        </header>

        <div className={styles.body}>{children}</div>

        <footer className={styles.footer}>
          <button type="button" onClick={onClose}>Cancel</button>
          <button type="submit" form={formId} className={styles.save} disabled={!formId}>
            {saveLabel}
          </button>
        </footer>
      </div>
    </dialog>,
    document.body,
  )
}
