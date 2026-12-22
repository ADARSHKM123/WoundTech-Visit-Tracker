import styles from './Avatar.module.css'

type AvatarProps = {
  id: number
  name: string
  variant?: 'patient' | 'clinician'
}

const colors = [styles.green, styles.blue, styles.gold, styles.purple, styles.red]

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/)
  const first = parts[0].charAt(0)
  const last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : ''
  return (first + last).toUpperCase()
}

export default function Avatar({ id, name, variant = 'patient' }: AvatarProps) {
  const color = colors[Math.abs(id - 1) % colors.length]
  const initialsName = variant === 'clinician'
    ? name.replace(/^(dr|prof|mr|mrs|ms|miss)\.?\s+/i, '')
    : name

  return (
    <span className={`${styles.avatar} ${styles[variant]} ${color}`}>
      {getInitials(initialsName)}
    </span>
  )
}
