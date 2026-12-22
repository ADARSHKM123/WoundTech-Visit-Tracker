import { ChevronDown, type LucideIcon } from 'lucide-react'
import styles from './ToolbarButton.module.css'

type ToolbarButtonProps = {
  icon: LucideIcon
  label: string
  showChevron?: boolean
  onClick?: () => void
}

const iconProps = { size: 16, title: '' }

export default function ToolbarButton({
  icon: Icon,
  label,
  showChevron,
  onClick,
}: ToolbarButtonProps) {
  return (
    <button
      className={styles.button}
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
