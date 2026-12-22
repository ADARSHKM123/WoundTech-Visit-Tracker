import styles from './Avatar.module.css'

type AvatarProps = {
  id: number
  name: string
}

const colors = [styles.green, styles.blue, styles.gold, styles.purple, styles.red]

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/)
  const first = parts[0].charAt(0)
  const last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : ''
  return (first + last).toUpperCase()
}

export default function Avatar({ id, name }: AvatarProps) {
  const color = colors[Math.abs(id - 1) % colors.length]

  return (
    <span className={`${styles.avatar} ${color}`}>
      {getInitials(name)}
    </span>
  )
}
