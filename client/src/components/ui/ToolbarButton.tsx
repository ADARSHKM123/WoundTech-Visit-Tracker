import type { Ref } from 'react'
import type { LucideIcon } from 'lucide-react'
import styles from './ToolbarButton.module.css'

type ToolbarButtonProps = {
  ref?: Ref<HTMLButtonElement>
  icon: LucideIcon
  label: string
  active?: boolean
  onClick: () => void
}

const iconProps = { size: 16, title: '' }

export default function ToolbarButton({
  ref,
  icon: Icon,
  label,
  active,
  onClick,
}: ToolbarButtonProps) {
  return (
    <button
      ref={ref}
      className={active ? `${styles.button} ${styles.active}` : styles.button}
      type="button"
      onClick={onClick}
    >
      <Icon {...iconProps} />
      {label}
    </button>
  )
}
