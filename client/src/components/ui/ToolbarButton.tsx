import type { Ref } from 'react'
import { ChevronDown, type LucideIcon } from 'lucide-react'
import styles from './ToolbarButton.module.css'

type ToolbarButtonProps = {
  ref?: Ref<HTMLButtonElement>
  icon: LucideIcon
  label: string
  active?: boolean
  showChevron?: boolean
  onClick?: () => void
}

const iconProps = { size: 16, title: '' }

export default function ToolbarButton({
  ref,
  icon: Icon,
  label,
  active,
  showChevron,
  onClick,
}: ToolbarButtonProps) {
  return (
    <button
      ref={ref}
      className={active ? `${styles.button} ${styles.active}` : styles.button}
      type="button"
      onClick={onClick}
      disabled={!onClick}
    >
      <Icon {...iconProps} />
      {label}
      {showChevron && <ChevronDown {...iconProps} size={14} />}
    </button>
  )
}
